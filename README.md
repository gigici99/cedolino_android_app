# Cedolino

App personale per Android e iOS per gestire in privato buste paga, presenze, ferie/permessi, guadagni e TFR.
I dati restano **solo sul telefono**: SQLite locale, nessun account, nessun server.

## Funzioni

- **Aziende e contratti**: CCNL, livello, tipo, date, RAL, mensilità, ore settimanali, giorni lavorativi, ferie e permessi annui, santo patrono, destinazione TFR. Più contratti per azienda (promozioni, cambi livello) e più aziende nel corso della carriera.
  **Aumenti CCNL** (decorrenza + € lordi/mese, la RAL cresce di importo × mensilità) e **scaglioni di apprendistato** (durata + % della RAL piena).
- **Modelli CCNL**: 21 CCNL tra i più diffusi (metalmeccanici industria/PMI/artigiani, commercio, turismo, chimico,
  gomma-plastica, alimentare, tessile, legno, edilizia, logistica, multiservizi, vigilanza, domestico, credito, assicurazioni,
  TLC, studi professionali, cooperative sociali, sanità privata) con livelli, minimi tabellari datati e tranche future,
  mensilità, orario, ferie, ROL/ex festività, fondo pensione, permessi speciali e fonti. Scegliendo CCNL e livello il contratto
  si precompila (RAL minima, aumenti CCNL futuri, ferie, permessi, fondo); tutto resta modificabile. I modelli inclusi sono in
  sola lettura: si duplicano in **modelli personali** (inclusi nel backup) per accordi aziendali o minimi aggiornati.
  Dati in `src/data/ccnl.ts`, aggiornati alla data indicata nel file: verificare sempre con la busta paga.
- **Permessi speciali**: per contratto (lutto, donazione sangue/midollo, L. 104, seggio, matrimonio, studio…), segnabili nel
  calendario presenze senza scalare ferie/ROL, con usati e spettanti per anno.
- **Saldo ferie/permessi**: per ogni mese valgono i valori del cedolino; nei mesi senza cedolino calendario presenze + maturazione da contratto.
  **Storico per anno** (residuo, maturate, godute, saldo di fine anno): il residuo passa da un anno all'altro in automatico
  nella stessa azienda (anche tra contratti diversi) e si può correggere per singolo anno.
- **Situazione iniziale**: per chi lavora già da anni nella stessa azienda, TFR accumulato e residui ferie/permessi a una
  data (dall'ultimo cedolino). L'app li converte in saldo iniziale TFR e riporto dell'anno, poi continua il conto da sola;
  gli anni precedenti senza dati non compaiono nello storico. Da Impostazioni o dalla scheda contratto.
- **Cedolini**: lordo, netto, INPS, IRPEF, addizionali, quota TFR (con stima lordo/13,5), giorni e ore lavorate, straordinari, ferie e permessi maturati/goduti, festività godute/non godute/lavorate, voci libere (competenze/trattenute), 13ª e 14ª.
  Il pulsante "Compila da presenze e calendario" riempie i campi presenze/festività in automatico.
- **Presenze**: calendario mensile; i giorni lavorativi senza segnalazioni contano come lavorati. Ferie (intere o a ore), permessi a ore, malattia, smart working, straordinari, lavoro festivo, altre assenze. Saldo annuo ferie/permessi con residui dell'anno precedente e maturazione 1/12 al mese.
- **Festività**: scaricate una volta l'anno da [Nager.Date](https://date.nager.at) (nessun dato personale inviato). Se il telefono è offline si usa un calendario calcolato localmente (Pasqua inclusa, 4 ottobre dal 2026). Il santo patrono si imposta nel contratto.
- **Riepilogo**: lordo/netto/trattenute/TFR da inizio anno fino al mese scelto, dall'assunzione nell'azienda attuale, in carriera; confronto con la RAL pro-rata; andamento mensile; totali per azienda.
- **TFR**: quote mensili dai cedolini più movimenti (saldo iniziale, rivalutazione, anticipo, liquidazione). Vista per anno,
  per mese scelto (mese, progressivo, totale) e per azienda o cumulativa; TFR in azienda separato da quello versato al fondo.
- **Fondo pensione**: data di adesione, contributo tuo e del datore (% e/o € fissi), importi reali nei cedolini e versamenti
  volontari. Prospetto annuale del limite deducibile (5.164,57 € fino al 2025, 5.300 € dal 2026; il TFR non conta) con
  quanto si può ancora versare.
- **Backup**: esporta l'intero DB (`.db`) dal foglio di condivisione di sistema (Drive, File/iCloud, email, …). Il ripristino valida il file e sostituisce tutti i dati in un'unica transazione.

## Stack

Expo SDK 58, React Native, TypeScript, Expo Router, expo-sqlite, expo-file-system, expo-sharing, expo-document-picker.

```
src/
  app/            schermate (Expo Router): (tabs)/ home, cedolini, presenze, riepilogo, impostazioni
                  cedolino/[id], azienda/[id], contratto/[id], tfr/[id]
  db/schema.ts    schema e migrazioni (PRAGMA user_version)
  db/repo.ts      query
  lib/            calcoli (presenze, ferie, festività, apprendistato, aumenti CCNL), backup, formattazione
  components/ui.tsx  componenti grafici
docker/           immagine di build Android
scripts/          build-apk.ps1
```

## Avvio

```bash
npm install
npx expo start          # scansiona il QR con Expo Go (Android) o la fotocamera (iOS)
```

Controlli: `npx tsc --noEmit`, `npx expo lint`, `npx expo-doctor`.

## Build APK in Docker (consigliato, nessuna installazione Android sul PC)

Requisito: Docker Desktop avviato. L'immagine contiene JDK 17, Node e Android SDK; il codice viene montato in sola
lettura e l'APK finisce in `build-output/` e nella root del progetto.

```powershell
npm run build:apk                       # solo arm64 (veloce, ~30 MB)
.\scripts\build-apk.ps1 -Archs all      # tutte le architetture
```

La prima build scarica SDK/NDK/Gradle (lenta); le successive usano la cache nei volumi Docker (~8 minuti).
L'APK è firmato con la chiave di debug: va bene per uso personale, non per il Play Store.

## Build con Expo (EAS, nel cloud)

```bash
npx eas-cli@latest build -p android --profile preview   # APK da installare
npx eas-cli@latest build -p ios                         # serve un account Apple Developer
```

## Backup

Impostazioni → Esporta backup crea un file `.db` (SQLite) da salvare dove si vuole; Ripristina sostituisce tutti i dati
dopo averli validati. I backup di versioni precedenti vengono migrati allo schema corrente.

## Licenza

[PolyForm Noncommercial 1.0.0](LICENSE): puoi usare, studiare, modificare e condividere questo software per scopi
**non commerciali** (uso personale, studio, hobby, enti non profit). **Non è consentito venderlo o usarlo per scopi
commerciali** senza il permesso dell'autore.

Required Notice: Copyright (c) 2026 gigici99 (https://github.com/gigici99)

## Aggiungere una migrazione

In `src/db/schema.ts` incrementa `DATABASE_VERSION` e aggiungi un blocco `if (v < N) { ... }`.
Anche i backup vecchi vengono portati allo schema corrente in fase di ripristino.

Regole: le migrazioni **aggiungono** (colonne nullable o con default, nuove tabelle), non rinominano né cancellano;
le nuove tabelle vanno aggiunte anche a `TABLES` per backup e ripristino.

## Test di compatibilità del database

Il punto di partenza è sempre la versione su `main` (l'app installata e i suoi backup):

```bash
npm test                         # tutti i test (calcoli + database)
npm run test:calc                # calcoli: ferie a catena, TFR, fondo pensione
npm run test:db                  # base = main, contro il codice del branch corrente
DB_BASE=<branch|tag> npm run test:db
KEEP=1 npm run test:db           # conserva DB e backup generati per ispezionarli
```

Con il codice di `main` crea un DB realistico e ne esporta il backup; con il codice corrente verifica:

1. aggiornamento dell'app sul DB del telefono (migrazione, dati intatti);
2. import del backup di `main` (anche nel vecchio formato con intestazione WAL);
3. round-trip export/import della versione corrente;
4. che l'app di `main` rifiuti, senza toccare i dati, un backup di uno schema più recente.

I moduli nativi Expo sono sostituiti da stub su `node:sqlite` (`tests/db-compat/stubs`): il codice dell'app gira
invariato. Da eseguire prima di ogni merge in `main` che tocchi `src/db` o `src/lib/backup.ts`.
