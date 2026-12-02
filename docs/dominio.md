# Dominio e go-live

Come il dominio `trecastagni1.it` punta al sito su GitHub Pages, e cosa fare il giorno del passaggio dal vecchio WordPress. I record DNS li modifica il gestore del dominio: il gruppo li chiede per email.

## Record DNS

| # | A cosa serve | Record | Quando |
| --- | --- | --- | --- |
| G1 | Dimostra a GitHub che il dominio è del gruppo (account `trec1agesci`) e impedisce ad altri di usarlo | TXT `_github-pages-challenge-trec1agesci.trecastagni1.it` = `1c07abc3b42393554891567bc9e208` · **non va mai rimosso** | Subito |
| G2 | Fa puntare il dominio al sito | `@`: 4 A `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (facoltativi 4 AAAA `2606:50c0:8000::153` … `8003::153`); `www`: CNAME `trec1agesci.github.io`; via i vecchi A/AAAA di `@` e `www`; se c'è un CAA, aggiungere `letsencrypt.org`. MX, SPF/DKIM e PEC invariati | Il giorno del go-live |

Il codice TXT non è un segreto: chiunque può leggerlo nel DNS.

## Sequenza

1. Si manda al gestore l'email qui sotto (una sola, con entrambe le richieste).
2. Il gestore crea il TXT (G1) e conferma. Si controlla che sia online con `nslookup -type=TXT _github-pages-challenge-trec1agesci.trecastagni1.it`, poi, con l'account `trec1agesci`, **Verify** in `github.com/settings/pages`.
3. Si concorda con il gestore la data di G2.
4. Il giorno di G2 si fa il go-live (sotto). **Non impostare il dominio nel repository prima**: `trec1agesci.github.io` verrebbe reindirizzato al vecchio WordPress e l'anteprima non sarebbe più raggiungibile.

## Email al gestore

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

## Go-live

1. Repository → Settings → Pages → Custom domain `www.trecastagni1.it`; **Enforce HTTPS** appena disponibile (può volerci fino a 24 ore).
2. Settings → Secrets and variables → Actions → Variables: `SITE_ENV=production`, poi Actions → Build e deploy → **Run workflow**. Le pagine perdono il `noindex`.
3. In `.github/workflows/links.yml` togliere `trecastagni1\.it` dalle esclusioni.
4. Google Search Console: aggiungere la proprietà del dominio e inviare `sitemap-index.xml`.
5. Provare i vecchi indirizzi: alcuni articoli `/AAAA/MM/slug/`, le categorie, le pagine dismesse (`/login-page/` …, rimandano a `/iscrizione/`), `/feed/`. Le vecchie immagini `/wp-content/uploads/…` danno 404: è previsto, le immagini ora stanno in `/images/`.
6. Tag `vAAAA.MM.GG` sul commit del go-live, come punto di ripristino.

## Prima di spegnere WordPress

- Cancellare i dati sanitari raccolti dal vecchio modulo «Registrazione Associato» (e le relative esportazioni), con il referente privacy. Il sito nuovo non raccoglie dati sanitari: il gruppo usa un modulo PDF compilabile consegnato firmato.
- Nessuna esportazione del vecchio WordPress va nel repository.
