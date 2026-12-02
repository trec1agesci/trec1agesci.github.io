# Sito AGESCI Trecastagni 1

Sorgenti del sito [www.trecastagni1.it](https://www.trecastagni1.it): un sito statico generato con [Astro](https://astro.build) e pubblicato gratis su GitHub Pages.

> **Il repository è pubblico.** Tutto quello che entra qui, anche in una bozza o in un commit poi cancellato, resta leggibile da chiunque nella cronologia. Leggi [Cosa non va mai nel repository](#cosa-non-va-mai-nel-repository) prima di scrivere.

## Come si pubblica

- **Ogni push su `main` pubblica il sito** in circa 2–3 minuti (workflow [Build e deploy](.github/workflows/deploy.yml), scheda Actions).
- Se la build fallisce non si pubblica nulla: online resta la versione precedente.
- **Ogni notte** (alle 4:00 UTC) il sito si ricostruisce da solo: compaiono le news con data di oggi e si aggiorna il calendario in `/capi/`, copiato dal Google Calendar pubblico del gruppo. Se Google non risponde la build fallisce e riprova la notte dopo. GitHub sospende questo automatismo dopo 60 giorni senza modifiche al repository: in quel caso riattivarlo da Actions → Build e deploy.
- **Controlli automatici**: il lunedì il workflow [Controllo link](.github/workflows/links.yml) cerca link rotti (se ne trova, GitHub manda un'email all'account del gruppo); Dependabot apre ogni settimana le PR di aggiornamento delle dipendenze, che vanno unite solo se la build della PR è verde.
- Le modifiche solo a `docs/` o ai file `.md` nella radice (come questo README) non ripubblicano il sito.
- **Versioni**: un tag `vAAAA.MM.GG` (per esempio `v2027.01.15`) segna una versione stabile e la pubblica.
- **Tornare indietro**: scheda Actions → Build e deploy → Run workflow → scegliere il tag della versione buona.
- Finché il sito vive solo su `trec1agesci.github.io` le pagine hanno `noindex`. Al passaggio sul dominio si imposta la variabile del repository `SITE_ENV=production` (Settings → Secrets and variables → Actions → Variables).

## Lavorare in locale

Serve Node.js 22.

```sh
npm ci            # installa le dipendenze
npm run dev       # anteprima con ricarica automatica su http://localhost:4321
npm run build     # genera il sito in dist/ (lo stesso controllo che fa GitHub)
npm run preview   # serve dist/ per provarlo come in produzione
```

Prima di fare push esegui sempre `npm run build`: un errore nel front matter di un articolo blocca la pubblicazione.

## Dove sono le cose

| Percorso | Contenuto |
| --- | --- |
| `src/content/posts/` | News, una per file. Il nome del file è lo slug: `uscita-di-apertura-2026.md` → `/2026/10/uscita-di-apertura-2026/` (anno e mese dalla `date`) |
| `src/content/pages/` | Pagine statiche (`/gruppo/`, `/media/`, privacy, …) |
| `src/content.config.ts` | Campi ammessi nel front matter (schema) |
| `src/consts.ts` | Titolo, email, social, voci di menu e categorie |
| `src/pages/` | Rotte e pagine scritte in Astro (home, contatti, calendario, categorie, feed) |
| `src/lib/calendar.ts` | Lettura del calendario pubblico (iCal) per `/capi/` |
| `src/layouts/Layout.astro` | Struttura comune, meta SEO e script dei contenuti di terzi |
| `public/images/AAAA/MM/` | Immagini e allegati. Dopo ogni build le immagini sopra 1 MB vengono ridotte e private dei metadati EXIF nella sola versione pubblicata |
| `scripts/optimize-images.mjs` | L'ottimizzazione delle immagini; si può lanciare anche a mano su `public/images` per alleggerire il repository |
| `astro.config.mjs` | Dominio, sitemap e redirect delle pagine dismesse |
| `docs/` | Piani e documentazione di progetto |

**Rinominare un file in `src/content/posts/` cambia il suo indirizzo** e rompe i link esistenti.

### Scrivere una news

Il modo più semplice è **Pages CMS**: vedi la [guida per i capi](docs/guida-news.md) (configurazione in `.pages.yml`). Il CMS scrive per te un file come questo, che si può anche creare a mano:

```markdown
---
title: "Uscita di apertura 2026"
date: "2026-10-04T09:00:00.000Z"
description: "Due giorni al campo base per iniziare l'anno."
draft: false
categories:
  - "news"
  - "reparto"
coverImage: "/images/2026/10/apertura.jpg"
---

Testo in Markdown.
```

- `categories`: `news`, più eventualmente `branco`, `reparto` o `clan`. Qualsiasi altro valore blocca la build (l'elenco è `CATEGORIES` in `src/consts.ts`).
- `description` è facoltativa (massimo 160 caratteri): compare nei risultati di ricerca, nei social e nel feed. Se manca si usa l'inizio del testo.
- `draft: true` tiene la news fuori dal sito. Una news con `date` futura compare solo dopo quella data, alla prima pubblicazione successiva.
- `coverImage` è facoltativa e deve iniziare con `/`; il file va messo in `public/` allo stesso percorso.
- Foto possibilmente sotto 1 MB, mai minori riconoscibili senza liberatoria per il web.

### Video, mappe e calendari di terzi

Non incollare iframe con `src`: farebbero partire richieste (e cookie) verso il fornitore appena si apre la pagina. Usa `data-src` e `data-provider`; il sito mostra un avviso e carica il contenuto solo dopo il clic:

```html
<iframe data-src="https://www.youtube-nocookie.com/embed/ID_VIDEO" data-provider="YouTube" title="Video: descrizione" width="560" height="315" allowfullscreen></iframe>
```

Per YouTube usa sempre `youtube-nocookie.com`; per Vimeo aggiungi `dnt=1` all'indirizzo. Un nuovo fornitore va aggiunto anche nella [privacy policy](src/content/pages/privacy.md).

## Proprietà e accessi

- Il repository appartiene all'account GitHub **`trec1agesci`**, legato all'email del gruppo. Solo questo account può cambiare le impostazioni (Pages, regole, variabili).
- Chi mantiene il sito o scrive le news usa il **proprio** account GitHub, invitato come collaboratore. Ruoli e procedura in [account e accessi](docs/account-e-accessi.md).
- Password, codici della verifica in due passaggi e codici di recupero dell'account stanno in un gestore di password condiviso tra almeno due persone del gruppo. **Mai nel repository, mai in chat o email.**
- L'app GitHub di Pages CMS ha accesso in scrittura a questo solo repository. Chi entra dal CMS può modificare qualsiasi news: si abilitano solo capi in servizio.
- Il branch `main` non può essere cancellato né riscritto con un force-push (ruleset). Secret scanning e push protection sono attivi.
- A ogni cambio di anno scout: chi lascia il servizio perde l'accesso come collaboratore.

## Cosa non va mai nel repository

Né in un file, né in un commit, né in una issue o pull request, né in una bozza:

- dati di ragazzi e famiglie: nomi completi associati a unità, età, indirizzi, telefoni, codici fiscali, documenti;
- dati sanitari (allergie, terapie, vaccinazioni, …);
- autorizzazioni, liberatorie, schede firmate, anche scansionate;
- foto e video con minori riconoscibili senza liberatoria valida per il web;
- elenchi di censiti, liste d'attesa, verbali o bilanci con nominativi;
- credenziali, token, password, file `.env`, esportazioni del vecchio WordPress;
- link a cartelle Drive riservate: un link scritto qui è pubblico.

**Se succede**: non basta cancellare il file. Avvisa subito il referente tecnico e i Capi Gruppo: il dato va tolto dalla cronologia e il referente privacy deve valutare se serve una notifica entro 72 ore.

## Documentazione

- [Come pubblicare una news](docs/guida-news.md): guida per i capi a Pages CMS.
- [Account e accessi](docs/account-e-accessi.md): chi ha accesso a cosa, per ruolo.
- [Passaggio di consegne](docs/passaggio-consegne.md): per il referente tecnico che arriva o lascia, con i problemi frequenti.
- [Checklist annuale](docs/checklist-annuale.md): controlli di settembre.
- [Piano di esecuzione dell'evolutiva](docs/piano-esecuzione-evolutiva.md): stato dei lavori, decisioni, richieste al gestore del dominio.
- [Validazione del piano e roadmap](docs/Sito%20AGESCI%20Trecastagni%201%20%E2%80%93%20Validazione%20del%20piano%20e%20roadmap.md): analisi e raccomandazioni (02/12/2026).
- [Piano di migrazione da WordPress](docs/piano-migrazione.md): documento storico (21/10/2026).

## Licenza

Codice sotto licenza MIT; testi, loghi, foto e video restano di proprietà del gruppo. Dettagli in [LICENSE](LICENSE).
