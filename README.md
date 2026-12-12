# Cedolino

A private, offline app to keep track of your Italian payslips (*cedolini*), attendance, holidays and leave, earnings,
severance pay (*TFR*) and pension fund contributions.

All data stays **on your phone**: a local SQLite database, no account, no server, no analytics.
Backups are plain database files that you save wherever you like.

> **Platform:** Android only for now. The code is built with Expo / React Native, so an iOS version is possible in the
> future, but it is not built or tested yet.
>
> **Language:** the app's interface is in Italian, since it follows Italian payroll rules (CCNL, TFR, ROL, 730…).

---

## Contents

- [Get the app on your Android phone](#get-the-app-on-your-android-phone)
  - [Option 1: build the APK with Docker (recommended)](#option-1-build-the-apk-with-docker-recommended)
  - [Option 2: build in the cloud with Expo EAS](#option-2-build-in-the-cloud-with-expo-eas)
  - [Install the APK](#install-the-apk)
  - [Update to a new version without losing data](#update-to-a-new-version-without-losing-data)
- [What the app does](#what-the-app-does)
- [Privacy and backups](#privacy-and-backups)
- [Development](#development)
- [Support the project](#support-the-project)
- [License](#license)

---

## Get the app on your Android phone

The app is not on the Play Store: you build an APK file from this repository and install it on your phone.

### Option 1: build the APK with Docker (recommended)

No Android Studio, Java or Android SDK needed on your computer: everything runs inside a Docker container.

**Requirements**

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and **running**
- [Git](https://git-scm.com/)
- About 10 GB of free disk space (Android SDK, NDK and Gradle caches)

**Windows (PowerShell)**

```powershell
git clone https://github.com/gigici99/cedolino_android_app.git
cd cedolino_android_app
.\scripts\build-apk.ps1               # arm64 only: fits almost every modern phone (~30 MB)
.\scripts\build-apk.ps1 -Archs all    # all architectures (bigger file, for old or unusual devices)
```

**macOS / Linux**

```bash
git clone https://github.com/gigici99/cedolino_android_app.git
cd cedolino_android_app
mkdir -p build-output
docker build -t cedolino-android -f docker/android.Dockerfile docker
docker run --rm -e ARCHS=arm64-v8a \
  -v "$PWD:/src:ro" -v "$PWD/build-output:/out" \
  -v cedolino-gradle:/root/.gradle -v cedolino-npm:/root/.npm -v cedolino-sdk:/opt/android-sdk \
  cedolino-android
```

The APK is written to `build-output/cedolino.apk` (on Windows it is also copied to the project root as `cedolino.apk`).

The first build downloads the Android SDK, NDK and Gradle and takes a while. Later builds reuse the Docker volumes
(`cedolino-gradle`, `cedolino-npm`, `cedolino-sdk`) and take a few minutes. The APK is signed with a debug key: fine for
personal use, not for publishing on the Play Store.

### Option 2: build in the cloud with Expo EAS

Requires a free [Expo](https://expo.dev) account and [Node.js](https://nodejs.org/) 20 or newer.

```bash
npm install
npx eas-cli@latest build -p android --profile preview
```

When the build finishes, EAS gives you a link to download the APK.

### Install the APK

1. Copy `cedolino.apk` to your phone (USB cable, Google Drive, email to yourself…), or open the EAS download link on
   the phone.
2. Open the file. Android asks you to allow installing apps from that source (*Install unknown apps*): allow it for the
   app you used to open the file (Files, Drive, Chrome…).
3. Tap **Install**. Google Play Protect may warn you that the app comes from an unknown developer: choose
   *Install anyway*.

### Update to a new version without losing data

1. In the app, go to **Impostazioni → Esporta backup** and save the file somewhere safe (just in case).
2. Build the new APK and install it **over** the existing app. **Do not uninstall first**: uninstalling deletes the
   app's data.
3. On first launch the app upgrades its database automatically. Backups from older versions can always be restored in
   newer ones.

---

## What the app does

**Companies and contracts**
- Several companies over your career, and several contracts per company (promotions, level changes).
- Per contract: CCNL, level, contract type, dates, gross yearly salary (RAL), number of monthly payments, weekly hours,
  working days, yearly holidays and leave, patron saint's day, where your TFR goes.
- Scheduled CCNL pay rises (date + gross €/month) and apprenticeship steps (duration + % of full pay).

**CCNL templates and pre-filling**
- 21 of the most common Italian national contracts: metalworkers (industry, SMEs, craft firms), retail, tourism,
  chemicals, rubber and plastics, food, textiles, wood and furniture, construction, logistics, multi-services, security,
  domestic work, banking, insurance, telecoms, professional offices, social cooperatives, private healthcare.
- Each template has levels, dated minimum wages with future instalments, payments per year, hours, holidays, ROL and
  ex-holiday hours, pension fund, special leave, sources and a reliability rating.
- Picking a CCNL and a level pre-fills the contract (minimum RAL, future pay rises, holidays, leave, pension fund).
  Everything stays editable.
- Built-in templates are read-only. Duplicate one to create your **own template** (e.g. a company agreement or newer
  minimums); personal templates are included in backups.
- The data lives in `src/data/ccnl.ts` together with the date it was checked. Always compare it with your own payslip.

**Payslips**
- Gross, net, INPS, IRPEF, regional and municipal taxes (*addizionali*), TFR share, days and hours worked, overtime,
  holidays and leave accrued and taken, public holidays, free items (earnings and deductions), 13th and 14th month.
- Shortcuts: copy the deductions from the previous month, quick-add common items, fill the attendance fields from the
  calendar.

**Attendance calendar**
- Monthly calendar: working days with no entry count as worked.
- Holidays (full or partial days), hourly leave, sick days, smart working, overtime, work on public holidays, other
  absences.
- **Special leave** (bereavement, blood donation, Law 104, polling station duty, marriage, study…): marked in the
  calendar without reducing holidays or ROL, with used vs allowed per year.

**Holidays and leave balance**
- For each month the payslip values win; months without a payslip use the calendar and the contract's monthly accrual.
- Yearly history (carried over, accrued, taken, year-end balance), carried over automatically from one year to the next
  within the same company, even across contracts, and editable per year.

**Starting situation**
- Already working at the same company for years? Enter your accumulated TFR and remaining holidays and leave at a given
  date, taken from your latest payslip.
- The app turns them into a starting TFR balance and the year's carry-over, then keeps counting on its own.

**TFR and pension fund**
- TFR from payslips plus movements (starting balance, revaluation, advance, settlement).
- Views by year, by chosen month and in total, per company or across companies. TFR kept by the employer is shown
  separately from TFR paid into the pension fund.
- Pension fund: start date, your and your employer's contributions (% and/or fixed €), real amounts from payslips and
  voluntary payments.
- Yearly summary of the tax-deductible limit (€5,164.57 up to 2025, €5,300 from 2026; TFR does not count) and how much
  you can still pay in.

**Summary**
- Gross, net, deductions and TFR from the start of the year up to a chosen month, since joining the current company,
  and over your whole career.
- Comparison with the pro-rata RAL, monthly trend, totals per company.

**Public holidays**
- Downloaded once a year from [Nager.Date](https://date.nager.at) (no personal data is sent).
- Offline fallback with a locally calculated calendar (Easter included, 4 October from 2026).
- The patron saint's day is set per contract.

---

## Privacy and backups

- No account, no server, no tracking. The only network request is the yearly list of public holidays.
- **Impostazioni → Esporta backup** exports the whole database as a `.db` (SQLite) file through the system share sheet
  (Google Drive, Files, email…).
- **Ripristina** validates the file and replaces all data in a single transaction. Backups from older versions are
  upgraded to the current schema; a backup from a newer version is refused without touching your data.

---

## Development

**Stack:** Expo SDK 58, React Native, TypeScript, Expo Router, expo-sqlite, expo-file-system, expo-sharing,
expo-document-picker.

```
src/
  app/              screens (Expo Router): (tabs)/ home, payslips, attendance, summary, settings
                    cedolino/, azienda/, contratto/, tfr/, ccnl/, situazione/
  db/schema.ts      schema and migrations (PRAGMA user_version)
  db/repo.ts        queries
  data/ccnl.ts      built-in CCNL templates
  lib/              calculations (attendance, leave, TFR, pension fund, CCNL pre-fill, holidays…), backup, formatting
  components/       UI components
docker/             Android build image
scripts/            build-apk.ps1, test-db.mjs
tests/              calculation tests and database compatibility tests
```

**Run in development** (with [Expo Go](https://expo.dev/go) on your Android phone)

```bash
npm install
npx expo start        # scan the QR code with Expo Go
```

**Checks**

```bash
npx tsc --noEmit
npx expo lint
npm test              # calculations + database compatibility
```

**Branches:** work happens on `develop`; `main` is the version installed on the phone.

**Database migrations**
- Bump `DATABASE_VERSION` in `src/db/schema.ts` and add an `if (v < N) { ... }` block.
- Migrations only **add** things (nullable or defaulted columns, new tables); they never rename or delete.
- New tables must also be added to `TABLES` so that backup and restore include them.

**Database compatibility tests**

The baseline is always the code on `main`, i.e. the app installed on the phone and its backups:

```bash
npm run test:db                    # baseline = main, against the current branch
DB_BASE=<branch|tag> npm run test:db
KEEP=1 npm run test:db             # keep the generated databases and backups for inspection
```

The test builds a realistic database and backup with the `main` code, then checks with the current code:

1. the app upgrade on the phone's database (migration, data intact);
2. importing the `main` backup (including the old WAL-header format);
3. an export and re-import round trip with the current version;
4. that the `main` app refuses a backup from a newer schema without touching its data.

Native Expo modules are replaced by stubs on `node:sqlite` (`tests/db-compat/stubs`), so the app code runs unchanged.
Run this before every merge into `main` that touches `src/db` or `src/lib/backup.ts`.

---

## Support the project

Cedolino is free, with no ads and no data collection. If you find it useful, you can support its development with a
voluntary donation:

[![Donate with PayPal](https://img.shields.io/badge/Donate-PayPal-00457C?logo=paypal&logoColor=white)](https://www.paypal.com/donate/?business=l.cirillo.1.9.9.9%40gmail.com&currency_code=EUR)

You can also donate from the app: **Impostazioni → Sostieni il progetto**.

---

## License

[PolyForm Noncommercial 1.0.0](LICENSE). You may use, study, modify and share this software for **non-commercial**
purposes (personal use, study, hobby, non-profit organisations). **Selling it or using it commercially is not allowed**
without the author's permission.

Required Notice: Copyright (c) 2026 gigici99 (https://github.com/gigici99)
