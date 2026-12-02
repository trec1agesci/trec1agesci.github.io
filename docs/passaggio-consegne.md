# Passaggio di consegne

Per chi diventa referente tecnico del sito e per chi lascia il ruolo. Non serve saper programmare: basta un account GitHub e un po' di pazienza.

## Cosa c'è da sapere in 5 minuti

- Il sito è **statico**: GitHub costruisce le pagine a partire dai file del repository e le pubblica su GitHub Pages. Non c'è un server da aggiornare né un database.
- **Ogni modifica su `main` pubblica il sito** in 2–3 minuti; ogni notte il sito si ricostruisce da solo per le news programmate e il calendario. Se qualcosa non va, online resta la versione precedente.
- Le news le scrivono i capi con **Pages CMS** ([guida](guida-news.md)). Il calendario arriva dal **Google Calendar pubblico** del gruppo. I documenti stanno nella **cartella Drive** linkata dal menu.
- Tutto il resto (struttura, comandi, regole) è nel [README](../README.md). Accessi e ruoli in [account e accessi](account-e-accessi.md). Cosa controllare ogni anno nella [checklist](checklist-annuale.md).

## Quando cambia il referente tecnico

**Chi lascia**
1. Insieme a chi arriva, ripercorre questo documento e la [checklist annuale](checklist-annuale.md).
2. Si assicura che chi arriva sia collaboratore del repository e abbia accesso al gestore di password del gruppo.
3. Gli fa pubblicare una news di prova in bozza con Pages CMS e poi cancellarla.
4. Solo dopo: si toglie da collaboratore e chiede ai Capi Gruppo di cambiare le password degli account del gruppo che conosceva.

**Chi arriva**
1. Crea (o usa) il proprio account GitHub con verifica in due passaggi.
2. Legge README, [account e accessi](account-e-accessi.md) e la [guida per i capi](guida-news.md).
3. Controlla di poter aprire, con l'account del gruppo, Settings del repository e la scheda Actions.
4. Fa la prova di pubblicazione con chi lascia.

## Problemi frequenti

| Cosa succede | Perché | Cosa fare |
| --- | --- | --- |
| Una news salvata non si vede | Il deploy dura 2–3 minuti e il browser tiene la pagina vecchia fino a 10 minuti | Aspettare, poi ricaricare con Ctrl+F5 o in incognito |
| Dopo 10 minuti ancora niente | La build è fallita, di solito per un campo non valido (categoria, data, descrizione oltre 160 caratteri) | Actions → Build e deploy → aprire la run rossa e leggere l'errore; correggere la news dal CMS |
| La run fallisce con «Calendario non scaricato» | Google non ha risposto | Nessuna azione: si riprova la notte dopo, oppure Actions → Build e deploy → **Run workflow** |
| Il calendario non mostra un evento | L'evento è privato o in un altro calendario | Renderlo pubblico nel calendario del gruppo; compare dopo la ricostruzione della notte |
| Email «Controllo link» fallito | Un link esterno non risponde più | Aprire la run, vedere quale link, correggerlo o toglierlo dalla news |
| Le ricostruzioni notturne sono ferme | GitHub sospende i workflow programmati dopo 60 giorni senza modifiche | Actions → Build e deploy → **Enable workflow** |
| Serve tornare a una versione precedente | Una modifica ha rotto qualcosa | Actions → Build e deploy → **Run workflow** scegliendo il tag della versione buona (`vAAAA.MM.GG`) |
| Si è perso l'accesso all'account del gruppo | Password o verifica in due passaggi perse | Usare i codici di recupero dal gestore di password; senza codici serve il supporto GitHub e l'email del gruppo |

## Se un dato personale finisce online per errore

1. **Subito**: togliere il contenuto (dal CMS: cancellare la news o l'immagine) e avvisare i Capi Gruppo e il referente privacy.
2. Il dato resta comunque nella cronologia del repository, che è pubblica: va rimosso anche da lì. Serve riscrivere la cronologia, disattivando per il tempo necessario la regola che vieta il force-push; farlo con l'aiuto di chi conosce Git.
3. Il referente privacy valuta se serve la notifica al Garante entro 72 ore e l'avviso agli interessati.
4. Se il dato era una password o un codice: cambiarlo subito, prima ancora di toglierlo dal repository.
