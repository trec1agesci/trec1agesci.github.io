# Checklist annuale (settembre)

Da fare a inizio anno scout, dopo il cambio dei servizi. Ci vuole circa un'ora. Il referente tecnico la segue con un Capo Gruppo.

## Accessi

- [ ] Collaboratori del repository (Settings → Collaborators): togliere chi ha lasciato il servizio, aggiungere i nuovi capi autori ([come fare](account-e-accessi.md#dare-e-togliere-un-accesso)).
- [ ] Gestore di password: almeno due persone in servizio hanno accesso agli account del gruppo; cambiare le password conosciute da chi è uscito.
- [ ] Account GitHub `trec1agesci` e Google del gruppo: verifica in due passaggi attiva, codici di recupero ancora validi e salvati.
- [ ] Settings → GitHub Apps / Applications: l'app di Pages CMS ha accesso solo a questo repository; nessun'altra app sconosciuta.

## Automatismi

- [ ] Actions → **Build e deploy**: c'è una run della notte negli ultimi giorni. Se GitHub l'ha sospesa (succede dopo 60 giorni senza modifiche al repository), premere **Enable workflow**.
- [ ] Actions → **Controllo link**: ultima run verde, oppure link rotti sistemati.
- [ ] Pull requests: nessuna PR di Dependabot ferma da settimane. Si uniscono solo se la build della PR è verde.
- [ ] Repository → Settings → Code security: Secret scanning e Push protection attivi.

## Contenuti

- [ ] Google Calendar pubblico: inseriti gli eventi del nuovo anno; la pagina [Calendario](https://www.trecastagni1.it/capi/) li mostra.
- [ ] Cartella Drive «Documenti»: aggiunti i documenti pubblici del nuovo anno (bilancio, regolamenti); nessun documento con dati personali; condivisione «chiunque abbia il link» solo per questa cartella.
- [ ] Pagine Gruppo, Iscrizione/Lista d'attesa e Contatti: informazioni ancora giuste.
- [ ] Privacy: se sono cambiati fornitori o servizi, aggiornare la [privacy](../src/content/pages/privacy.md) e farla rivedere al referente privacy.

## Dominio

- [ ] Scadenza del dominio `trecastagni1.it` controllata con il gestore; rinnovo pagato.
- [ ] Settings → Pages: dominio verificato, **Enforce HTTPS** attivo. Il record TXT di verifica di GitHub non va mai tolto.

## Una volta, dopo il passaggio di consegne

- [ ] Prova «da zero»: un capo che non ha mai usato il sito pubblica una news seguendo solo la [guida](guida-news.md). Dove si blocca, si corregge la guida.
