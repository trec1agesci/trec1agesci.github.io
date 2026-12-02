# Account e accessi

Chi ha accesso a cosa, per ruolo. **Qui non si scrivono mai nomi, password, codici o link riservati**: il repository è pubblico. Le credenziali stanno nel gestore di password condiviso del gruppo.

## Regole

- Ogni account del gruppo ha la verifica in due passaggi attiva. Password, codici di recupero e app di autenticazione sono accessibili ad **almeno due persone** (di norma un Capo Gruppo e il referente tecnico), così nessuno resta l'unico a poter entrare.
- Chi lavora sul sito usa il **proprio** account GitHub, invitato come collaboratore. L'account del gruppo serve solo per le impostazioni.
- Chi lascia il servizio perde gli accessi entro settembre (vedi [checklist annuale](checklist-annuale.md)).

## Servizi

| Servizio | A cosa serve | Proprietario | Chi accede |
| --- | --- | --- | --- |
| Account Google del gruppo (`trec1agesci@gmail.com`) | Email dell'account GitHub, Google Calendar, Drive dei documenti pubblici | Gruppo | Capi Gruppo, referente tecnico |
| Account GitHub `trec1agesci` | Proprietario del repository: impostazioni di Pages, regole, variabili, app installate | Gruppo | Capi Gruppo, referente tecnico |
| Repository `trec1agesci/trec1agesci.github.io` | Codice e contenuti del sito | Account `trec1agesci` | Collaboratori (possono scrivere): referente tecnico, eventuali aiutanti e capi autori |
| Pages CMS ([app.pagescms.org](https://app.pagescms.org)) | Scrivere le news senza toccare il codice | App GitHub installata sull'account `trec1agesci`, solo su questo repository | Capi autori, entrando con il proprio account GitHub collaboratore |
| Google Calendar pubblico del gruppo | Eventi mostrati in `/capi/` (il sito lo copia ogni notte) | Account Google del gruppo | Chi gestisce il calendario del gruppo |
| Cartella Google Drive «Documenti» | Documenti pubblici linkati dal menu | Account Google del gruppo | Capi Gruppo e chi la aggiorna. Deve contenere **solo** documenti pubblici |
| Dominio `trecastagni1.it` | Indirizzo del sito e email | Gestore del dominio (contatto nel gestore di password) | Capi Gruppo; record DNS descritti nel [piano](piano-esecuzione-evolutiva.md#richieste-al-gestore-del-dominio) |

## Ruoli

- **Capi Gruppo**: titolari degli account del gruppo; approvano chi ottiene un accesso; firmano le richieste al gestore del dominio.
- **Referente tecnico**: mantiene il sito, invita e rimuove i collaboratori, segue aggiornamenti e controlli automatici. È «autorizzato al trattamento» (art. 29 GDPR), come scritto nella [privacy](../src/content/pages/privacy.md).
- **Referente privacy**: valuta nuovi fornitori e testi legali; va avvisato subito se un dato personale finisce online per errore.
- **Capi autori**: scrivono e modificano le news con Pages CMS seguendo la [guida](guida-news.md).

## Dare e togliere un accesso

**Nuovo autore di news**
1. Il capo crea un account GitHub personale (gratuito) e attiva la verifica in due passaggi.
2. Il referente tecnico, con l'ok di un Capo Gruppo: repository → Settings → Collaborators → **Add people** (sui repository di un account personale i collaboratori possono sempre scrivere: non c'è un permesso da scegliere).
3. Il capo accetta l'invito ricevuto per email ed entra in [app.pagescms.org](https://app.pagescms.org) con GitHub.
4. Gli si manda la [guida per pubblicare](guida-news.md).

**Chi lascia il servizio**
1. Settings → Collaborators → **Remove**.
2. Se conosceva password dell'account del gruppo o del gestore di password: cambiarle e rigenerare i codici di recupero.
