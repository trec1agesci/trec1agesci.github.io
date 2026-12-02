import ICAL from 'ical.js';
import { CALENDAR_ICS_URL } from '../consts';

export interface CalendarEvent {
	title: string;
	start: Date;
	/** Per gli eventi di un giorno intero è l'ultimo giorno incluso (in iCal DTEND è escluso). */
	end: Date;
	allDay: boolean;
}

const MONTHS_AHEAD = 12;

const toDate = (time: ICAL.Time) =>
	time.isDate ? new Date(Date.UTC(time.year, time.month - 1, time.day)) : time.toJSDate();

function occurrence(title: string, startTime: ICAL.Time, endTime: ICAL.Time): CalendarEvent {
	const start = toDate(startTime);
	const end = toDate(endTime);
	const allDay = startTime.isDate;
	if (allDay) end.setUTCDate(end.getUTCDate() - 1);
	return { title, start, end: end < start ? start : end, allDay };
}

/** Scarica il calendario pubblico. Se il download fallisce la build si ferma e resta online la versione precedente. */
export async function getUpcomingEvents(now = new Date()): Promise<CalendarEvent[]> {
	const response = await fetch(CALENDAR_ICS_URL);
	if (!response.ok) throw new Error(`Calendario non scaricato: HTTP ${response.status}`);
	const root = new ICAL.Component(ICAL.parse(await response.text()));

	for (const tz of root.getAllSubcomponents('vtimezone')) ICAL.TimezoneService.register(tz);

	const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
	const limit = new Date(now);
	limit.setMonth(limit.getMonth() + MONTHS_AHEAD);
	const limitTime = ICAL.Time.fromJSDate(limit, true);

	const events = root
		.getAllSubcomponents('vevent')
		.filter((c) => c.getFirstPropertyValue('status') !== 'CANCELLED')
		.map((c) => new ICAL.Event(c));
	const masters = events.filter((e) => !e.isRecurrenceException());
	for (const exception of events.filter((e) => e.isRecurrenceException())) {
		masters.find((m) => m.uid === exception.uid)?.relateException(exception);
	}

	const result: CalendarEvent[] = [];
	for (const event of masters) {
		if (!event.isRecurring()) {
			result.push(occurrence(event.summary, event.startDate, event.endDate));
			continue;
		}
		const iterator = event.iterator();
		for (let next = iterator.next(); next && next.compare(limitTime) < 0; next = iterator.next()) {
			const details = event.getOccurrenceDetails(next);
			result.push(occurrence(details.item.summary, details.startDate, details.endDate));
		}
	}

	return result
		.filter((e) => e.title && e.end >= today && e.start < limit)
		.sort((a, b) => a.start.valueOf() - b.start.valueOf());
}
