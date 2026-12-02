# Sito AGESCI Trecastagni 1 – Validazione del piano e roadmap

02/12/2026

## 1. Sintesi

**Raccomandazione: il piano regge, ma va corretto su tre punti prima del go-live.** GitHub Pages + Astro + dominio su Aruba è fattibile a 0 €/anno di hosting (resta il costo del dominio .it, già pagato all'agenzia).

1. **Redirect 301 persi.** Il piano del 22/10 li affidava a Cloudflare, ma ora il DNS resta su Aruba: GitHub Pages ignora `public/_redirects` e `public/_headers`. Le immagini oggi in `/images/` rompono i vecchi URL `/wp-content/uploads/…`: vanno riportate al percorso originale, e le pagine dismesse vanno gestite con l'opzione `redirects` di Astro.
2. **Deploy solo da tag.** Con un CMS i capi salvano su `main` e nulla verrebbe pubblicato: serve il deploy automatico a ogni push su `main`.
3. **CMS.** Netlify Identity è stato deprecato a febbraio 2025 e poi rimesso tra i servizi supportati (febbraio 2026), ma funziona solo per siti ospitati su Netlify. Per un sito su GitHub Pages consiglio **Pages CMS** (gratuito, i capi entrano con la sola email, nessun server OAuth); piano B: Sveltia CMS.

Inoltre: verificare il dominio sull'organizzazione GitHub prima di toccare il DNS, aggiornare l'informativa (oggi cita Cloudflare e una Gmail personale) e chiedere all'Agesci Sicilia se fornisce già Google Workspace prima di candidarsi a Google for Nonprofits (oggi la verifica la fa Goodstack, non TechSoup).

## 2. Analisi del repo

Il repo è già un sito Astro funzionante, con content collections in Markdown e un deploy via GitHub Actions ben commentato. I problemi riguardano soprattutto la rimozione di Cloudflare e il fatto che oggi pubblica solo chi sa creare un tag. Analisi del clone del 02/12/2026 (12 commit, ultimo `7c1602d`).

| Area | Stato attuale | Valutazione |
| --- | --- | --- |
| Framework | Astro 7, `site: 'https://www.trecastagni1.it'`, `trailingSlash: 'always'`, sitemap, RSS, font Montserrat self-hosted (Fontsource) | Buono: nessuna chiamata a Google Fonts |
| Contenuti | `src/content/posts` (32 articoli) e `src/content/pages` (9 pagine) con schema Zod in `src/content.config.ts` | Buono; mancano le collezioni `eventi` e `documenti` |
| Deploy | `.github/workflows/deploy.yml`: build a ogni push su `main`, pubblicazione **solo** da tag `v*` o avvio manuale; `SITE_ENV=test` aggiunge `noindex` | Robusto per uno sviluppatore, inadatto a capi non tecnici |
| Redirect | `public/_redirects` (Netlify/Cloudflare) e `public/_headers` con `project.pages.dev` | **Ignorati da GitHub Pages**: da rimuovere |
| Media | `public/images/` 105 MB, 182 file; un video da 40 MB (`2022/06/video-aquile.mp4`), JPG da 9–10 MB; `.git` 102 MB | Sotto i limiti, ma da alleggerire |
| Embed terzi | Google Calendar (`/capi/`), Google Maps (`/contatti/`), YouTube e Vimeo (`/media/`) | Cookie di terze parti: serve consenso o click-to-load |
| Documentazione | `README.md` di una riga, nessuna `LICENSE`, in `docs/` solo il piano in .docx | Da completare per il passaggio di consegne |
| Privacy | `privacy.md` cita Cloudflare (non più usato) e una Gmail personale come contatto del titolare | Da aggiornare |

**Quick win (meno di un'ora ciascuno)**

- Togliere `_redirects` e `_headers` e spostare le pagine dismesse nell'opzione `redirects` di `astro.config.mjs`, che in output statico genera pagine con meta refresh.
- Riportare `public/images/` a `public/wp-content/uploads/` (con sostituzione dei percorsi nei `.md` e in `src/consts.ts`), così i vecchi link alle immagini continuano a funzionare senza redirect.
- Scrivere un README con «come pubblicare», «chi è owner» e «cosa non va mai nel repo».
- Aggiungere la LICENSE: MIT per il codice e una nota che testi, loghi e foto restano «tutti i diritti riservati» al gruppo.
- Convertire il .docx del piano in `docs/piano-migrazione.md`, così si legge e si versiona da GitHub.

## 3. Correzioni al piano

Nove punti del piano cambiano. I primi quattro vanno risolti prima di puntare il dominio. Fonti verificate il 02/12/2026 (elenco in fondo).

| # | Punto del piano | Problema | Correzione |
| --- | --- | --- | --- |
| 1 | Fonte del deploy | Corretta: per Astro serve **GitHub Actions** (Settings → Pages → Source), non un branch. Il problema è che oggi si pubblica solo da tag | Pubblicare a ogni push su `main`; tenere i tag solo come «rilascio» opzionale e per il rollback manuale |
| 2 | File `CNAME` / `site` | Con un workflow Actions personalizzato GitHub **non crea** il file CNAME e ignora quello presente: non serve | Dominio in Settings → Pages → Custom domain = `www.trecastagni1.it`; `site` in `astro.config.mjs` resta `https://www.trecastagni1.it` (già corretto) |
| 3 | Verifica del dominio | Non prevista: senza verifica, se Pages viene disattivato o il repo rinominato, un altro utente GitHub può pubblicare sul vostro dominio (takeover) | **Prima** di cambiare il DNS: organizzazione → Settings → Pages → Add a domain; l'agenzia crea il TXT `_github-pages-challenge-trec1agesci.trecastagni1.it` e lo lascia per sempre. Nessun record jolly `*.trecastagni1.it` |
| 4 | Redirect 301 | Pensati per Cloudflare Redirect Rules, che con DNS su Aruba non esistono più; GitHub Pages non legge `_redirects` | Immagini: percorso originale `/wp-content/uploads/`. Pagine dismesse: `redirects` di Astro (meta refresh + canonical). I 301 «veri» non sono possibili su Pages, ma qui coinvolgono 6 URL di un'area chiusa |
| 5 | Record A/CNAME su Aruba | Da fare dall'agenzia senza toccare MX/SPF/DKIM/PEC. Rischi: AAAA o A residui verso il vecchio hosting, record CAA che escludono Let's Encrypt | Radice `@`: 4 record A `185.199.108.153`, `.109.153`, `.110.153`, `.111.153` (facoltativi i 4 AAAA `2606:50c0:8000::153` … `8003::153`); `www`: CNAME → `trec1agesci.github.io`. Cancellare A/AAAA precedenti di `@` e `www`. Se esiste un CAA, aggiungere `letsencrypt.org`. Che il pannello Aruba accetti A multipli sulla radice è **da verificare** con l'agenzia (prassi comune, ma senza fonte ufficiale Aruba consultata) |
| 6 | Redirect www ↔ radice | Nessuna regola da scrivere: GitHub reindirizza da solo la radice verso `www` quando il custom domain è `www` e i due record esistono | Non usare redirect/«inoltro» Aruba sulla radice: interferirebbe con i record A |
| 7 | HTTPS Let's Encrypt | Automatico, ma l'opzione «Enforce HTTPS» può comparire fino a 24 ore dopo | Spuntare Enforce HTTPS appena disponibile; poi mettere la variabile `SITE_ENV=production` per togliere il `noindex` |
| 8 | Decap CMS + Netlify Identity | Identity (con Git Gateway) funziona per siti ospitati su Netlify. Per un sito su Pages servirebbe comunque un progetto Netlify solo per il login: un account in più, crediti del piano gratuito, un servizio dichiarato deprecato e poi ripristinato | Pages CMS (vedi §4) o, in alternativa, Sveltia CMS con autenticatore su Cloudflare Workers |
| 9 | Google Workspace for Nonprofits | Il piano cita TechSoup: oggi la verifica di idoneità Google la fa **Goodstack**. La pagina dei requisiti non elenca criteri specifici per l'Italia né dice se un'articolazione locale di un'associazione nazionale può candidarsi | 1) Chiedere ad Agesci Sicilia se gli indirizzi `@sicilia.agesci.it` sono già Workspace e se il gruppo può avere Drive condivisi e gruppi. 2) Solo se no, candidarsi con il C.F. del gruppo: idoneità **da verificare** con Goodstack. 3) Workspace richiede un TXT sul dominio: un'altra richiesta all'agenzia |

Restano validi del piano originale: repo pubblico senza dati personali, `noindex` sull'anteprima, `trailingSlash: 'always'`, URL identici a WordPress, sitemap e JSON-LD.

## 4. Confronto dei CMS

**Scelta consigliata: Pages CMS (versione ospitata, piano Free).** È l'unico dei quattro in cui i capi entrano con la sola email, senza account GitHub e senza un server OAuth da mantenere. Tutti salvano i contenuti come commit Markdown nel repo, quindi si può cambiare CMS senza rifare il sito.

| Criterio | Pages CMS | Sveltia CMS | Decap CMS | GitHub web / github.dev |
| --- | --- | --- | --- | --- |
| Costo | 0 € (Free senza scadenza); Pro 24 $/mese per progetto, non necessario | 0 €, open source MIT | 0 €, open source MIT | 0 € |
| Login dei capi | Invito via email gestito dall'app | GitHub (OAuth) o token personale | GitHub (OAuth) | GitHub |
| Serve un account GitHub? | No per chi scrive; sì per 1–2 amministratori | Sì, con permesso Write sul repo (salvo il servizio «Additions», costo da verificare) | Sì | Sì |
| Serve un server OAuth? | No (app ospitata; self-hosting possibile) | Sì: Cloudflare Worker gratuito o Netlify come provider OAuth; PKCE senza server non ancora disponibile su GitHub | Sì (Netlify o client OAuth esterno) | No |
| Curva di apprendimento | Bassa: moduli, caricamento immagini | Bassa: interfaccia moderna, anteprima | Media: interfaccia più datata | Alta: Markdown e front matter a mano |
| Manutenzione | Un file `.pages.yml`; dipendenza da un servizio terzo | `public/admin/` + Worker da aggiornare | `public/admin/` + OAuth; rilasci 3.x regolari | Nessuna |
| Rischi | Limiti API del Free mensili; ruoli granulari solo in Pro; i commit dei capi risultano dall'app, non dal singolo | Ancora in beta (1.0 annunciata e slittata più volte); un avviso XSS nel 2026, poi corretto | Progetto con 589 issue aperte; dipende da Netlify per il login semplice | Errori di sintassi rompono la build (il controllo in Actions li blocca) |

**Come usarli insieme**

- **Pages CMS** per i capi: news, eventi e documenti, con campi guidati (titolo, data, unità, immagine).
- **github.dev** (tasto `.` sul repo) per chi mantiene il sito: layout, configurazione, correzioni di massa.
- **Piano B**: se Pages CMS cambiasse condizioni, Sveltia CMS legge una configurazione simile; il passaggio richiede un account GitHub per ogni capo e un Worker Cloudflare gratuito.

Pages CMS è un servizio terzo con permesso di scrittura sul repo: dove ospita i dati e il suo accordo di trattamento sono **da verificare** prima dell'adozione. Il rischio è contenuto perché il repo è pubblico e non contiene dati personali, ma le email dei capi invitati vengono trattate dal servizio.

## 5. Area riservata

Il sito resta interamente pubblico: le comunicazioni riservate stanno in Google (Drive, Gruppi, Calendar) con accesso per persona, e il sito si limita a linkarle. Tutto ciò che finisce nel repo è pubblico e resta nella cronologia Git anche dopo la cancellazione, oltre che nei fork e nelle cache.

**Mai nel repo (né in un commit, né in una bozza)**

- Dati di ragazzi e famiglie: nomi completi associati a unità, età, indirizzi, telefoni, codici fiscali, documenti.
- Dati sanitari: allergie, terapie, vaccinazioni, gruppo sanguigno (art. 9 GDPR).
- Autorizzazioni, liberatorie e schede firmate, anche scansionate.
- Foto e video in cui i minori sono riconoscibili, senza liberatoria valida per la pubblicazione sul web.
- Elenchi con i dati dei censiti, liste d'attesa, verbali con dati personali, bilanci con nominativi.
- Credenziali, token, password, file `.env`, esportazioni del database WordPress (l'XML è già in `.gitignore`: bene).
- Link «segreti» a cartelle Drive riservate: un link nel repo è pubblico.

**Alternative gratuite**

| Esigenza | Strumento | Come si configura |
| --- | --- | --- |
| Documenti per i capi | Drive condiviso «Comunità Capi» (con Workspace) oppure cartella dell'account del gruppo | Condivisione solo con il gruppo `capi@`, mai «chiunque abbia il link» |
| Comunicazioni alle famiglie per unità | Gruppi Google `genitori-branco@`, `genitori-reparto@`, `genitori-clan@` + cartella Drive per unità | I capi unità aggiornano i membri a inizio anno; uscita dal gruppo a fine anno |
| Modulistica compilabile | Google Moduli con accesso limitato al dominio, o moduli cartacei | Raccolta solo dei dati necessari; risposte in un account del gruppo |
| Calendario capi | Google Calendar privato condiviso con `capi@` | Sul sito solo il calendario pubblico |
| Iscrizioni e dati sanitari | Strumenti previsti da Agesci per il censimento | DPIA prima di qualsiasi raccolta online di dati sanitari |

Sul sito: una pagina «Area famiglie» che spiega dove trovare le comunicazioni («riceverete l'invito via email dal capo unità») senza link diretti a risorse riservate. La cartella «Documenti» oggi linkata in `src/consts.ts` va controllata: deve contenere solo documenti pubblici, perché il suo link è nel repo e nel menu.

Senza Google Workspace i Gruppi Google funzionano anche con account Gmail, ma la proprietà resta all'account che li crea: usate sempre l'account istituzionale del gruppo, mai quello di un capo.

## 6. Automazioni gratuite con GitHub Actions

Nel repo pubblico i runner standard di GitHub Actions sono gratuiti e non consumano minuti; tutte le automazioni sotto restano a 0 €.

| Automazione | Quando parte | Come | Note |
| --- | --- | --- | --- |
| Build e deploy | Push su `main` (anche dal CMS), tag `v*`, avvio manuale | Modificare `deploy.yml`: togliere la condizione «solo tag» sul job `deploy`; aggiungere `paths-ignore: ['docs/**', '*.md']` per non ripubblicare per un README | La build fallita non pubblica nulla: il sito resta alla versione precedente |
| Controllo link rotti | Una volta a settimana e su ogni pull request | Azione `lycheeverse/lychee-action` sulla cartella `dist/`; apre una issue con l'elenco | Escludere Facebook/Instagram, che bloccano i controlli automatici |
| Calendario da Google Calendar | Alla build + una volta al giorno | Script Node che scarica l'iCal **pubblico** del calendario eventi e genera la pagina /calendario/ in HTML statico (sostituisce l'iframe e i suoi cookie) | Solo calendario pubblico; la URL iCal «indirizzo segreto» non va mai usata |
| Anteprima delle modifiche | Pull request da un branch | Build di controllo + artefatto `dist` scaricabile; per la redazione basta l'anteprima del CMS | Un'anteprima web per ogni PR richiede un secondo repo Pages: rimandato alla fase 3 |
| Aggiornamenti di sicurezza | Settimanale | `.github/dependabot.yml` per `npm` e `github-actions` | Le PR di Dependabot passano dal controllo build prima del merge |
| Pubblicazione programmata | Una volta al giorno (cron) | Ricostruisce il sito per far comparire news ed eventi con data futura | Nei repo pubblici i workflow programmati si disattivano dopo 60 giorni senza attività: va riattivato a mano dopo l'estate |

Permessi minimi: lasciare `permissions: contents: read` a livello di workflow e `pages: write` / `id-token: write` solo sul job di deploy, come già fatto. Bloccare le azioni di terzi a un tag di versione o a un hash di commit.

## 7. Roadmap del repo

La fase «subito» chiude il go-live sul dominio; le altre portano i capi a pubblicare da soli. Ruoli: **Ref. tecnico** = il capo o volontario che mantiene il sito; **Owner** = i 2+ proprietari dell'organizzazione GitHub; **Agenzia** = chi gestisce il DNS Aruba; **CoCa** = Comunità Capi. Effort in ore di lavoro effettivo, stimate.

| Fase | Attività | File o cartelle | Chi | Effort |
| --- | --- | --- | --- | --- |
| Subito | Organizzazione GitHub: almeno 2 owner con account istituzionali, 2FA obbligatoria, nessun account personale come unico owner | Settings dell'organizzazione `trec1agesci` | Owner | 1 h |
| Subito | Verifica del dominio (TXT) e poi richiesta all'agenzia dei record A/CNAME; controllo AAAA e CAA | Settings → Pages; zona DNS Aruba | Owner + Agenzia | 1 h + attesa |
| Subito | Immagini al percorso `/wp-content/uploads/`; via `_redirects` e `_headers`; `redirects` in Astro per le 6 pagine dismesse | `public/`, `astro.config.mjs`, `src/dismissed.mjs`, `src/content/**`, `src/consts.ts` | Ref. tecnico | 2 h |
| Subito | Deploy a ogni push su `main`; ruleset su `main` che vieta force-push e cancellazione | `.github/workflows/deploy.yml` | Ref. tecnico | 1 h |
| Subito | Revisione privacy: togliere Cloudflare, email istituzionale del titolare, embed con consenso o click-to-load | `src/content/pages/privacy.md`, `informativa-sulla-privacy.md`, `contatti.astro`, `media.md`, `capi.md` | Ref. tecnico + CoCa | 3 h |
| Subito | README, LICENSE, piano in Markdown | `README.md`, `LICENSE`, `docs/` | Ref. tecnico | 2 h |
| Subito | Go-live: Enforce HTTPS, `SITE_ENV=production`, Search Console, test dei vecchi URL | Settings → Pages; Variables | Ref. tecnico | 2 h |
| 1–3 mesi | Collezioni `eventi` e `documenti`, schema con campo `unita` e `pubblico` | `src/content.config.ts`, `src/content/` | Ref. tecnico | 4 h |
| 1–3 mesi | Pages CMS: configurazione, invito dei capi, prova su 2 news reali | `.pages.yml` | Ref. tecnico + 2 capi | 4 h |
| 1–3 mesi | Calendario da iCal, controllo link, Dependabot | `scripts/`, `.github/workflows/`, `.github/dependabot.yml` | Ref. tecnico | 5 h |
| 1–3 mesi | Alleggerire i media: JPG ridimensionati, video su YouTube/Vimeo e non nel repo; immagini via `astro:assets` per le nuove | `public/wp-content/uploads/`, `src/assets/` | Ref. tecnico | 3 h |
| 1–3 mesi | Account Google istituzionale, Gruppi e cartelle Drive per ruolo; decisione su Workspace (Agesci Sicilia o Google for Nonprofits) | Fuori dal repo | CoCa | 4 h |
| 6 mesi | Documentazione per il passaggio di consegne e prova «da zero» fatta da un capo nuovo | `docs/passaggio-consegne.md`, `docs/come-pubblicare.md`, `docs/account-e-accessi.md` | Ref. tecnico + capo nuovo | 4 h |
| 6 mesi | Revisione annuale (a settembre): owner, inviti CMS, membri dei Gruppi, scadenza dominio, workflow programmati riattivati | `docs/checklist-annuale.md` | Owner + CoCa | 2 h/anno |
| 6 mesi | Valutare un'anteprima web per pull request (secondo repo Pages) e, se serve, Sveltia come piano B | `.github/workflows/preview.yml` | Ref. tecnico | 4 h |

**Continuità tra volontari, in breve.** L'account email del gruppo (per esempio quello già usato per il calendario) è il proprietario di tutto: organizzazione GitHub, Google, Pages CMS. Le password stanno in un gestore condiviso tra i due owner, non nel repo. In `docs/account-e-accessi.md` si scrive chi ha accesso a cosa, mai le credenziali.

## 8. Struttura di cartelle proposta per `src/content/`

Una collezione per tipo di contenuto. Nelle news il nome del file resta lo slug dell'URL (`uscita-di-apertura-2026.md` → `/2026/10/uscita-di-apertura-2026/`), come oggi: rinominare i file esistenti cambierebbe gli URL. Negli eventi il prefisso `AAAA-MM-GG` ordina l'elenco da solo.

```text
src/content/
├── posts/                      # news (esistente): /AAAA/MM/slug/
│   ├── uscita-di-apertura-2026.md
│   └── …
├── eventi/                     # attività pubbliche, se non arrivano da iCal
│   └── 2027-04-24-uscita-di-primavera.md
├── documenti/                  # schede descrittive di documenti PUBBLICI
│   └── regolamento-assemblea-di-gruppo.md
└── pages/                      # pagine statiche (esistente)
    └── …
public/
├── wp-content/uploads/AAAA/MM/ # media storici, percorsi identici a WordPress
└── uploads/AAAA/                # nuovi media caricati dal CMS (già compressi)
```

Campi del front matter (schema Zod in `src/content.config.ts`):

| Collezione | Campi obbligatori | Campi facoltativi |
| --- | --- | --- |
| `posts` | `title`, `date`, `categories` (news, branco, reparto, clan) | `coverImage`, `description` (max 160 caratteri), `draft` |
| `eventi` | `title`, `start`, `unita` (gruppo, branco, reparto, clan, coca) | `end`, `luogo` (solo generico: «Santuario di Trecastagni»), `descrizione` |
| `documenti` | `title`, `categoria` (regolamenti, bilanci, modulistica), `file` (PDF in `public/` **oppure** link a Drive pubblico) | `anno`, `aggiornato` |

Il campo `draft: true` esclude un contenuto dalla build: le bozze restano comunque leggibili nel repo pubblico, quindi non devono contenere nulla di riservato. Il bilancio 2022/23 oggi in `public/images/2023/11/` va riletto: deve essere privo di nominativi prima di restare pubblico.

## 9. Checklist GDPR e sicurezza

Da spuntare prima del go-live e poi una volta l'anno. I punti segnati «referente privacy» vanno validati dal referente privacy Agesci (regionale o nazionale): questo documento non sostituisce il suo parere né una DPIA.

**Repository**

- [ ] Nessun dato personale di ragazzi e famiglie in file, commit, issue o pull request (ricerca su email, telefoni, codici fiscali).
- [ ] Foto e video in `public/` controllati uno per uno: minori riconoscibili solo con liberatoria per il web, altrimenti rimossi (anche il video da 40 MB del 2022).
- [ ] Se qualcosa di riservato è già stato pubblicato: rimozione dalla cronologia con `git filter-repo`, richiesta a GitHub di pulire le cache, e notifica al referente privacy per valutare se è una violazione da notificare entro 72 ore. Una cancellazione normale non basta.
- [ ] Secret scanning e push protection attivi (gratuiti sui repo pubblici); nessun token nel codice, solo in Settings → Secrets.
- [ ] Ruleset su `main`: niente force-push né cancellazione del branch.
- [ ] Organizzazione: 2FA obbligatoria, almeno 2 owner, permessi minimi (Write solo a chi pubblica, Maintain/Admin solo agli owner).
- [ ] Revisione degli accessi a ogni cambio di anno scout: chi lascia il servizio perde l'accesso a GitHub, Pages CMS, Drive e Gruppi.

**Sito**

- [ ] HTTPS obbligatorio attivo; dominio verificato; nessun record DNS jolly.
- [ ] Nessun analytics; se in futuro servisse, solo uno strumento senza cookie, e informativa aggiornata prima di attivarlo.
- [ ] Embed di terzi (Google Maps, Calendar, YouTube, Vimeo): caricati solo dopo un clic con avviso, oppure sostituiti da un link o un'immagine statica. YouTube in modalità `youtube-nocookie.com`. Altrimenti serve un banner cookie con consenso preventivo (Linee guida cookie del Garante, 2021). Referente privacy.
- [ ] Informativa privacy: titolare e contatto con un indirizzo del gruppo, non personale; fornitori aggiornati (GitHub, Google, eventuale Pages CMS; togliere Cloudflare); trasferimenti extra-UE e relative garanzie. Referente privacy.
- [ ] Il ruolo di «responsabile del trattamento» (art. 28) attribuito a una persona del gruppo: probabilmente è un «autorizzato» interno, non un responsabile. Referente privacy.
- [ ] Modulo della lista d'attesa (Google Moduli): solo dati minimi, informativa nel modulo, tempi di conservazione decisi e rispettati, risposte nell'account del gruppo. Referente privacy.
- [ ] Pagina «Uso di immagini» coerente con le liberatorie effettivamente raccolte.

**Fornitori extra-UE**

| Servizio | Dove | Dati trattati | Garanzie da citare nell'informativa |
| --- | --- | --- | --- |
| GitHub (Microsoft) | USA | IP dei visitatori nei log di Pages; account dei maintainer | EU-US Data Privacy Framework e clausole contrattuali standard: stato dell'adesione **da verificare** sul sito del DPF |
| Google (Workspace, Moduli, Calendar, Drive) | USA/UE | Dati della lista d'attesa, documenti, email | Con Workspace: accordo di trattamento dati Google; senza Workspace (Gmail) l'accordo non c'è: un motivo in più per Workspace |
| Pages CMS | Da verificare | Email dei capi invitati | Accordo di trattamento: da verificare prima dell'adozione |
| YouTube / Vimeo | USA | IP e cookie dei visitatori, solo dopo il clic | Consenso tramite click-to-load |

**Quando chiedere un parere al referente privacy Agesci**: prima del go-live (informativa e cookie), prima di raccogliere qualsiasi dato online (moduli, iscrizioni), prima di pubblicare foto di minori, per la chiusura dell'area riservata WordPress con dati sanitari, e subito in caso di dati pubblicati per errore. Per la cancellazione dei dati sanitari sul vecchio WordPress serve anche la conferma scritta dell'agenzia su database e backup.

## 10. Bozza della guida «Come pubblicare una news»

Per un capo senza competenze tecniche, con Pages CMS già configurato. I nomi esatti dei pulsanti vanno confermati sulla configurazione reale.

1. **Prepara il testo e la foto.** Titolo breve, data, poche righe chiare. Foto orizzontale, possibilmente sotto 1 MB, senza ragazzi riconoscibili a meno che abbiano una liberatoria per il web.
2. **Controlla cosa non scrivere.** Niente cognomi di ragazzi, numeri di telefono personali, indirizzi di casa, informazioni sulla salute. Per orari e luoghi precisi delle uscite usa i canali delle unità, non il sito.
3. **Apri il pannello.** Vai su `app.pagescms.org` ed entra con l'email con cui hai ricevuto l'invito.
4. **Scegli il sito e la sezione.** Apri «AGESCI Trecastagni 1», poi «News», poi «Nuovo».
5. **Compila i campi.** Titolo, data, categoria (News, Branco, Reparto o Clan) e, se vuoi, una descrizione di una riga.
6. **Carica la foto.** Nel campo «Immagine» scegli il file dal telefono o dal PC.
7. **Scrivi il testo.** Usa i pulsanti per grassetto, elenchi e link; non incollare testo da Word con formattazioni strane.
8. **Rileggi nell'anteprima.** Se la news non è pronta, salvala come bozza: ricorda che anche le bozze sono leggibili da chiunque guardi il repository.
9. **Salva.** Dopo il salvataggio il sito si aggiorna da solo in circa 2–3 minuti.
10. **Controlla e chiedi aiuto.** Apri `www.trecastagni1.it` e verifica la news. Se non compare dopo 10 minuti, o hai pubblicato qualcosa per errore, scrivi subito al referente tecnico: un dato personale pubblicato va rimosso anche dalla cronologia, non basta cancellare la news.

## 11. Ipotesi, limiti gratuiti e fonti

**Ipotesi adottate** (da confermare): 4–8 capi che pubblicano, nessuno sviluppatore; meno di 2.000 visite al mese; budget hosting 0 €/anno; il dominio resta intestato al gruppo e rinnovato tramite l'agenzia; il WordPress su Aruba resta acceso finché i dati dell'area riservata non sono gestiti.

| Servizio | Limite del piano gratuito | Margine per il gruppo | Cosa potrebbe diventare a pagamento |
| --- | --- | --- | --- |
| GitHub Pages | Sito pubblicato max 1 GB; repo consigliato sotto 1 GB; banda 100 GB/mese (soft); deploy max 10 minuti; vietato l'uso commerciale e le transazioni sensibili | Sito \~105 MB: ampio margine se i video stanno su YouTube/Vimeo | Nulla, finché il repo resta pubblico |
| GitHub Actions | Runner standard gratuiti sui repo pubblici | Build di pochi minuti | Solo se il repo diventasse privato (inclusi 12 $/mese di calcolo, poi blocco) |
| Pages CMS | Free senza scadenza; quota mensile di richieste API per repo | Poche news al mese | Pro a 24 $/mese per progetto, solo se servissero ruoli granulari |
| Sveltia / Decap | Software gratuito | — | Eventuale Worker Cloudflare: piano gratuito sufficiente (limiti da verificare) |
| Google Workspace for Nonprofits | Gratuito se l'organizzazione è verificata | — | Edizioni avanzate a prezzo scontato, non necessarie |
| Dominio .it | Sempre a pagamento | Già nel contratto con l'agenzia | Il rinnovo: verificare scadenza e costo |

**Da verificare** (non trovato su fonti ufficiali): istruzioni del pannello DNS Aruba per A multipli sulla radice e per CAA; idoneità di un gruppo Agesci a Google for Nonprofits; sede e accordo di trattamento di Pages CMS; adesione di GitHub al Data Privacy Framework; costo di Sveltia CMS Additions; data di uscita di Sveltia 1.0.

**Fonti consultate il 02/12/2026**

- GitHub Docs: [Managing a custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) (IP, redirect www, CNAME con Actions, HTTPS)
- GitHub Docs: [Verifying your custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)
- GitHub Docs: [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- GitHub Docs: [GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions)
- Netlify: [Deprecation of Netlify Identity](https://netlify.com/changelog/deprecation-netlify-identity) (28/02/2025) e [Auth0 extension and Identity changes](https://www.netlify.com/blog/auth0-extension-identity-changes/) (Identity di nuovo supportato)
- Sveltia CMS: [GitHub backend](https://sveltiacms.app/en/docs/backends/github)
- Pages CMS: [Docs](https://pagescms.org/docs/), [Collaborators](https://pagescms.org/docs/guides/collaborators/), [Pricing](https://pagescms.org/pricing/)
- Decap CMS: [GitHub backend](https://decapcms.org/docs/github-backend/)
- Google for Nonprofits: [Eligibility guidelines](https://support.google.com/nonprofits/answer/3215869?hl=en), [Get verified by Goodstack](https://support.google.com/nonprofits/answer/12016036)
- Repo analizzato: [trec1agesci/trec1agesci.github.io](https://github.com/trec1agesci/trec1agesci.github.io), commit `7c1602d`
