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

## Richieste al gestore del dominio (tracciate qui, eseguite dal gestore)

| # | Richiesta | Record | Stato |
| --- | --- | --- | --- |
| G1 | Verifica del dominio su GitHub (account `trec1agesci`, `github.com/settings/pages`) | TXT `_github-pages-challenge-trec1agesci.trecastagni1.it` = `1c07abc3b42393554891567bc9e208` · da non rimuovere mai | Codice generato il 02/12/2026; invio rimandato a dopo M10, in un'unica richiesta con G2 |
| G2 | Puntamento al nuovo sito, in una data concordata (giorno di M5) | `@`: 4 A `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (facoltativi 4 AAAA `2606:50c0:8000::153` … `8003::153`); `www`: CNAME `trec1agesci.github.io`; rimuovere A/AAAA precedenti di `@` e `www`; se c'è un CAA, aggiungere `letsencrypt.org`. MX, SPF/DKIM e PEC invariati | Solo dopo G1 verificato |

Il codice TXT non è un segreto: è pubblico in DNS per definizione.

**Sequenza**

Decisione del 02/12/2026: al gestore si scrive una volta sola, a sviluppo finito (dopo M10), chiedendo G1 e G2 nella stessa email ma in due tempi: il TXT subito, A e CNAME solo nella data che verrà confermata dopo la verifica.

1. Il gestore crea il TXT (G1) e conferma. Si verifica la pubblicazione del record (`nslookup -type=TXT _github-pages-challenge-trec1agesci.trecastagni1.it`), poi **Verify** in `github.com/settings/pages`.
2. Si concorda con il gestore la data di G2.
3. Il giorno di G2, e non prima, si imposta `www.trecastagni1.it` (con `www`) in Settings → Pages **del repo** (M5). Se lo si imposta prima, `trec1agesci.github.io` reindirizza al vecchio WordPress e l'anteprima non è più raggiungibile (successo il 02/12/2026, rimosso subito).

**Testo della richiesta (G1 + G2, da inviare dopo M10)**

> Oggetto: trecastagni1.it – modifiche DNS per il nuovo sito
>
> Buongiorno, vi chiediamo due interventi sulla zona DNS di **trecastagni1.it**, in due momenti diversi.
>
> **1. Subito** – aggiungere un record TXT con nome `_github-pages-challenge-trec1agesci` (nome completo `_github-pages-challenge-trec1agesci.trecastagni1.it`) e valore `1c07abc3b42393554891567bc9e208`, TTL predefinito. Serve a dimostrare a GitHub che il dominio è del gruppo e **non va mai rimosso**. Il sito attuale non cambia. Vi chiediamo una conferma quando è attivo.
>
> **2. Solo nella data che vi confermeremo dopo il punto 1** – puntare il dominio al nuovo sito:
> - radice `@`: quattro record A `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (se possibile anche quattro AAAA `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`);
> - `www`: CNAME verso `trec1agesci.github.io`;
> - rimuovere i record A/AAAA precedenti di `@` e `www`; non usare l'inoltro/redirect del pannello sulla radice;
> - se esiste un record CAA, aggiungere `letsencrypt.org`.
>
> In entrambi i momenti **non modificate** MX, SPF/DKIM e PEC: la posta deve continuare a funzionare. Vi chiediamo anche di confermarci che il pannello accetta più record A sulla radice.
>
> Grazie.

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

### M1 – Deploy automatico da `main` · 1 h · fatto (`dff18ed`)

File: `.github/workflows/deploy.yml`

1. Togliere la condizione «solo tag» dal job `deploy`; restano validi i tag `v*` e l'avvio manuale (rollback).
2. `paths-ignore: ['docs/**', '*.md']` sul trigger push. `*.md` vale solo per la radice, quindi le modifiche a `src/content/**/*.md` continuano a pubblicare.
3. Fissare le azioni a un hash di commit (oggi sono a tag `@v7`/`@v5`) per ridurre il rischio supply chain.
4. Aggiornare il commento in testa al file.

Permessi invariati: `contents: read` globale, `pages: write` + `id-token: write` solo sul job di deploy.

**Verifica**: `npm run build` in locale; dopo il tuo push, run verde in Actions e sito aggiornato su `*.github.io` (resta in `noindex`).

### M2 – Redirect · 1 h · fatto (`6e3d48c`)

File: `public/_redirects`, `public/_headers`, `astro.config.mjs`, `src/dismissed.mjs`, `src/pages/[slug].astro`

1. Eliminare `public/_redirects` e `public/_headers`: GitHub Pages li ignora. Con D1 si perde la regola `/wp-content/uploads/*` → `/images/`: è voluto.
2. Opzione `redirects` in `astro.config.mjs` costruita da `DISMISSED_PAGES` verso `/iscrizione/`; togliere le pagine dismesse da `getStaticPaths` in `[slug].astro`, altrimenti le due rotte vanno in conflitto.
3. I vecchi URL `sitemap_index.xml`, `post-sitemap.xml` ecc. non vengono ricreati: si invia la nuova sitemap da Search Console al go-live.
4. Feed `/feed/`: senza `_headers` GitHub Pages lo serve come `text/html`. I lettori RSS di solito lo accettano. Lo lascio così salvo tua diversa indicazione: cambiare URL romperebbe gli iscritti.

**Verifica**: build verde; `dist/login-page/index.html` (e le altre 5) contiene il meta refresh verso `/iscrizione/`; le pagine dismesse non sono nella sitemap; `_redirects` e `_headers` non sono in `dist/`.

### M3 – Privacy ed embed · 3 h (+ validazione esterna) · fatto; testi validati il 02/12/2026

Scelte fatte durante lo step: nome del referente tecnico tolto da `privacy.md` (resta il ruolo, qualificato come «autorizzato» art. 29 GDPR / art. 2-quaterdecies Codice: **da confermare** con il referente privacy); nome del rappresentante legale mantenuto, sua Gmail sostituita con l'email del gruppo; script click-to-load accetta solo URL `https://` e costruisce l'avviso con `textContent` (nessun `innerHTML`). Senza JavaScript gli iframe restano vuoti: nessuna richiesta a terzi, ma nemmeno il contenuto.

File: `src/layouts/Layout.astro`, `src/pages/contatti.astro`, `src/content/pages/{media,capi,privacy,informativa-sulla-privacy,uso-di-immagini}.md`

1. Click-to-load (se D3 = a), senza dipendenze nuove: negli iframe `src` diventa `data-src`, dentro un contenitore con un avviso e un pulsante «Carica il contenuto (fornitore X)». Un unico script nel layout copia `data-src` in `src` al clic. Funziona anche nei `.md`, che accettano HTML: non serve passare a MDX.
2. YouTube su `youtube-nocookie.com`; Vimeo con `dnt=1`.
3. `privacy.md`: togliere Cloudflare (3 punti, compresa la Web Analytics: nel codice non c'è nessuno script di analytics, va solo corretto il testo); contatto del titolare = `CONTACT_EMAIL` del gruppo al posto della Gmail personale; fornitori aggiornati (GitHub, Google, YouTube/Vimeo dopo il clic) e trasferimenti extra-UE.
4. Rilettura di `informativa-sulla-privacy.md` e `uso-di-immagini.md` per coerenza.

I testi del punto 3 erano una bozza: **validati dall'utente il 02/12/2026**, compresa la qualifica art. 29 del referente tecnico. Se la validazione formale spetta a un referente privacy o DPO diverso, la sua approvazione va conservata agli atti del gruppo: questo piano non la sostituisce.

**Verifica**: build verde; in `npm run preview`, DevTools → Network: nessuna richiesta a Google/YouTube/Vimeo prima del clic su `/contatti/`, `/media/`, `/capi/`; dopo il clic il contenuto si carica.

### M4 – README, LICENSE, piano in Markdown · 2 h · implementato il 02/12/2026

Scelte fatte durante lo step: README per chi mantiene il sito (pubblicazione, sviluppo locale, struttura, come scrivere una news, iframe con `data-src`, accessi per ruolo, cosa non va mai nel repo); LICENSE MIT con sezione che esclude testi e media; `docs/piano-migrazione.md` convertito fedelmente, con nota «documento storico» in testa e senza la firma nominativa. Il .docx è stato rimosso su richiesta dell'utente (resta nella cronologia Git). Nota: `LICENSE` non è un `.md`, quindi un push che lo modifica ripubblica il sito (innocuo).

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
5. Tag `vAAAA.MM.GG` sul commit del go-live, come punto di ripristino (avvio manuale del workflow sul tag).

## Fase 2 – 1–3 mesi

Per ognuna faccio prima una breve proposta di dettaglio (rotte, campi, librerie) da approvare.

### M6 – Collezioni `eventi` e `documenti` · 4 h · **fatto (solo news)**

Decisioni del 02/12/2026:
- **Nessuna collezione `eventi`**: gli eventi restano su Google Calendar e arrivano sul sito con M8 (pagina `/capi/`); si evita il doppio inserimento.
- **Nessuna collezione `documenti`**: la voce «Documenti» resta sulla cartella Google Drive, che è la cartella dedicata ai soli documenti pubblici e si gestisce da PC. I PDF già nel sito (regolamento assemblea 2023, bilancio 2022/23, comunicazione genitori 2020/21) sono anche lì.
- **News** (`src/content.config.ts`, `src/lib/posts.ts`): `categories` accetta solo i valori di `CATEGORIES` (verificati: news 31, branco 10, reparto 10, clan 8); `description` facoltativa (max 160) usata per meta, feed ed elenchi al posto dell'estratto; `draft: true` e date future escluse in `getPosts()`, unico punto di lettura.
- Verificato: build verde; bozza e news futura assenti da `dist/`; descrizione presente in meta, feed, home e categoria; una categoria sbagliata blocca la build con messaggio esplicito.

### M7 – Pages CMS · 4 h · **fatto (in prova, solo account del gruppo)**

- App GitHub di Pages CMS installata dall'utente sull'account `trec1agesci`; [`.pages.yml`](../.pages.yml) solo per le news, campi in italiano, elenco per data, pagina Cache attiva; media in `public/images/` (stessa convenzione dei file esistenti).
- Prova del 02/12/2026: creazione, modifica, bozza e cancellazione funzionano. Emerso e corretto un bug: Pages CMS salva l'ora locale senza fuso e la build (UTC) la vedeva un'ora nel futuro; ora le date senza fuso sono lette come ora italiana (`src/content.config.ts`).
- Tempi: ogni salvataggio è online dopo 2–3 minuti; GitHub Pages fa tenere la cache al browser fino a 10 minuti. Scritto nella [guida per i capi](guida-news.md).
- Alternativa scartata dall'utente dopo la prova: form `/scrivi/` con token GitHub condiviso (progettata, non realizzata).
- Rischio accettato: l'app ha permesso di scrittura su contenuti e Actions; l'editor rich-text scarta script e iframe, ma un autore può comunque modificare qualsiasi file di contenuto. Gli autori sono capi abilitati uno per uno.

**Ok all'uso di Pages CMS dato dall'utente il 02/12/2026**, dopo aver letto i punti seguenti; si possono abilitare gli altri capi. Punti da sottoporre (fonti: [privacy](https://pagescms.org/privacy), [termini](https://pagescms.org/terms/), [documentazione](https://pagescms.org/docs/)):
1. Titolare del servizio con sede a Singapore; paese e fornitore dei server non indicati: trasferimento extra-UE senza garanzie documentate (artt. 44–49 GDPR).
2. Nessun accordo di trattamento dati (art. 28) né sezione GDPR; contatto unico `contact@pagescms.org`; conservazione «per il tempo necessario», senza termini.
3. Dati trattati: email e nome di chi accede, dati di navigazione, cookie; copia in cache dei contenuti del sito (pubblici).
4. Incongruenze: età minima 18 anni nei termini e 13 nella privacy; login social citati nella privacy ma non nella documentazione.
5. Sottoresponsabili dichiarati: Stripe (pagamenti, non usato) e OpenAI (solo funzioni AI, da non usare).
6. Modalità proposta per ridurre i dati: accesso solo con account GitHub dei capi già collaboratori, niente inviti via email, funzioni AI mai usate. In alternativa: self-hosting (server e segreti propri) o editor web di GitHub.

### M8 – Automazioni · 5 h · **fatto**

Realizzato il 02/12/2026 (decisioni utente: build ferma se il calendario non si scarica, eventi dei prossimi 12 mesi):
- `.github/dependabot.yml`: npm (minor e patch raggruppati) e azioni GitHub, settimanale. Il workflow di deploy ora fa una build di controllo sulle PR, senza pubblicare e con un gruppo di concorrenza separato.
- `.github/workflows/links.yml`: lychee v2.9.0 a hash, il lunedì e a mano, su `dist/`; se trova link rotti la run fallisce e GitHub avvisa via email (nessuna issue, solo `contents: read`). Esclusi Facebook, Instagram, `share.google` e il dominio `trecastagni1.it` (da togliere dalle esclusioni dopo M5).
- Calendario: `src/lib/calendar.ts` (ical.js, ricorrenze ed eccezioni gestite, fusi da VTIMEZONE) + `src/pages/capi.astro` al posto di `capi.md`, con vista Agenda (riquadro data) e vista Mese a griglia commutabili (script minimo; senza JavaScript resta l'agenda; il giorno di oggi lo calcola il browser); URL iCal pubblico in `src/consts.ts`. Iframe rimosso, privacy aggiornata. Download fallito → build ferma.
- Cron giornaliero alle 4:00 UTC nel workflow di deploy.
- Verificato: build con calendario reale (5 eventi da dicembre 2026); build con URL errato fallisce con «Calendario non scaricato: HTTP 404»; ricorrenza settimanale con EXDATE e occorrenza spostata espansa correttamente.
- Rilevato: `npm audit` segnala 3 vulnerabilità (astro, esbuild, fast-xml-parser) preesistenti; le risolverà la prima PR di Dependabot.

Piano originale:

1. `.github/dependabot.yml` per `npm` e `github-actions`, settimanale.
2. Controllo link con `lycheeverse/lychee-action` (a hash) su `dist/`, settimanale e sulle PR; apre una issue (`issues: write` solo su quel job). Esclusi Facebook e Instagram.
3. Calendario da iCal **pubblico** del calendario del gruppo: script in `scripts/` eseguito prima della build, che genera l'HTML statico in `/capi/` (stesso URL di oggi) al posto dell'iframe. URL iCal in una variabile del repo, mai l'«indirizzo segreto». Testi degli eventi sempre escapati (nessun `set:html`). Da decidere nello step: libreria per le ricorrenze (`node-ical` o simile) e cosa mostrare se il download fallisce.
4. Ricostruzione giornaliera via cron (eventi e news con data futura). Nei repo pubblici il cron si disattiva dopo 60 giorni senza attività: va in checklist annuale.

### M9 – Alleggerire i media · 3 h · **fatto**

Realizzato il 02/12/2026 (decisioni utente: cancellare i file non usati, resto approvato):
- Cancellati 141 file di `public/images` che nessuna pagina usa (91 MB, tra cui il video da 38,5 MB e 4 foto con blocco GPS nell'EXIF). Restano nella cronologia Git. `public/images` passa da 108 a 12 MB, il sito pubblicato a 13 MB.
- `scripts/optimize-images.mjs` (sharp, dipendenza esplicita): JPG/PNG/WebP sopra 1 MB ridotti a 1920 px (PNG grandi a tavolozza), EXIF rimosso, stesso nome di file. Eseguito una volta su `public/images` (13 file; nessuna immagine con EXIF né sopra 1 MB) e a ogni build su `dist/images`, così anche le foto caricate dal CMS escono leggere senza toccare il repository.
- Guida per i capi: togliere la posizione dalle foto prima di caricarle (nel repository resta l'originale).
- Niente `astro:assets`: richiede immagini in `src/`, mentre il CMS carica in `public/` (YAGNI).
- Cronologia Git invariata (~107 MB): riscriverla resta una decisione separata dell'utente.

Piano originale:

- JPG sopra 1 MB ridimensionati con uno script una tantum (non entra nella build).
- Video da 40 MB su YouTube/Vimeo (dopo il controllo liberatorie) e tolto dal repo.
- Nuove immagini via `astro:assets`.
- Limite: la cronologia `.git` (~100 MB) resta tale. Ridurla richiede `git filter-repo` e un force-push, che il ruleset di M0 vieta: è una decisione separata, solo tua.

## Fase 3 – 6 mesi

### M10 – Passaggio di consegne · 4 h + 2 h/anno · **fatto**

Realizzato il 02/12/2026 (decisione utente: tre documenti separati): [account e accessi](account-e-accessi.md) (servizi, ruoli, come dare e togliere un accesso, senza nomi né credenziali), [passaggio di consegne](passaggio-consegne.md) (cambio di referente tecnico, problemi frequenti, dato personale pubblicato per errore), [checklist annuale](checklist-annuale.md) (settembre: accessi, automatismi, contenuti, dominio, prova «da zero»). La guida per pubblicare è [guida-news.md](guida-news.md) (M7). Anteprima delle PR e Sveltia non realizzate: Pages CMS basta (YAGNI). Resta a voi la prova «da zero» con un capo nuovo.

Piano originale:

1. `docs/come-pubblicare.md` (dalla bozza §10, con i nomi reali dei pulsanti di Pages CMS dopo M7).
2. `docs/passaggio-consegne.md` e `docs/account-e-accessi.md` (chi ha accesso a cosa per ruolo, mai le credenziali).
3. `docs/checklist-annuale.md` (settembre): owner, inviti CMS, Gruppi, scadenza dominio, cron di M8 riattivato.
4. Prova «da zero» fatta da un capo nuovo seguendo solo i documenti; correzioni in base a dove si blocca.
5. Anteprima web per PR (`preview.yml`, secondo repo Pages) e Sveltia come piano B: solo una valutazione scritta, da implementare se M7 non basta (YAGNI).

## Ordine e dipendenze

```text
M0 ──► M1 ──► M2 ──► M3 ──► M4 ──► M6 ──► M7 ──► M8 ──► M9 ──► M10 ──► [G1 + G2 dal gestore] ──► M5
                      │
                      └─ validazione privacy: fatta il 02/12/2026
```

Ordine deciso il 02/12/2026: tutto lo sviluppo prima, gestore e go-live alla fine. Nessuna milestone tra M6 e M10 richiede il dominio: si lavora e si prova su `trec1agesci.github.io` (in `noindex`). M1 deve venire prima di tutto, così ogni milestone successiva si vede pubblicata sull'anteprima.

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

## Decisioni fuori codice del 02/12/2026

- **Privacy**: bozza di `privacy.md` validata dall'utente; ok a Pages CMS.
- **Foto e video**: nessun controllo aggiuntivo della CoCa richiesto dall'utente sui media pubblicati.
- **Dati sanitari**: non passano dal sito. Il gruppo userà un nuovo modulo PDF compilabile, consegnato firmato al gruppo. Resta da gestire, prima di spegnere WordPress, la cancellazione dei dati sanitari raccolti dal vecchio modulo «Registrazione Associato» (vedi [piano di migrazione](piano-migrazione.md)).
- **Autore Git** di questo repository: `Trec1` con l'email noreply dell'account `trec1agesci` (configurazione locale, dal commit successivo a `a103889`).
