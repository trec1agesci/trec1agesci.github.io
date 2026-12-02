# Piano di esecuzione – Evolutiva sito Trecastagni 1

Riferimento: `docs/Sito AGESCI Trecastagni 1 – Validazione del piano e roadmap.md` (02/12/2026).
Stato del repo di partenza: `main` @ `7c1602d`.

## Perimetro

**Dentro**: tutto quello che si fa nel repo, più le impostazioni GitHub (organizzazione, repo, Pages) necessarie per farlo funzionare.

**Fuori** (non pianificato qui):

- Record DNS su Aruba: A/AAAA/CNAME, CAA, TXT di verifica del dominio GitHub, TXT per Workspace. Li chiede il gruppo al gestore.
- Account Google istituzionale, Gruppi, Drive e la decisione su Workspace (CoCa, fuori dal repo).
- La richiesta ad Agesci Sicilia.

Il go-live (M5) dipende dal DNS: è pianificato, ma parte solo quando il gestore ha fatto le modifiche.

## Decisioni prese (02/12/2026)

| # | Decisione | Scelta | Conseguenza |
| --- | --- | --- | --- |
| D1 | Percorso dei media storici | Restano in `public/images/` | Si discosta dalla roadmap: i vecchi URL `/wp-content/uploads/…` delle immagini (Google Immagini, vecchie condivisioni) daranno 404. Gli articoli e le pagine non ne risentono |
| D2 | Le 6 pagine dismesse (`/login-page/` …) | `redirects` di Astro verso `/iscrizione/` | Meta refresh al posto della pagina «non più disponibile» |
| D3 | Embed di terzi (Maps, Calendar, YouTube, Vimeo) | Click-to-load | Nessuna richiesta a terzi prima del clic, nessun banner cookie |
| D4 | Fasi incluse | Tutte (Subito, 1–3 mesi, 6 mesi) | M0–M10 |
| D5 | Proprietà del repo | Resta sull'account personale `trec1agesci` (Gmail del gruppo), nessuna organizzazione | Si discosta dalla roadmap: niente owner multipli né 2FA obbligatoria per i membri. La continuità dipende dalle credenziali condivise dell'account e dalla Gmail del gruppo |

## Fase 1 – Subito (prima del go-live)

Ogni milestone si chiude con build locale verde e un commit fatto da te. Le stime sono in ore di lavoro effettivo.

### M0 – Impostazioni GitHub (manuale, account `trec1agesci`) · 1 h

Nessun codice: le fai tu dalle Settings.

1. ~~Environment `github-pages` → Deployment branches: `main` e `v*`~~ (fatto il 02/12/2026).
2. ~~Secret Protection e push protection~~ (fatto il 02/12/2026).
3. ~~Ruleset su `main`: vietati force-push e cancellazione, nessun obbligo di PR~~ (fatto il 02/12/2026).
4. Account `trec1agesci` (D5): 2FA attiva, con il segreto TOTP e i codici di recupero nel gestore di password condiviso da 2 persone; email secondaria del gruppo per il recupero; 2FA attiva anche sulla Gmail del gruppo, che è la via di recupero dell'account GitHub.
5. Chi mantiene il sito lavora con il proprio account personale, aggiunto come collaboratore (Write). Le impostazioni del repo restano modificabili solo dall'account `trec1agesci`.

**Verifica**: ruleset Active; nell'environment compaiono `main` e `v*`; Settings → Password and authentication dell'account mostra la 2FA attiva.

### M1 – Deploy automatico da `main` · 1 h

File: `.github/workflows/deploy.yml`

1. Togliere la condizione «solo tag» dal job `deploy`; restano validi i tag `v*` e l'avvio manuale (rollback).
2. `paths-ignore: ['docs/**', '*.md']` sul trigger push. `*.md` vale solo per la radice, quindi le modifiche a `src/content/**/*.md` continuano a pubblicare.
3. Fissare le azioni a un hash di commit (oggi sono a tag `@v7`/`@v5`) per ridurre il rischio supply chain.
4. Aggiornare il commento in testa al file.

Permessi invariati: `contents: read` globale, `pages: write` + `id-token: write` solo sul job di deploy.

**Verifica**: `npm run build` in locale; dopo il tuo push, run verde in Actions e sito aggiornato su `*.github.io` (resta in `noindex`).

### M2 – Redirect · 1 h

File: `public/_redirects`, `public/_headers`, `astro.config.mjs`, `src/dismissed.mjs`, `src/pages/[slug].astro`

1. Eliminare `public/_redirects` e `public/_headers`: GitHub Pages li ignora. Con D1 si perde la regola `/wp-content/uploads/*` → `/images/`: è voluto.
2. Opzione `redirects` in `astro.config.mjs` costruita da `DISMISSED_PAGES` verso `/iscrizione/`; togliere le pagine dismesse da `getStaticPaths` in `[slug].astro`, altrimenti le due rotte vanno in conflitto.
3. I vecchi URL `sitemap_index.xml`, `post-sitemap.xml` ecc. non vengono ricreati: si invia la nuova sitemap da Search Console al go-live.
4. Feed `/feed/`: senza `_headers` GitHub Pages lo serve come `text/html`. I lettori RSS di solito lo accettano. Lo lascio così salvo tua diversa indicazione: cambiare URL romperebbe gli iscritti.

**Verifica**: build verde; `dist/login-page/index.html` (e le altre 5) contiene il meta refresh verso `/iscrizione/`; le pagine dismesse non sono nella sitemap; `_redirects` e `_headers` non sono in `dist/`.

### M3 – Privacy ed embed · 3 h (+ validazione esterna)

File: `src/layouts/Layout.astro`, `src/pages/contatti.astro`, `src/content/pages/{media,capi,privacy,informativa-sulla-privacy,uso-di-immagini}.md`

1. Click-to-load (se D3 = a), senza dipendenze nuove: negli iframe `src` diventa `data-src`, dentro un contenitore con un avviso e un pulsante «Carica il contenuto (fornitore X)». Un unico script nel layout copia `data-src` in `src` al clic. Funziona anche nei `.md`, che accettano HTML: non serve passare a MDX.
2. YouTube su `youtube-nocookie.com`; Vimeo con `dnt=1`.
3. `privacy.md`: togliere Cloudflare (3 punti, compresa la Web Analytics: nel codice non c'è nessuno script di analytics, va solo corretto il testo); contatto del titolare = `CONTACT_EMAIL` del gruppo al posto della Gmail personale; fornitori aggiornati (GitHub, Google, YouTube/Vimeo dopo il clic) e trasferimenti extra-UE.
4. Rilettura di `informativa-sulla-privacy.md` e `uso-di-immagini.md` per coerenza.

I testi del punto 3 sono una **bozza**: prima di pubblicarli serve la validazione del referente privacy Agesci / DPO. Questo piano non la sostituisce.

**Verifica**: build verde; in `npm run preview`, DevTools → Network: nessuna richiesta a Google/YouTube/Vimeo prima del clic su `/contatti/`, `/media/`, `/capi/`; dopo il clic il contenuto si carica.

### M4 – README, LICENSE, piano in Markdown · 2 h

1. `README.md`: cos'è il sito, come si sviluppa in locale, come si pubblica (push su `main`, tag per il rollback), chi sono gli owner (ruoli, non nomi), «cosa non va mai nel repo» (dalla §5 della roadmap).
2. `LICENSE`: MIT per il codice, con una nota che testi, loghi e foto restano «tutti i diritti riservati» al gruppo.
3. `docs/Migrazione trecastagni1.it.docx` → `docs/piano-migrazione.md`. Il .docx resta finché non confermi di toglierlo.

**Verifica**: rilettura; il push di soli `docs/**` e `README.md` non deve far partire il deploy (controllo di M1).

### Controlli GDPR prima del go-live (CoCa, fuori dal codice)

- Foto e video in `public/` controllati uno per uno (minori riconoscibili solo con liberatoria web), compreso `2022/06/video-aquile.mp4`.
- Bilancio 2022/23 in `public/images/2023/11/`: deve essere privo di nominativi.
- Cartella Drive linkata in `src/consts.ts` (`DRIVE_URL`): solo documenti pubblici.

Se qualcosa va tolto, lo tolgo io dal repo; la decisione e la verifica sono della CoCa.

### M5 – Go-live · 2 h · **bloccato dal DNS**

Parte quando il gestore ha creato i record e GitHub ha verificato il dominio.

1. Settings → Pages → Custom domain `www.trecastagni1.it`; Enforce HTTPS appena disponibile (fino a 24 h).
2. Variabile `SITE_ENV=production` → nuovo deploy → scompare il `noindex`.
3. Search Console: proprietà del dominio, invio di `sitemap-index.xml`.
4. Test dei vecchi URL: un campione di articoli `/AAAA/MM/slug/`, categorie, pagine dismesse, `/feed/`. Search Console segnalerà 404 sulle vecchie immagini `/wp-content/uploads/…`: sono attesi (D1).

## Fase 2 – 1–3 mesi

Per ognuna faccio prima una breve proposta di dettaglio (rotte, campi, librerie) da approvare.

### M6 – Collezioni `eventi` e `documenti` · 4 h

- `src/content.config.ts`: schema come §8 della roadmap; su `posts` aggiungere `description` (max 160) e `draft`. `categories` diventa un enum solo dopo aver controllato i valori presenti nei 32 articoli.
- Da decidere nello step: rotte e menu (oggi «Documenti» punta a Drive), e se gli eventi servono ancora una volta fatto il calendario iCal (M8).

### M7 – Pages CMS · 4 h

- Prerequisiti esterni: verifica di sede e accordo di trattamento di Pages CMS (referente privacy); installazione dell'app GitHub sull'organizzazione (owner).
- `.pages.yml` per `posts`, `eventi`, `documenti`; media in `public/uploads/AAAA/`.
- Prova con 2 news reali scritte da 2 capi.
- Rischio da accettare: l'app ha permesso di scrittura sul repo e il Markdown accetta HTML grezzo, quindi chi scrive dal CMS può inserire script. Gli autori sono fidati, ma va scritto in `README`.

### M8 – Automazioni · 5 h

1. `.github/dependabot.yml` per `npm` e `github-actions`, settimanale.
2. Controllo link con `lycheeverse/lychee-action` (a hash) su `dist/`, settimanale e sulle PR; apre una issue (`issues: write` solo su quel job). Esclusi Facebook e Instagram.
3. Calendario da iCal **pubblico** del calendario del gruppo: script in `scripts/` eseguito prima della build, che genera l'HTML statico in `/capi/` (stesso URL di oggi) al posto dell'iframe. URL iCal in una variabile del repo, mai l'«indirizzo segreto». Testi degli eventi sempre escapati (nessun `set:html`). Da decidere nello step: libreria per le ricorrenze (`node-ical` o simile) e cosa mostrare se il download fallisce.
4. Ricostruzione giornaliera via cron (eventi e news con data futura). Nei repo pubblici il cron si disattiva dopo 60 giorni senza attività: va in checklist annuale.

### M9 – Alleggerire i media · 3 h

- JPG sopra 1 MB ridimensionati con uno script una tantum (non entra nella build).
- Video da 40 MB su YouTube/Vimeo (dopo il controllo liberatorie) e tolto dal repo.
- Nuove immagini via `astro:assets`.
- Limite: la cronologia `.git` (~100 MB) resta tale. Ridurla richiede `git filter-repo` e un force-push, che il ruleset di M0 vieta: è una decisione separata, solo tua.

## Fase 3 – 6 mesi

### M10 – Passaggio di consegne · 4 h + 2 h/anno

1. `docs/come-pubblicare.md` (dalla bozza §10, con i nomi reali dei pulsanti di Pages CMS dopo M7).
2. `docs/passaggio-consegne.md` e `docs/account-e-accessi.md` (chi ha accesso a cosa per ruolo, mai le credenziali).
3. `docs/checklist-annuale.md` (settembre): owner, inviti CMS, Gruppi, scadenza dominio, cron di M8 riattivato.
4. Prova «da zero» fatta da un capo nuovo seguendo solo i documenti; correzioni in base a dove si blocca.
5. Anteprima web per PR (`preview.yml`, secondo repo Pages) e Sveltia come piano B: solo una valutazione scritta, da implementare se M7 non basta (YAGNI).

## Ordine e dipendenze

```text
M0 ──► M1 ──► M2 ──► M3 ──► M4 ──► [DNS dal gestore] ──► M5
                      │
                      └─ validazione referente privacy (bloccante per M5)
M5 ──► M6 ──► M7 ──► M8 ──► M9 ──► M10
```

M2, M3 e M4 non dipendono tra loro e si possono riordinare. M1 deve venire prima, così ogni milestone successiva si vede pubblicata su `*.github.io`.

## Rischi trasversali

| Rischio | Riferimento | Mitigazione |
| --- | --- | --- |
| Azione GitHub compromessa | CWE-829 (supply chain) | Azioni fissate a hash, Dependabot, permessi minimi per job |
| Takeover del dominio | — | Verifica del dominio sull'account `trec1agesci` (Settings → Pages) prima del DNS (richiesta al gestore) |
| Perdita dell'unico account proprietario (D5) | — | 2FA con segreto e codici di recupero nel gestore condiviso, email di recupero del gruppo, accessi annotati in `docs/account-e-accessi.md` |
| Dati personali pubblicati per errore (anche nelle bozze) | GDPR art. 5, 9 | Regole in README e nella guida capi; procedura di rimozione dalla cronologia + referente privacy entro 72 h |
| HTML/script inseriti dai contenuti | CWE-79 | Autori fidati e dichiarati; output iCal sempre escapato |
| Servizio terzo con scrittura sul repo (Pages CMS) | CWE-284 | Accordo di trattamento verificato prima, accessi rivisti a ogni anno scout; piano B Sveltia |
| Feed servito come `text/html` | — | Accettato; da rivedere se un lettore RSS lo rifiuta |
