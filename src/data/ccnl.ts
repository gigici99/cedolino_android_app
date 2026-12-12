import type { CcnlTemplate } from '@/lib/ccnl';

/**
 * Modelli CCNL inclusi nell'app. Dati raccolti da fonti pubbliche (vedi `sources` di ogni modello) e verificati
 * al 2026-12-12. I minimi tabellari cambiano a ogni rinnovo: l'utente può sempre correggerli o duplicare il modello.
 * File generato: per aggiornare, rigenerare dai dati di ricerca invece di modificare a mano.
 */
export const CCNL_DATA_UPDATED = '2026-12-12';

export const BUILTIN_CCNL: CcnlTemplate[] = [
  {
    "id": "alimentare-industria",
    "name": "Alimentare industria",
    "full_name": "CCNL per i lavoratori dipendenti dalle aziende dell'industria alimentare (carni e salumi, dolciaria, lattiero-casearia, vini, bevande, oli, conserve, pastificazione, zucchero, ecc.)",
    "signatories": "Federalimentare e associazioni di settore (Ancit, Anicav, Assica, Assitol, Unione Italiana Food, Assalzoo, Assolatte, Federvini, Assobibe, Mineracqua, Distillatori e altre); Fai-Cisl, Flai-Cgil, Uila-Uil",
    "cnel_code": null,
    "validity": {
      "from": "2023-12-01",
      "to": "2027-11-30"
    },
    "last_renewal": "2024-03-01",
    "monthly_payments": 14,
    "weekly_hours": 40,
    "work_days": 5,
    "vacation_days": 22,
    "vacation_note": "Art. 35: 22 giorni lavorativi (173 ore) con orario su 5 giorni; 26 giorni lavorativi (173 ore) su 6 giorni; viaggiatori/piazzisti 22 giorni. Nessuna maggiorazione per anzianità. Le festività che cadono nelle ferie ne prolungano il periodo.",
    "rol_hours": 76,
    "ex_holiday_hours": 32,
    "permits_note": "Art. 30: monte ore annuo di riduzione (riposi individuali) 76 ore dal 1/10/1994; ulteriori 4 ore dal 1/1/2027 (totale 80 ore). Ex festività: gruppi di 8 ore di riposi individuali retribuiti pari a 32 ore annue, maturati per dodicesimi. Orario normale 40 ore settimanali concentrato su 5 giorni; ai soli fini contrattuali la prestazione dei giornalieri non turnisti è di 39 ore settimanali, realizzata utilizzando i riposi individuali (quindi parte delle 76 ore può essere assorbita da questo regime).",
    "levels": [
      {
        "code": "1S",
        "name": "Livello 1S (parametro 230)",
        "monthly_minimum": 3326.9
      },
      {
        "code": "1",
        "name": "Livello 1 (parametro 200)",
        "monthly_minimum": 2958.43
      },
      {
        "code": "2",
        "name": "Livello 2 (parametro 165)",
        "monthly_minimum": 2528.64
      },
      {
        "code": "3A",
        "name": "Livello 3A (parametro 145)",
        "monthly_minimum": 2283
      },
      {
        "code": "3",
        "name": "Livello 3 (parametro 130)",
        "monthly_minimum": 2098.81
      },
      {
        "code": "4",
        "name": "Livello 4 (parametro 120)",
        "monthly_minimum": 1975.97
      },
      {
        "code": "5",
        "name": "Livello 5 (parametro 110)",
        "monthly_minimum": 1853.19
      },
      {
        "code": "6",
        "name": "Livello 6 (parametro 100)",
        "monthly_minimum": 1730.38
      }
    ],
    "minimums_valid_from": "2026-01-01",
    "minimum_steps": [
      {
        "from": "2027-01-01",
        "levels": {
          "1": 3015.37,
          "2": 2575.61,
          "3": 2135.82,
          "4": 2010.14,
          "5": 1884.5,
          "6": 1758.84,
          "1S": 3392.37,
          "3A": 2324.28
        }
      }
    ],
    "minimums_note": "Valori = TEM mensile lordo = minimo tabellare (paga base) + ex indennità di contingenza (congelata al 1/11/1991) + EDR 10,33 €. Paga base / contingenza dal 1/1/2026: 1S 2770,85/545,72; 1 2409,40/538,70; 2 1987,80/530,51; 3A 1746,84/525,83; 3 1566,16/522,32; 4 1445,65/519,99; 5 1325,21/517,65; 6 1204,74/515,31. Paga base dal 1/1/2027 (ultima tranche): 1S 2836,32; 1 2466,34; 2 2034,77; 3A 1788,12; 3 1603,17; 4 1479,82; 5 1356,52; 6 1233,20. NON inclusi: IAR (Incremento Aggiuntivo della Retribuzione, uguale per tutti, non assorbibile, incide solo su 13ª/14ª/TFR) dal 1/12/2023: 1S 151,11; 1 131,39; 2 108,40; 3A 95,26; 3 85,41; 4 78,84; 5 72,27; 6 65,70; dal 1/9/2027: 169,57; 147,45; 121,65; 106,90; 95,85; 88,47; 81,10; 73,73. Quadri 1S: indennità di funzione 100 € (fonte leggeinchiaro). Indennità per mancata contrattazione di 2° livello (art. 51 bis, 12 mensilità, aziende senza premio per obiettivi): fino al 31/12/2026 1S 50,37 - 1 43,80 - 2 36,14 - 3A 31,76 - 3 28,47 - 4 26,28 - 5 24,09 - 6 21,90; dal 1/1/2027 75,55 - 65,69 - 54,20 - 47,63 - 42,70 - 39,42 - 36,13 - 32,85. Viaggiatori/piazzisti: I cat. = livello 2, II cat. = livello 3. Esclusi aumenti periodici di anzianità. Il settore oleario-margariniero ha importi di contingenza propri.",
    "pension_fund": {
      "name": "Alifond",
      "employee_pct": 1,
      "employer_pct": 1.5,
      "base": "retribuzione assunta a base per la determinazione del TFR",
      "note": "Art. 74: azienda 1,50% dal 1/1/2025, lavoratore 1%; più 100% del TFR per prima occupazione dopo il 28/4/1993, altrimenti quota TFR pari al 2% della retribuzione utile TFR."
    },
    "special_leaves": [
      {
        "key": "matrimonio",
        "label": "Congedo matrimoniale",
        "amount": 15,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "Art. 43: 15 giorni consecutivi di calendario, dopo il periodo di prova; preavviso almeno 6 giorni, documentato.",
        "source": "ccnl"
      },
      {
        "key": "lutto",
        "label": "Permesso per decesso o grave infermità di familiari",
        "amount": 4,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "Art. 40 bis A: 4 giorni complessivi retribuiti (migliorativo rispetto ai 3 di legge) per decesso o documentata grave infermità di coniuge, parente entro il 2° grado, componente della famiglia anagrafica; per evento in caso di decesso, su base annua per grave infermità. Ulteriori 2 giorni/anno per patologie di particolare gravità del figlio (uremia cronica, talassemia, emopatie sistemiche, neoplasie).",
        "source": "ccnl"
      },
      {
        "key": "nascita_figlio",
        "label": "Permesso del padre per nascita del figlio",
        "amount": 2,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "Art. 40 ter: 2 giorni di permessi retribuiti al padre in occasione della nascita, su documentazione (da verificare il rapporto con il congedo di paternità obbligatorio di legge).",
        "source": "ccnl"
      },
      {
        "key": "inserimento_asilo",
        "label": "Inserimento asilo nido / scuola dell'infanzia",
        "amount": 8,
        "unit": "ore",
        "paid": true,
        "per": "evento",
        "note": "Art. 40 ter: madre o in alternativa padre, fino a 8 ore frazionabili per l'inserimento del figlio fino a 4 anni (il testo non precisa se per figlio o per anno).",
        "source": "ccnl"
      },
      {
        "key": "malattia_figlio",
        "label": "Malattia figlio 3-12 anni (giorno retribuito)",
        "amount": 1,
        "unit": "giorni",
        "paid": true,
        "per": "anno",
        "note": "Art. 40 ter B: entro il limite di 10 giorni lavorativi annui per ogni figlio di età 3-12 anni, 1 giorno retribuito e i restanti non retribuiti (frazionabili in gruppi di 4 ore). Fino a 3 anni: astensione per tutta la malattia (non retribuita, come da legge).",
        "source": "ccnl"
      },
      {
        "key": "studio",
        "label": "Diritto allo studio",
        "amount": 150,
        "unit": "ore",
        "paid": true,
        "per": "triennio",
        "note": "Art. 45: max 150 ore pro-capite per triennio (lavoratori a tempo indeterminato), utilizzabili anche in un anno, se il corso dura almeno il doppio delle ore richieste; 250 ore per corsi di recupero scuola dell'obbligo/alfabetizzazione; monte ore = 10 ore x 3 x n. dipendenti; max 2% di assenti contemporanei.",
        "source": "ccnl"
      },
      {
        "key": "esami",
        "label": "Permessi per esami (lavoratori studenti)",
        "amount": null,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "Art. 44: permessi retribuiti per tutti i giorni d'esame e, per gli esami universitari, anche per i 2 giorni lavorativi precedenti ciascun esame; non intaccano il monte ore dell'art. 45.",
        "source": "ccnl"
      },
      {
        "key": "violenza_genere",
        "label": "Congedo vittime di violenza di genere (aggiuntivo)",
        "amount": null,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "Art. 40 ter E: prolungamento fino a ulteriori 3 MESI di permessi retribuiti a carico azienda oltre il congedo di legge (art. 24 D.Lgs. 80/2015).",
        "source": "ccnl"
      }
    ],
    "sources": [
      {
        "url": "https://www.flai.it/wp-content/uploads/2018/11/CCNL-Industria-Alimentare-2023-2027.pdf",
        "title": "Flai-Cgil - testo CCNL Industria Alimentare 2023-2027 (Roma, 1 marzo 2024)",
        "covers": "minimi artt. 51-52, IAR, art. 51 bis, orario e riduzioni art. 30, ferie art. 35, permessi artt. 40 bis/ter, matrimonio art. 43, studio artt. 44-45, 13ª/14ª art. 54, Alifond art. 74, vigenza art. 86"
      },
      {
        "url": "https://leggeinchiaro.it/ccnl-alimentari-industria-tabelle-retributive-2026/",
        "title": "Legge in Chiaro - CCNL alimentari industria tabelle 2026",
        "covers": "TEM 2026/2027 (coerente col testo), indennità quadri 100 €"
      }
    ],
    "confidence": "alta",
    "notes": "Dati letti sul testo contrattuale pubblicato da Flai-Cgil e verificati al centesimo con la tabella di leggeinchiaro. Il contratto scade il 30/11/2027: a dicembre 2026 è in vigore la tranche 1/1/2026; ultima tranche 1/1/2027 (con +4 ore di ROL dal 1/1/2027). Codice CNEL non verificato. Non confondere con il CCNL 'industria alimentare' Conflavoro-Confsal (rinnovo 18/11/2026), contratto diverso con minimi simili."
  },
  {
    "id": "assicurazioni-ania",
    "name": "Assicurazioni – ANIA",
    "full_name": "CCNL per la disciplina dei rapporti fra le imprese di assicurazione e il personale dipendente non dirigente",
    "signatories": "ANIA; First-Cisl, Fisac-Cgil, FNA, SNFIA, Uilca",
    "cnel_code": null,
    "validity": {
      "from": null,
      "to": "2028-05-31"
    },
    "last_renewal": "2026-05-13",
    "monthly_payments": 14,
    "weekly_hours": 37,
    "work_days": 5,
    "vacation_days": 20,
    "vacation_note": "Art. 33, orario su 5 giorni: 20 gg lavorativi in ciascuno dei 5 anni solari successivi all'assunzione, poi 25; Quadri e Area B livelli 5 e 6 hanno 25 gg da subito. Su 6 giorni: 24, poi 30. Anno di assunzione: 1/12 per mese intero.",
    "rol_hours": 20,
    "ex_holiday_hours": null,
    "permits_note": "Permessi retribuiti art. 39: 14 ore annue (esclusi Funzionari) nel testo previgente; secondo BusinessOnline il rinnovo 13/5/2026 aggiunge 6 ore (totale 20, valore inserito; non verificato sul testo dell'accordo). Ex festività (Allegato 7, L. 54/1977): 1 giornata di permesso retribuito per ciascuna ex festività cadente in giorno lavorativo (S. Giuseppe, SS. Pietro e Paolo, Ascensione, Corpus Domini, 4 novembre); ore non indicate perché l'orario giornaliero non è uniforme (lun-gio 8h, ven residuo). Festivi contrattuali (art. 30): Venerdì santo, 16 agosto; 14 agosto permesso retribuito. Orario art. 95: 37 ore su 5 giorni per impiegati e funzionari (commessi 37h30, altri profili più lunghi). Banca ore: prime 50 ore annue eccedenti confluiscono in permessi (art. 109).",
    "levels": [
      {
        "code": "7",
        "name": "7° livello (Funzionari) – 1a classe",
        "monthly_minimum": 2906.31
      },
      {
        "code": "6",
        "name": "6° livello – 1a classe",
        "monthly_minimum": 2455.37
      },
      {
        "code": "5",
        "name": "5° livello – 1a classe",
        "monthly_minimum": 2300.9
      },
      {
        "code": "4",
        "name": "4° livello – 1a classe",
        "monthly_minimum": 2170.82
      },
      {
        "code": "3",
        "name": "3° livello – 1a classe",
        "monthly_minimum": 1989.74
      },
      {
        "code": "2",
        "name": "2° livello – 1a classe",
        "monthly_minimum": 1817.76
      },
      {
        "code": "1",
        "name": "1° livello – 1a classe",
        "monthly_minimum": 1724.19
      }
    ],
    "minimums_valid_from": "2026-01-01",
    "minimum_steps": [
      {
        "from": "2027-01-01",
        "levels": {
          "1": 1792.07,
          "2": 1889.32,
          "3": 2068.08,
          "4": 2256.28,
          "5": 2391.48,
          "6": 2552.04,
          "7": 3020.73
        }
      },
      {
        "from": "2028-01-01",
        "levels": {
          "1": 1846.38,
          "2": 1946.58,
          "3": 2130.75,
          "4": 2324.66,
          "5": 2463.96,
          "6": 2629.37,
          "7": 3112.27
        }
      }
    ],
    "minimums_note": "Stipendio tabellare mensile lordo, 14 mensilità, personale amministrativo assunto dal 18/12/1999, 1a classe di anzianità (Allegato 2/B dell'ipotesi 13/5/2026). Le tabelle ANIA sono omnicomprensive (includono ex contingenza/ex EDR). Esistono classi di anzianità successive (es. ultima classe 4° livello 2026: 2.913,45 €) e tabella separata (Allegato 2/A) per il personale in servizio al 18/12/1999 (es. 4° livello 7a classe 2.539,93 € dal 2026). Aumento a regime +280 € al 4° livello 7a classe: +100 dal 1/1/2026 (pagato a luglio 2026 con arretrati), +100 dal 1/1/2027, +80 dal 1/1/2028. Una tantum 2025: 1.000 € (550 in busta + 450 welfare). Personale produttori (addetti alla produzione) e call center hanno tabelle diverse, non riportate.",
    "pension_fund": null,
    "special_leaves": [
      {
        "key": "matrimonio",
        "label": "Congedo matrimoniale",
        "amount": 15,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "giorni di calendario, anche per unioni civili",
        "source": "ccnl"
      },
      {
        "key": "lutto",
        "label": "Lutto o grave infermità",
        "amount": 3,
        "unit": "giorni",
        "paid": true,
        "per": "anno",
        "note": "art. 39; corrisponde sostanzialmente alla L. 53/2000",
        "source": "ccnl"
      },
      {
        "key": "14_agosto",
        "label": "Permesso 14 agosto",
        "amount": 1,
        "unit": "giorni",
        "paid": true,
        "per": "anno",
        "note": "art. 30, permesso retribuito",
        "source": "ccnl"
      }
    ],
    "sources": [
      {
        "url": "https://leggeinchiaro.it/ccnl-assicurazioni-tabelle-retributive-2026/",
        "title": "Leggeinchiaro – CCNL Assicurazioni tabelle retributive 2026 (da Allegato 2/B ipotesi 13/5/2026)",
        "covers": "minimi 1a classe 2026-2028, 14 mensilità"
      },
      {
        "url": "https://www.businessonline.it/news/nuove-tabelle-retributive-assicurativi-2026-aggiornate-dopo-rinnovo-contratto-nazionale-ccnl-ania_n84692.html",
        "title": "BusinessOnline – Nuove tabelle assicurativi 2026",
        "covers": "tranche +100/+100/+80, una tantum, +6 ore permessi art. 39"
      },
      {
        "url": "https://www.teleborsa.it/AMP/News/2026/05/13/assicurazioni-firmato-accordo-per-rinnovo-del-contratto-nazionale-aumento-di-280-euro-35.html",
        "title": "Teleborsa – Assicurazioni, firmato accordo per rinnovo (13/5/2026)",
        "covers": "firma, aumento 280 € (snippet)"
      },
      {
        "url": "https://www.quotidianopiu.it/dettaglio/15479694/ccnl-assicurazioni-2026-2028-tutte-le-novita-economiche-e-normative",
        "title": "Quotidianopiù – CCNL Assicurazioni 2026-2028",
        "covers": "firma 13/5/2026, vigenza fino al 31/5/2028, precedente scaduto 31/12/2024"
      },
      {
        "url": "https://leggeinchiaro.it/ccnl-assicurazioni-ferie-permessi-festivita/",
        "title": "Leggeinchiaro – CCNL Assicurazioni ferie, permessi, festività",
        "covers": "ferie art. 33, art. 39, ex festività, matrimonio"
      },
      {
        "url": "https://leggeinchiaro.it/ccnl-assicurazioni-orario-lavoro-flessibilita-banca-ore/",
        "title": "Leggeinchiaro – CCNL Assicurazioni orario e banca ore",
        "covers": "orario 37 ore art. 95, banca ore"
      }
    ],
    "confidence": "media",
    "notes": "Tabelle da una sola fonte secondaria che cita l'Allegato 2/B: incrementi coerenti in proporzione (+3,94% e +3,03% su tutti i livelli), ma non verificate sul PDF ufficiale. Decorrenza del contratto incerta: Quotidianopiù indica 'dal 13/5/2026', WageIndicator (snippet) 1/1/2025; gli aumenti decorrono dal 1/1/2026 e la una tantum copre il 2025. Ipotesi approvata dalle assemblee (comunicato 25/6/2026). ROL a 20 ore dipende dall'incremento +6 ore riferito da una sola fonte. Codice CNEL non verificato. Riduzione orario citata da alcune fonti non quantificata."
  },
  {
    "id": "chimico-farmaceutico",
    "name": "Chimico-farmaceutico industria",
    "full_name": "CCNL per gli addetti all'industria chimica, chimico-farmaceutica, delle fibre chimiche e dei settori abrasivi, lubrificanti e GPL",
    "signatories": "Federchimica, Farmindustria; Filctem-Cgil, Femca-Cisl, Uiltec-Uil",
    "cnel_code": "B011",
    "validity": {
      "from": "2025-07-01",
      "to": "2028-06-30"
    },
    "last_renewal": "2025-04-15",
    "monthly_payments": 13,
    "weekly_hours": 37.75,
    "work_days": 5,
    "vacation_days": 20,
    "vacation_note": "Art. 13: 4 settimane fino a 10 anni di anzianità, 5 settimane (25 giorni su 5) oltre 10 anni; Quadri/Impiegati/QS in forza al 31/8/1990, dopo il 18° anno: 5 settimane e 2 giorni. Ferie frazionate: 5 giorni lavorativi = 1 settimana. Lubrificanti/GPL hanno regole proprie. Testo CCNL 19/7/2018, confermato da guida 2026 (leggeinchiaro).",
    "rol_hours": 68,
    "ex_holiday_hours": 40,
    "permits_note": "Art. 12: 5 giornate di riposo per le ex festività (5 x 8 = 40 ore). Riduzioni d'orario annue per giornalieri e turnisti 2x5/2x6: 40 ore (A.I. 22/1/1983) + 20 ore (CCNL 1986) + 8 ore (CCNL 1990) = 68 ore; turnisti 3x5/3x6: 40+24+12 = 76 ore (+2 giornate per chi fa il turno notturno). ATTENZIONE: riposi e riduzioni sono utilizzati per realizzare l'orario contrattuale (art. 8: giornalieri 247,5 giornate annue di 8 ore = media 37 ore e 45 minuti settimanali; turnisti 3x5/3x6 246,5 giornate; 3x7/2x7 232,5 giornate), quindi in genere non sono un monte permessi liberamente fruibile ma sono già assorbiti nell'orario. Abrasivi: 38 ore. Ore tra 37h45 e 40 = lavoro eccedente maggiorato del 5%.",
    "levels": [
      {
        "code": "A1",
        "name": "Categoria A, posizione A1",
        "monthly_minimum": 3338.48
      },
      {
        "code": "A2",
        "name": "Categoria A, posizione A2",
        "monthly_minimum": 3071.59
      },
      {
        "code": "A3",
        "name": "Categoria A, posizione A3",
        "monthly_minimum": 3003.22
      },
      {
        "code": "B1",
        "name": "Categoria B, posizione B1",
        "monthly_minimum": 2854.98
      },
      {
        "code": "B2",
        "name": "Categoria B, posizione B2",
        "monthly_minimum": 2749.61
      },
      {
        "code": "C1",
        "name": "Categoria C, posizione C1",
        "monthly_minimum": 2597.65
      },
      {
        "code": "C2",
        "name": "Categoria C, posizione C2",
        "monthly_minimum": 2498.86
      },
      {
        "code": "D1",
        "name": "Categoria D, posizione D1",
        "monthly_minimum": 2420.26
      },
      {
        "code": "D2",
        "name": "Categoria D, posizione D2",
        "monthly_minimum": 2311.77
      },
      {
        "code": "D3",
        "name": "Categoria D, posizione D3",
        "monthly_minimum": 2250.76
      },
      {
        "code": "E1",
        "name": "Categoria E, posizione E1",
        "monthly_minimum": 2139.28
      },
      {
        "code": "E2",
        "name": "Categoria E, posizione E2",
        "monthly_minimum": 2026.14
      },
      {
        "code": "E3",
        "name": "Categoria E, posizione E3",
        "monthly_minimum": 1954.29
      },
      {
        "code": "E4",
        "name": "Categoria E, posizione E4",
        "monthly_minimum": 1905.04
      },
      {
        "code": "F",
        "name": "Categoria F",
        "monthly_minimum": 1821.46
      }
    ],
    "minimums_valid_from": "2026-07-01",
    "minimum_steps": [
      {
        "from": "2027-07-01",
        "levels": {
          "A1": 3428.48,
          "A2": 3149.59,
          "A3": 3079.22,
          "B1": 2926.98,
          "B2": 2818.61,
          "C1": 2662.65,
          "C2": 2559.86,
          "D1": 2480.26,
          "D2": 2368.77,
          "D3": 2303.76,
          "E1": 2190.28,
          "E2": 2071.14,
          "E3": 1997.29,
          "E4": 1947.04,
          "F": 1861.46
        }
      },
      {
        "from": "2028-06-01",
        "levels": {
          "A1": 3453.48,
          "A2": 3172.59,
          "A3": 3102.22,
          "B1": 2948.98,
          "B2": 2838.61,
          "C1": 2680.65,
          "C2": 2576.86,
          "D1": 2496.26,
          "D2": 2384.77,
          "D3": 2318.76,
          "E1": 2204.28,
          "E2": 2085.14,
          "E3": 2010.29,
          "E4": 1959.04,
          "F": 1873.46
        }
      }
    ],
    "minimums_note": "Valori = TEM (Trattamento Economico Minimo) mensile lordo = minimo contrattuale + IPO (indennità di posizione organizzativa, fissa per posizione). Scomposizione dal 1/7/2026 (minimo + IPO): A1 2711,52+626,96; A2 2711,52+360,07; A3 2711,52+291,70; B1 2504,22+350,76; B2 2504,22+245,39; C1 2217,25+380,40; C2 2217,25+281,61; D1 2053,03+367,23; D2 2053,03+258,74; D3 2053,03+197,73; E1 1856,87+282,41; E2 1856,87+169,27; E3 1856,87+97,42; E4 1856,87+48,17; F 1821,46+0. Aumenti D1 (min+IPO): 101 € 1/7/2025, 20 € 1/12/2025, 60 € 1/7/2026, 60 € 1/7/2027, 16 € 1/6/2028 (tot. 257 €). Esclusi scatti/ERI, superminimi, EDR. EDR separato dal 1/7/2027 (mensile): A1 39, A2 34, A3 33, B1 32, B2 30, C1 28, C2 27, D1 26, D2 25, D3 24, E1 22, E2 20, E3 19, E4 19, F 18 €. Indennità turno notturno 15,50 € dal 1/7/2027. Tabelle valide per i settori chimico e chimico-farmaceutico (fibre, abrasivi, lubrificanti/GPL hanno tabelle proprie).",
    "pension_fund": {
      "name": "Fonchim",
      "employee_pct": 1.2,
      "employer_pct": 2.1,
      "base": "retribuzione utile per il calcolo del TFR",
      "note": "Nota informativa Fonchim (scheda in vigore dal 25/3/2026), settori chimico/farmaceutico: lavoratore minimo 1,20%, azienda 2,10%, più 0,25% a carico azienda per copertura premorienza e invalidità. Dal 1/1/2027 aliquota a carico impresa 2,3% della retribuzione utile per il calcolo del TFR (rinnovo 15/4/2025, art. 61, e verbale di interpretazione autentica). La base 'retribuzione utile TFR' è esplicitata dalle fonti per l'aliquota azienda 2027; per l'aliquota lavoratore la scheda letta non indica la base (da verificare)."
    },
    "special_leaves": [
      {
        "key": "matrimonio",
        "label": "Congedo matrimoniale",
        "amount": 15,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "Art. 30: 15 giorni consecutivi computati escludendo domeniche e altri festivi, lavoratori non in prova, con decorrenza della retribuzione (per gli operai l'azienda deduce quanto pagato dall'INPS).",
        "source": "ccnl"
      },
      {
        "key": "studio",
        "label": "Diritto allo studio (scuola dell'obbligo, istituti tecnici/professionali, altri corsi)",
        "amount": 150,
        "unit": "ore",
        "paid": true,
        "per": "triennio",
        "note": "Diritto allo studio lett. b): max 150 ore triennali pro-capite retribuite nel monte ore dell'unità produttiva (150 x 1/10 dei dipendenti), concentrabili in un anno; max 3% di assenti contemporanei per turno (testo 2018).",
        "source": "ccnl"
      },
      {
        "key": "esami_universitari",
        "label": "Permessi per esami (lavoratori studenti universitari)",
        "amount": 1,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "1 giorno retribuito per ogni esame universitario; 4 giorni per esame di diploma universitario/laurea (rinnovo 2025: anche master/dottorato; studenti ITS Academy 1 giorno per verifica fino a 6/anno); scuole superiori: giorni degli esami; permessi non retribuiti fino a 20 gg/anno (università).",
        "source": "ccnl"
      },
      {
        "key": "donazione_midollo",
        "label": "Donazione midollo osseo",
        "amount": 3,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "Art. 27 C: per 3 giorni dalla donazione integrazione del trattamento di legge fino al 100% della normale retribuzione globale di fatto.",
        "source": "ccnl"
      },
      {
        "key": "familiari_disabili",
        "label": "Permessi parzialmente retribuiti (familiari disabili o tossicodipendenti, lavoratori extraeuropei per gravi motivi familiari)",
        "amount": 3,
        "unit": "giorni",
        "paid": true,
        "per": "anno",
        "note": "Art. 27 B: se il lavoratore non ha ferie/riposi disponibili, retribuiti al 30% fino a un massimo complessivo di 3 giorni di retribuzione l'anno.",
        "source": "ccnl"
      },
      {
        "key": "malattia_figlio",
        "label": "Permessi non retribuiti per malattia figli 3-8 anni",
        "amount": 6,
        "unit": "giorni",
        "paid": false,
        "per": "anno",
        "note": "Art. 27 A (testo 2018): fino a 6 giorni non retribuiti, comprensivi di quelli di legge. La sintesi dell'ipotesi 2025 (WageIndicator) indica 'fino a un massimo di 6-12 giorni': valore aggiornato non verificato.",
        "source": "ccnl"
      }
    ],
    "sources": [
      {
        "url": "https://leggeinchiaro.it/ccnl-chimici-industria-tabelle-retributive-2026/",
        "title": "Legge in Chiaro - CCNL chimici industria tabelle 2026",
        "covers": "TEM per posizione 2026/2027/2028, EDR, vigenza, CNEL B011"
      },
      {
        "url": "https://wageindicator.org/it-it/ai/lavoro-in-italia/contratti-collettivi-nazionali/ccnl-industria-chimica-ipotesi-di-rinnovo-2025/",
        "title": "WageIndicator - testo ipotesi di rinnovo CCNL chimica 2025",
        "covers": "tabelle minimo+IPO, tranche D1, EDR, Fonchim 2,3% dal 2027, diritto allo studio, permessi"
      },
      {
        "url": "https://edotto.com/articolo/chimica-industria-rinnovo-ccnl",
        "title": "Edotto - Chimica industria. Rinnovo Ccnl",
        "covers": "vigenza, tranche D1, EDR, Fonchim 2027"
      },
      {
        "url": "https://www.assolombarda.it/servizi/assistenza-sindacale/informazioni/ccnl-chimico-farmaceutico-15-04-2025-incrementi-del-trattamento-economico-minimo-da-luglio-2026",
        "title": "Assolombarda - incrementi TEM da luglio 2026",
        "covers": "decorrenza 1/7/2026, vigenza 2025-2028, Fonchim 2,3% dal 2027"
      },
      {
        "url": "https://www.uiltecfvg.it/wp-content/uploads/2019/10/CCNL-CHIMICA-E-AFFINI-INDUSTRIA-2019-2022.pdf",
        "title": "Testo CCNL chimica 19/7/2018 (Uiltec FVG)",
        "covers": "orario art. 8, riduzioni art. 12, ferie art. 13, 13ª art. 17, permessi art. 27, matrimonio art. 30, diritto allo studio, Fonchim art. 61"
      },
      {
        "url": "https://www.fonchim.it/cms/resource/open/44/nota-informativa-310726.pdf",
        "title": "Fonchim - Nota informativa, scheda 'I destinatari e i contributi'",
        "covers": "aliquote 1,20% / 2,10% / 0,25%"
      },
      {
        "url": "https://leggeinchiaro.it/ccnl-chimici-industria-ferie-permessi-festivita/",
        "title": "Legge in Chiaro - ferie e permessi chimici",
        "covers": "ferie 20/25 giorni (conferma 2026)"
      }
    ],
    "confidence": "media",
    "notes": "Minimi: confidenza alta (tabelle WageIndicator dell'ipotesi coerenti al centesimo con leggeinchiaro; D1 confermato da Edotto). Parte normativa (orario, riduzioni, ferie, permessi) letta sul testo CCNL 19/7/2018: i rinnovi 2022 e 2025 possono aver modificato alcuni istituti (il 2025 interviene su diritto allo studio, malattia figli, donazione midollo, violenza di genere, fecondazione assistita, comporto), non verificati in dettaglio. Codice CNEL B011 da fonte divulgativa. 13 mensilità: la 14ª spetta solo nei settori lubrificanti/GPL. Visite mediche: una guida divulgativa cita 20 ore annue, NON trovate nel testo letto: omesse. weekly_hours 37.75 = 37 ore e 45 minuti medi."
  },
  {
    "id": "commercio-terziario",
    "name": "Commercio / Terziario Confcommercio",
    "full_name": "CCNL per i dipendenti da aziende del Terziario della Distribuzione e dei Servizi (Confcommercio)",
    "signatories": "Confcommercio; Filcams-Cgil, Fisascat-Cisl, Uiltucs-Uil",
    "cnel_code": "H011",
    "validity": {
      "from": "2023-04-01",
      "to": "2027-03-31"
    },
    "last_renewal": "2024-03-22",
    "monthly_payments": 14,
    "weekly_hours": 40,
    "work_days": 6,
    "vacation_days": 26,
    "vacation_note": "26 giorni lavorativi annui calcolati su settimana di 6 giorni (lun-sab), non frazionabili in più di due periodi. Su settimana corta equivalgono a circa 22 giorni (conversione indicativa, non esatta). L'orario di 40 ore può essere distribuito su 5 o 6 giorni.",
    "rol_hours": 56,
    "ex_holiday_hours": 32,
    "permits_note": "ROL: 56 ore annue nelle aziende fino a 15 dipendenti, 72 ore nelle aziende oltre 15 dipendenti (totale con ex festività: 88 / 104 ore). Per gli assunti dal 1/3/2011 (prima assunzione): nei primi 2 anni solo le 32 ore di ex festività; dopo 2 anni 50% dei ROL (28 o 36 ore); dopo 4 anni 100%. ROL ed ex festività vanno goduti entro il 30 giugno dell'anno successivo, altrimenti pagati.",
    "levels": [
      {
        "code": "Q",
        "name": "Quadro",
        "monthly_minimum": 2784.22
      },
      {
        "code": "I",
        "name": "I livello",
        "monthly_minimum": 2558.8
      },
      {
        "code": "II",
        "name": "II livello",
        "monthly_minimum": 2280.93
      },
      {
        "code": "III",
        "name": "III livello",
        "monthly_minimum": 2022.31
      },
      {
        "code": "IV",
        "name": "IV livello",
        "monthly_minimum": 1816.68
      },
      {
        "code": "V",
        "name": "V livello",
        "monthly_minimum": 1689.63
      },
      {
        "code": "VI",
        "name": "VI livello",
        "monthly_minimum": 1568.09
      },
      {
        "code": "VII",
        "name": "VII livello",
        "monthly_minimum": 1415.04
      }
    ],
    "minimums_valid_from": "2026-11-01",
    "minimum_steps": [
      {
        "from": "2027-02-01",
        "levels": {
          "Q": 2853.66,
          "I": 2621.36,
          "II": 2335.06,
          "III": 2068.57,
          "IV": 1856.68,
          "V": 1725.79,
          "VI": 1600.55,
          "VII": 1442.82
        }
      }
    ],
    "minimums_note": "Nell’app i minimi includono già contingenza. Nota della fonte: Importi = PAGA BASE mensile lorda (senza contingenza). In busta si aggiunge l'indennità di contingenza, separata, per livello (dal 1/11/2026): Q 540,37; I 537,52; II 532,54; III 527,90; IV 524,22; V 521,94; VI 519,76; VII 517,51. Più terzo elemento 2,07 (ilccnl lo indica per i livelli Q-III), indennità di funzione Quadri 260,76 e elemento aggiuntivo 5,16 per il VII livello. Totale (paga base + contingenza) dal 1/11/2026: Q 2.784,22; I 2.558,80; II 2.280,93; III 2.022,31; IV 1.816,68; V 1.689,63; VI 1.568,09; VII 1.415,04. Le cifre al 1/2/2027 sono CALCOLATE sommando alla paga base di novembre 2026 gli aumenti dell'ultima tranche riportati da Money.it (Q +69,44; I +62,56; II +54,13; III +46,26; IV +40,00; V +36,16; VI +32,46; VII +27,78): non trovata una tabella ufficiale febbraio 2027. Non inclusi operatori di vendita (categorie speciali).",
    "pension_fund": {
      "name": "Fon.Te.",
      "employee_pct": 0.55,
      "employer_pct": 1.55,
      "base": "retribuzione utile ai fini del calcolo del TFR",
      "note": "Tabella contribuzione Fon.Te (terziario distribuzione e servizi) e Nota informativa depositata COVIP 20/11/2026. Apprendisti: datore 1,05%. Il contributo datore spetta se il lavoratore versa almeno lo 0,55%. TFR: 100% per occupati dopo il 28/4/1993, 50% (minimo) per i già occupati."
    },
    "special_leaves": [
      {
        "key": "matrimonio",
        "label": "Congedo matrimoniale",
        "amount": 15,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "giorni di calendario (fonte divulgativa dipendenti.it)",
        "source": "ccnl"
      },
      {
        "key": "studio",
        "label": "Diritto allo studio",
        "amount": 150,
        "unit": "ore",
        "paid": true,
        "per": "triennio",
        "note": "fino a 150 ore nel triennio per lavoratori studenti (fonte divulgativa dipendenti.it; condizioni e monte ore aziendale non verificati sul testo)",
        "source": "ccnl"
      }
    ],
    "sources": [
      {
        "url": "https://www.mysolution.it/lavoro/informazioni/news/2026/10/21/i-nuovi-minimi-per-gli-addetti-del-settore-ccnl-commercio-confcommercio/",
        "title": "MySolution - I nuovi minimi CCNL Commercio Confcommercio (21/10/2026)",
        "covers": "paga base e contingenza per livello dal 1/11/2026"
      },
      {
        "url": "https://ilccnl.it/ccnl/terziario---confcommercio/commercio---confcommercio/tabelleretributive",
        "title": "ilCCNL - Tabelle retributive Commercio Confcommercio",
        "covers": "conferma paga base/contingenza/terzo elemento Q-III dal 1/11/2026; prossima decorrenza 1/2/2027"
      },
      {
        "url": "https://www.money.it/busta-paga-piu-ricca-dal-1-novembre-per-i-dipendenti-con-ccnl-commercio",
        "title": "Money.it - aumenti 1/11/2026 e 1/2/2027 per livello",
        "covers": "importi tranche novembre 2026 e febbraio 2027"
      },
      {
        "url": "https://www.dipendenti.it/guida/ccnl-commercio",
        "title": "Dipendenti.it - Guida CCNL Commercio",
        "covers": "ferie, ROL, ex festività, 14 mensilità, congedo matrimoniale, 150 ore, calendario tranche"
      },
      {
        "url": "https://pubblicoimpiego.usb.it/fileadmin/archivio/bologna/servizi/SCHEDA_CCNL_COMMERCIO.pdf",
        "title": "USB - Scheda CCNL Commercio",
        "covers": "ROL 56/72 e 32 ex festività per dimensione e anzianità; ferie 26 gg lun-sab"
      },
      {
        "url": "https://www.fondofonte.it/wp-content/uploads/2013/03/tabella-contribuzione.pdf",
        "title": "Fon.Te - Tabella contribuzione",
        "covers": "aliquote Fon.Te terziario"
      },
      {
        "url": "https://fondofonte.it/statuto-e-nota-informativa/parte-i-scheda-iii-i-destinatari-e-i-contributi",
        "title": "Fon.Te - Nota informativa, scheda destinatari e contributi (COVIP 20/11/2026)",
        "covers": "aliquote 0,55/1,55 e base retribuzione utile TFR"
      },
      {
        "url": "https://leggeinchiaro.it/ccnl/commercio-confcommercio/",
        "title": "Leggeinchiaro - CCNL Commercio Confcommercio",
        "covers": "data rinnovo 22/3/2024, scadenza 31/3/2027, piattaforma rinnovo set. 2026"
      }
    ],
    "confidence": "alta",
    "notes": "Rinnovo 22/3/2024 (testo unico datato 3/2/2026 secondo leggeinchiaro). Scadenza 31/3/2027 (Money.it indica 28/2/2027). A dicembre 2026 vale la tabella del 1/11/2026; ultima tranche 1/2/2027 (+40 € al IV livello), totale rinnovo 240 € al IV. Piattaforma per il nuovo rinnovo approvata a settembre 2026, nessun nuovo accordo trovato. Non verificati sul testo: permessi per lutto (oltre la legge), visite mediche, esami. Quadri: indennità di funzione 260,76 non inclusa nel minimo."
  },
  {
    "id": "cooperative-sociali",
    "name": "Cooperative sociali",
    "full_name": "CCNL per le lavoratrici e i lavoratori delle cooperative del settore socio-sanitario, assistenziale-educativo e di inserimento lavorativo – Cooperative sociali",
    "signatories": "Legacoopsociali, Confcooperative Federsolidarietà, AGCI Imprese Sociali; FP-Cgil, Fisascat-Cisl, FP-Cisl, Uiltucs-Uil",
    "cnel_code": "T151",
    "validity": {
      "from": "2023-01-01",
      "to": "2025-12-31"
    },
    "last_renewal": "2024-01-26",
    "monthly_payments": 13,
    "weekly_hours": 38,
    "work_days": 6,
    "vacation_days": 26,
    "vacation_note": "Art. 60: 26 giorni lavorativi annui calcolati su settimana di 6 giorni (equivalenti a circa 22 su 5 giorni, conversione indicata da fonte divulgativa).",
    "rol_hours": null,
    "ex_holiday_hours": null,
    "permits_note": "Festività soppresse: 4 giornate annue di permesso retribuito (BusinessOnline); conversione in ore non verificata (Leggeinchiaro indica 32 ore). ROL: una guida divulgativa indica 88 ore annue, dato non confermato da altre fonti e non inserito. Orario 38 ore settimanali (art. 51, divisore 165).",
    "levels": [
      {
        "code": "A1",
        "name": "A1",
        "monthly_minimum": 1359.85
      },
      {
        "code": "A2",
        "name": "A2",
        "monthly_minimum": 1372.53
      },
      {
        "code": "B1",
        "name": "B1",
        "monthly_minimum": 1436.79
      },
      {
        "code": "C1",
        "name": "C1 (es. OSS)",
        "monthly_minimum": 1545.21
      },
      {
        "code": "C2",
        "name": "C2",
        "monthly_minimum": 1591.06
      },
      {
        "code": "C3",
        "name": "C3 / D1",
        "monthly_minimum": 1637.57
      },
      {
        "code": "D2",
        "name": "D2 (es. educatore con titolo)",
        "monthly_minimum": 1727.83
      },
      {
        "code": "D3",
        "name": "D3 / E1",
        "monthly_minimum": 1839.15
      },
      {
        "code": "E2",
        "name": "E2",
        "monthly_minimum": 1985.42
      },
      {
        "code": "F1",
        "name": "F1",
        "monthly_minimum": 2192.54
      },
      {
        "code": "F2",
        "name": "F2",
        "monthly_minimum": 2504.09
      }
    ],
    "minimums_valid_from": "2025-10-01",
    "minimum_steps": null,
    "minimums_note": "Minimi contrattuali conglobati mensili (art. 75) dopo l'ultima tranche del rinnovo 26/1/2024 (aumento 120 € al C1: 60 feb 2024, 30 ott 2024, 30 ott 2025, riparametrati). C3 e D1 hanno lo stesso importo (param. 120), così come D3 ed E1 (param. 135); D1 e E1 possono essere usati come alias. Esclusi scatti e indennità. Dal 1/1/2026 educatori dei servizi 0-6 e educatori socio-pedagogici reinquadrati in D2. Dal 2025 è prevista una quattordicesima pari a metà retribuzione mensile, pagata a giugno (piena applicazione giugno 2026): per questo monthly_payments=13 non include la mezza mensilità aggiuntiva. Il CCNL è scaduto il 31/12/2025 e a dicembre 2026 risulta in ultrattività (piattaforma marzo 2026, nessun rinnovo firmato trovato).",
    "pension_fund": {
      "name": "Previdenza Cooperativa (ex Cooperlavoro)",
      "employee_pct": 1,
      "employer_pct": 1.5,
      "base": "retribuzione utile al calcolo del TFR",
      "note": "Aliquote dal 21/5/2019 da scheda Pensplan 'Cooperative sociali'; TFR 100% per prima occupazione dopo il 28/4/1993. Dal 1/7/2026 adesione automatica (circolare Legacoop 1/2026, solo snippet)."
    },
    "special_leaves": [
      {
        "key": "matrimonio",
        "label": "Congedo matrimoniale",
        "amount": 15,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "15 giorni di calendario (fonte divulgativa Leggeinchiaro)",
        "source": "ccnl"
      },
      {
        "key": "studio",
        "label": "Diritto allo studio",
        "amount": 150,
        "unit": "ore",
        "paid": true,
        "per": "triennio",
        "note": "150 ore nel triennio (fonte divulgativa Leggeinchiaro; non verificato sul testo)",
        "source": "ccnl"
      }
    ],
    "sources": [
      {
        "url": "https://www.legacoop.coop/wp-content/uploads/2024/03/20240307-circolare-rinnovo-CCNL-sociali_rev.1.1.pdf",
        "title": "Legacoop – Circolare accordo di rinnovo CCNL cooperative sociali (CNEL T151)",
        "covers": "vigenza 2023-2025, tabelle minimi feb 2024/ott 2024/ott 2025, quattordicesima, educatori D2"
      },
      {
        "url": "https://ilccnl.it/contratto/ccnl/cooperative-sociali",
        "title": "ilCCNL – CCNL Cooperative sociali",
        "covers": "orario 38 ore art. 51, ferie 26 gg art. 60, tredicesima art. 79"
      },
      {
        "url": "https://pensplan.com/wp-content/uploads/2024/06/Cooperative-sociali-2.pdf",
        "title": "Pensplan – Cooperative sociali: storico contributivo",
        "covers": "Previdenza Cooperativa 1,5%/1%"
      },
      {
        "url": "https://www.businessonline.it/articoli/contratto-cooperative-sociali-livelli-mansioni-retribuzioni-ferie-permessi-malattie-dimissioni.html",
        "title": "BusinessOnline – Contratto cooperative sociali",
        "covers": "4 giornate festività soppresse"
      },
      {
        "url": "https://leggeinchiaro.it/ccnl-cooperative-sociali-ferie-permessi-rol/",
        "title": "Leggeinchiaro – Cooperative sociali ferie, permessi, ROL",
        "covers": "matrimonio, 150 ore (dati divulgativi)"
      }
    ],
    "confidence": "media",
    "notes": "Minimi verificati sulla circolare Legacoop (alta affidabilità). Stato rinnovo: nessuna firma trovata a dicembre 2026. ROL ed ex festività in ore non verificati; permessi speciali solo da fonte divulgativa. work_days=6 perché le ferie sono computate su settimana di 6 giorni; l'articolazione effettiva può essere su 5 giorni."
  },
  {
    "id": "credito-abi",
    "name": "Credito – ABI",
    "full_name": "CCNL per i quadri direttivi e per il personale delle aree professionali (dalla 1a alla 3a) dipendenti dalle imprese creditizie, finanziarie e strumentali",
    "signatories": "ABI; Fabi, First-Cisl, Fisac-Cgil, Uilca, Unisin",
    "cnel_code": null,
    "validity": {
      "from": "2023-01-01",
      "to": "2026-03-31"
    },
    "last_renewal": "2023-11-23",
    "monthly_payments": 13,
    "weekly_hours": 37,
    "work_days": 5,
    "vacation_days": 20,
    "vacation_note": "Art. 60 (numerazione testo coordinato 2019: art. 58): aree professionali 20 gg lavorativi fino al 5° anno (22 per 3a area 4° livello), 22 gg dal 5° al 10° anno, 25 gg dal 10° anno in poi; quadri direttivi 26 gg lavorativi. Computo sui soli giorni lun-ven anche se l'orario è su 4 o 6 giorni. Anno di assunzione: 20 gg riproporzionati.",
    "rol_hours": null,
    "ex_holiday_hours": null,
    "permits_note": "Orario 37 ore settimanali dal 1/7/2024 (prima 37h30). Ex festività (art. 61): un giorno di permesso retribuito per ogni ex festività che cade in giorno lavorativo; per il 2026 First Cisl indica 5 giornate (19/3, 14/5, 4/6, 29/6 solo piazza di Roma, 4/11). I quadri direttivi cedono 1 giornata al FOC (Fondo per l'occupazione), le aree professionali 7h30 di banca ore (meccanismo prorogato fino al 31/3/2026). Numero in ore non indicato perché varia per anno di calendario e durata giornaliera. Non esiste un monte ROL classico: art. 108 prevede 1 giornata annua di riduzione d'orario frazionabile (minimo 1 ora). Formazione retribuita: 37 ore annue (non è un permesso). Banca delle ore prevista (art. 35).",
    "levels": [
      {
        "code": "QD4",
        "name": "Quadro direttivo 4° livello",
        "monthly_minimum": 5160.06
      },
      {
        "code": "QD3",
        "name": "Quadro direttivo 3° livello",
        "monthly_minimum": 4396.88
      },
      {
        "code": "QD2",
        "name": "Quadro direttivo 2° livello",
        "monthly_minimum": 3965.48
      },
      {
        "code": "QD1",
        "name": "Quadro direttivo 1° livello",
        "monthly_minimum": 3743.21
      },
      {
        "code": "3A4L",
        "name": "3a area professionale 4° livello",
        "monthly_minimum": 3341.9
      },
      {
        "code": "3A3L",
        "name": "3a area professionale 3° livello",
        "monthly_minimum": 3059.49
      },
      {
        "code": "3A2L",
        "name": "3a area professionale 2° livello",
        "monthly_minimum": 2890.41
      },
      {
        "code": "3A1L",
        "name": "3a area professionale 1° livello",
        "monthly_minimum": 2742.34
      },
      {
        "code": "AU",
        "name": "Area unificata (ex 1a e 2a area)",
        "monthly_minimum": 2479.45
      }
    ],
    "minimums_valid_from": "2026-03-01",
    "minimum_steps": null,
    "minimums_note": "Voce 'stipendio' mensile lorda per 13 mensilità, dopo la quarta e ultima tranche (1/3/2026) del rinnovo 23/11/2023 (+435 € a regime per 3A4L: 250 da 1/7/2023, 100 da 1/9/2024, 50 da 1/6/2025, 35 da 1/3/2026). Esclusi scatti di anzianità (triennali, primo dopo 4 anni; 29,07–95,31 € secondo livello), importo ex ristrutturazione tabellare e altri elementi individuali. Il CCNL è scaduto il 31/3/2026: verbale ABI-sindacati del 31/3/2026 ha sospeso i termini; trattativa aperta il 16/7/2026; a dicembre 2026 nessun rinnovo firmato (ABI orientata a rinviare al 2027). Restano quindi in vigore i minimi di marzo 2026.",
    "pension_fund": null,
    "special_leaves": [
      {
        "key": "matrimonio",
        "label": "Congedo matrimoniale",
        "amount": 15,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "15 giorni consecutivi di calendario, non computati nelle ferie (art. 64)",
        "source": "ccnl"
      }
    ],
    "sources": [
      {
        "url": "https://www.firstcisl.it/wp-content/uploads/2023/11/2023-11-23_Rinnovo-Ccnl_infografica_FirstCisl.pdf",
        "title": "First Cisl – Rinnovo CCNL ABI 23/11/2023, infografica con tabella stipendi per tranche",
        "covers": "minimi per livello dic 2023–mar 2026, tranche, scadenza 31/3/2026, riduzione orario 30 min dal 1/7/2024"
      },
      {
        "url": "https://www.fiscoetasse.com/rassegna-stampa/27846-ccnl-credito-2023-firmato-testo-e-tabella-aumenti.html",
        "title": "Fiscoetasse – CCNL Credito 2023 firmato: testo e tabella aumenti",
        "covers": "aumenti per livello e decorrenze, durata 1/1/2023–31/3/2026, orario 37 ore"
      },
      {
        "url": "https://leggeinchiaro.it/ccnl-credito-bancari-abi-tabelle-retributive-2026/",
        "title": "Leggeinchiaro – CCNL ABI tabelle retributive 2026",
        "covers": "conferma minimi dal 1/3/2026, scatti, stato rinnovo"
      },
      {
        "url": "https://www.firstcisl.it/milanometropoli/wp-content/uploads/sites/19/2024/03/Pillole-di-CCNL-Ferie.pdf",
        "title": "First Cisl Milano – Pillole di CCNL: Ferie 2024",
        "covers": "ferie per anzianità aree/quadri"
      },
      {
        "url": "https://www.firstcisl.it/wp-content/uploads/2026/01/Ex_festivita_2026_Abi.pdf",
        "title": "First Cisl – Permessi ex festività 2026 comparto ABI",
        "covers": "ex festività 2026, FOC, banca ore"
      },
      {
        "url": "https://leggeinchiaro.it/ccnl-credito-bancari-abi-ferie-permessi/",
        "title": "Leggeinchiaro – CCNL ABI ferie e permessi",
        "covers": "ferie art. 60, riduzione orario art. 108, matrimonio art. 64"
      },
      {
        "url": "https://www.businessonline.it/news/contratto-bancari-labi-rinvia-al-2027-le-richieste-dei-sindacati-su-aumenti-orario-ridotto-e-arretrati-e-distanze-con-banche_n89056.html",
        "title": "BusinessOnline – ABI rinvia al 2027 il rinnovo",
        "covers": "stato trattativa novembre 2026 (solo titolo/snippet letto)"
      }
    ],
    "confidence": "alta",
    "notes": "Minimi verificati su infografica First Cisl e coerenti con Fiscoetasse/Leggeinchiaro. Codice CNEL non verificato. Ex festività e riduzione orario non convertiti in ore. Permessi speciali oltre al matrimonio (lutto, studio, ecc.) non verificati sul testo coordinato. Dirigenti esclusi."
  },
  {
    "id": "edilizia-industria",
    "name": "Edilizia industria",
    "full_name": "CCNL per i lavoratori dipendenti delle imprese edili ed affini e delle cooperative (Edilizia industria, testo coordinato CCNL 19/04/2010 e successivi rinnovi)",
    "signatories": "ANCE e associazioni cooperative (AGCI Produzione e Lavoro, ANCPL, Confcooperative Federlavoro e Servizi, Legacoop Produzione e Servizi); Feneal-UIL, Filca-CISL, Fillea-CGIL",
    "cnel_code": null,
    "validity": {
      "from": "2025-02-01",
      "to": "2028-06-30"
    },
    "last_renewal": "2025-02-21",
    "monthly_payments": 14,
    "weekly_hours": 40,
    "work_days": 5,
    "vacation_days": 20,
    "vacation_note": "4 settimane di calendario di ferie annue retribuite (operai: 160 ore di orario normale; impiegati: 4 settimane, dove 5 giorni lavorativi su settimana corta = 1 settimana) -> 20 giorni lavorativi su 5. OPERAI: le ferie NON sono pagate dall'impresa al momento del godimento ma tramite Cassa Edile: l'impresa accantona ogni mese una percentuale complessiva lorda del 18,50% (8,50% ferie + 10% gratifica natalizia) sulla retribuzione delle ore di lavoro normale, versando alla Cassa Edile il 14,20% netto; la Cassa Edile liquida poi gli importi al lavoratore (di norma a luglio/dicembre secondo il regolamento provinciale). IMPIEGATI: ferie retribuite direttamente dal datore di lavoro.",
    "rol_hours": 88,
    "ex_holiday_hours": null,
    "permits_note": "Permessi individuali retribuiti per riduzione d'orario: 88 ore annue, maturano 1 ora ogni 20 ore di lavoro ordinario effettivo (1 ogni 25 per operai discontinui); da fruire entro il 30 giugno dell'anno successivo, altrimenti indennità sostitutiva. Per gli OPERAI il trattamento dei riposi annui non è pagato al momento della fruizione ma con una maggiorazione del 4,95% corrisposta ogni mese in busta paga sulle ore di lavoro normale (prospetti ANCE Ragusa/Cremona 2026). Ex festività (L. 54/1977): le fonti divergono - secondo leggeinchiaro le 32 ore delle 4 festività soppresse sono COMPRESE nelle 88 ore (nessun monte ex festività separato in edilizia), secondo altre guide sono aggiuntive; per questo ex_holiday_hours = null. La festività del 4 novembre è pagata a parte (8 ore di retribuzione in cedolino). Testo dell'art. CCNL non letto direttamente.",
    "levels": [
      {
        "code": "7",
        "name": "7° livello (impiegato 1ª categoria super)",
        "monthly_minimum": 2778.86
      },
      {
        "code": "6",
        "name": "6° livello (impiegato 1ª categoria)",
        "monthly_minimum": 2551.19
      },
      {
        "code": "5",
        "name": "5° livello (impiegato 2ª categoria)",
        "monthly_minimum": 2209.7
      },
      {
        "code": "4",
        "name": "4° livello (operaio IV livello / impiegato 2ª categoria)",
        "monthly_minimum": 2095.89
      },
      {
        "code": "3",
        "name": "3° livello (operaio specializzato / impiegato 3ª categoria)",
        "monthly_minimum": 1982.05
      },
      {
        "code": "2",
        "name": "2° livello (operaio qualificato / impiegato 4ª categoria)",
        "monthly_minimum": 1834.07
      },
      {
        "code": "1",
        "name": "1° livello (operaio comune / impiegato 4ª categoria primo impiego)",
        "monthly_minimum": 1640.56
      }
    ],
    "minimums_valid_from": "2026-03-01",
    "minimum_steps": [
      {
        "from": "2027-03-01",
        "levels": {
          "1": 1690.56,
          "2": 1892.57,
          "3": 2047.05,
          "4": 2165.89,
          "5": 2284.7,
          "6": 2641.19,
          "7": 2878.86
        }
      }
    ],
    "minimums_note": "Nell’app i minimi includono già contingenza ed EDR (10.33 €). Nota della fonte: Minimo di paga base/stipendio mensile lordo nazionale (parametri 100-117-130-140-150-180-200), seconda tranche dal 1/3/2026 dell'accordo 21/02/2025 (+180 € a parametro 100 in tre tranche: 80 € dal 1/2/2025, 50 € dal 1/3/2026, 50 € dal 1/3/2027). ESCLUSI: indennità di contingenza (1° 512,87; 2° 516,43; 3° 519,16; 4° 521,25; 5° 523,35; 6° 529,63; 7° 533,82 €/mese), EDR 10,33 €/mese per tutti i livelli, indennità territoriale di settore / premio di produzione / EVR provinciali (variano per provincia). Operai: paga oraria = mensile/173 (1° 6,46; 2° 7,56; 3° 8,40; 4° 9,04 €/h dal 1/3/2026; 6,75/7,89/8,77/9,45 €/h dal 1/3/2027). Quadri (8° livello): stesso minimo del 7° (2.234,71 € dal 1/3/2026) più indennità di funzione (fonte ediltecnico, non inserito tra i livelli). Impiegati: 13ª entro il 20 dicembre e premio annuo (14ª) entro il 30 giugno pagati dal datore; operai: gratifica natalizia tramite accantonamento Cassa Edile (vedi vacation_note), quindi monthly_payments=14 vale per gli impiegati.",
    "pension_fund": {
      "name": "Prevedi",
      "employee_pct": 1,
      "employer_pct": 1,
      "base": "retribuzione utile ai fini del calcolo del TFR",
      "note": "Contributo del lavoratore volontario (1%); quello datoriale dell'1% è dovuto solo se il lavoratore versa il proprio 1% a Prevedi. In aggiunta, per TUTTI i lavoratori, contributo contrattuale a carico datore di 10 €/mese a parametro 100 (riparametrato per livello), che comporta l'iscrizione a Prevedi, non revocabile né portabile. Agli operai iscritti che versano l'1% spetta un ulteriore 'bonus contributivo' dell'1% erogato dalla CNCE (prorogato fino al 31/12/2029). TFR: 18% o 100% a scelta (pagina Prevedi). Confermato dal Verbale di accordo 19/10/2026 delle parti istitutive."
    },
    "special_leaves": [
      {
        "key": "matrimonio",
        "label": "Congedo matrimoniale",
        "amount": 15,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "15 giorni di calendario (fonte divulgativa ediltecnico, riferita agli impiegati; per gli operai il trattamento economico potrebbe passare in parte da INPS/Cassa Edile: non verificato sul testo)",
        "source": "ccnl"
      },
      {
        "key": "studio",
        "label": "Diritto allo studio",
        "amount": 150,
        "unit": "ore",
        "paid": true,
        "per": "triennio",
        "note": "150 ore di permessi retribuiti nel triennio (fonte divulgativa ediltecnico)",
        "source": "ccnl"
      }
    ],
    "sources": [
      {
        "url": "https://ance.it/wp-content/uploads/torino/2025-03/2025 03 03 ANCE - Nota di Sintesi sul rinnovo del CCNL edile 21 febbraio 2025.pdf",
        "title": "ANCE - Nota di sintesi rinnovo CCNL edile 21/02/2025",
        "covers": "tranche aumenti, durata 1/2/2025-30/6/2028"
      },
      {
        "url": "https://ance.it/wp-content/uploads/allegati/2026-TABELLA_RETRIBUZIONI_MARZO_2026.pdf",
        "title": "ANCE Ragusa - Tabella retribuzioni dal 1 marzo 2026",
        "covers": "minimi mensili per livello 1/3/2026, contingenza, EDR, Cassa Edile 18,50%/14,20%, 4,95% riposi annui, contributo Prevedi"
      },
      {
        "url": "https://cremona.ance.it/wp-content/uploads/sites/85/2026/03/PROSPETTO-PAGA-ORARIA-OPERAI-1°-marzo-2026-CON-EVR-2025-1.pdf",
        "title": "ANCE Cremona - Prospetto paga oraria operai dal 1 marzo 2026",
        "covers": "paghe orarie operai 1/3/2026"
      },
      {
        "url": "https://leggeinchiaro.it/ccnl-edilizia-industria-tabelle-retributive/",
        "title": "Leggeinchiaro - CCNL Edilizia industria tabelle retributive",
        "covers": "minimi 2025/2026/2027 per livello, Cassa Edile"
      },
      {
        "url": "https://ediltecnico.it/ccnl-edilizia-industria-la-guida-completa-su-livelli-mensilita-e-ferie/",
        "title": "Ediltecnico - CCNL Edilizia Industria guida completa",
        "covers": "minimi incl. quadri, mensilità, ferie, ROL 88 ore"
      },
      {
        "url": "https://ediltecnico.it/ferie-permessi-congedo-matrimoniale-ccnl-edilizia/",
        "title": "Ediltecnico - Ferie e permessi CCNL edilizia",
        "covers": "ferie operai/impiegati, 88 ore, matrimonio 15 gg, 150 ore studio"
      },
      {
        "url": "https://leggeinchiaro.it/ccnl-edilizia-industria-ferie-permessi-rol/",
        "title": "Leggeinchiaro - Edilizia industria ferie permessi ROL",
        "covers": "88 ore comprensive di festività soppresse, 4,95%"
      },
      {
        "url": "https://www.prevedi.it/wp-content/uploads/2026/11/Prevedi-accordo-contribuzione-alla-previdenza-complementare.pdf",
        "title": "Verbale di accordo 19/10/2026 contribuzione Prevedi",
        "covers": "contributi Prevedi"
      },
      {
        "url": "https://www.prevedi.it/come-funziona/versamenti/",
        "title": "Prevedi - Versamenti",
        "covers": "bonus 1% operai, quote TFR"
      }
    ],
    "confidence": "media",
    "notes": "Minimi 2026 e 2027 verificati e coerenti tra tabelle ANCE provinciali (Ragusa, Cremona) e due fonti divulgative; la tabella ufficiale ANCE nazionale è nell'area riservata. Il testo coordinato del CCNL (firmato 24/25 marzo 2026) non è stato reperito, quindi ferie/permessi/congedi provengono da fonti divulgative (ediltecnico, leggeinchiaro): in particolare non è chiaro se le 32 ore di ex festività siano comprese nelle 88 ore. Codice CNEL non verificato (null). CASSA EDILE: per gli operai ferie e gratifica natalizia sono assolte con accantonamento presso la Cassa Edile (18,50% lordo, 14,20% netto versato) e i riposi annui con la maggiorazione mensile del 4,95%; quindi in busta paga dell'operaio non compaiono ferie e 13ª come per gli altri CCNL. Esistono inoltre elementi provinciali (indennità territoriale di settore, EVR) definiti dai contratti integrativi provinciali."
  },
  {
    "id": "gomma-plastica",
    "name": "Gomma-plastica industria",
    "full_name": "CCNL per gli addetti all'industria della gomma, cavi elettrici ed affini e all'industria delle materie plastiche",
    "signatories": "Federazione Gomma Plastica (Confindustria); Filctem-Cgil, Femca-Cisl, Uiltec-Uil",
    "cnel_code": null,
    "validity": {
      "from": "2026-01-01",
      "to": "2028-12-31"
    },
    "last_renewal": "2025-12-10",
    "monthly_payments": 13,
    "weekly_hours": 40,
    "work_days": 5,
    "vacation_days": 20,
    "vacation_note": "Art. 16: 4 settimane (20 giorni lavorativi). Gruppi 1 e 2 (impiegati, qualifiche speciali): 5 settimane oltre 10 anni di anzianità; gruppo 3 (operai): 5 settimane oltre 18 anni. Impiegati/QS assunti prima del 31/3/1996: 27,5 giorni dal 18° anno (solo fonte divulgativa). Testo letto: CCNL 2015 (WageIndicator), confermato da guida 2026 (leggeinchiaro).",
    "rol_hours": 52,
    "ex_holiday_hours": 32,
    "permits_note": "Art. 9: 4 giornate di riposo annue in sostituzione delle festività soppresse (L. 54/1977) = 32 ore (conversione a 8 ore/giorno; il testo parla di giornate). Riduzione d'orario: 52 ore/anno per non turnisti; turnisti 15-16 turni 64 ore, 17 turni 80 ore (88 su 2 turni x 7 giorni), 18+ turni 100 ore, 21 turni 116 ore. Art. 8: orario normale 40 ore settimanali di norma su 5 giorni (i giornalieri possono essere fissati a 39 ore compensate con riposi). Rinnovo 2026-2028: giornate annue di lavoro per turnisti su 3 turni: 17 turni/sett. 220 (2026-27) e 215 (2028); 18+ turni 217,5/212,5; 21 turni 215,5/210,5.",
    "levels": [
      {
        "code": "Q",
        "name": "Q (Quadri)",
        "monthly_minimum": 2497.83
      },
      {
        "code": "A",
        "name": "A",
        "monthly_minimum": 2351.85
      },
      {
        "code": "B",
        "name": "B",
        "monthly_minimum": 2218.74
      },
      {
        "code": "C",
        "name": "C",
        "monthly_minimum": 2189.6
      },
      {
        "code": "D",
        "name": "D",
        "monthly_minimum": 2162.08
      },
      {
        "code": "E",
        "name": "E",
        "monthly_minimum": 2074.83
      },
      {
        "code": "F",
        "name": "F",
        "monthly_minimum": 2021.12
      },
      {
        "code": "G",
        "name": "G",
        "monthly_minimum": 1883.45
      },
      {
        "code": "H",
        "name": "H",
        "monthly_minimum": 1796.11
      },
      {
        "code": "I",
        "name": "I",
        "monthly_minimum": 1614.73
      }
    ],
    "minimums_valid_from": "2026-01-01",
    "minimum_steps": [
      {
        "from": "2027-04-01",
        "levels": {
          "Q": 2571.98,
          "A": 2421.67,
          "B": 2284.61,
          "C": 2254.6,
          "D": 2226.26,
          "E": 2136.43,
          "F": 2081.12,
          "G": 1939.36,
          "H": 1849.43,
          "I": 1662.66
        }
      },
      {
        "from": "2028-04-01",
        "levels": {
          "F": 2141.12
        }
      },
      {
        "from": "2028-12-01",
        "levels": {
          "F": 2156.12
        }
      }
    ],
    "minimums_note": "TEM (trattamento economico minimo) mensile lordo, esclusi scatti, superminimi, indennità di turno/notturno, premi. Aumento TEM 195 € al livello F in 4 tranche: +60 € 1/1/2026, +60 € 1/4/2027, +60 € 1/4/2028, +15 € 1/12/2028, riparametrato sugli altri livelli (TEC complessivo +204 €). Tabella 1/1/2026 confermata da due fonti (FiscoeTasse e leggeinchiaro, entrambe dalla tabella TEM allegata all'accordo, versione integrata del 16/1/2026). Valori 1/4/2027 per livello da UNA sola fonte (leggeinchiaro); per aprile e dicembre 2028 è noto solo il livello F (altri livelli non trovati). Il livello I è soppresso dal 1/12/2028 per funzioni produttive e trasversali; nuova classificazione dal 1/1/2027 (1/6/2028 per aziende fino a 30 dipendenti). Elemento perequativo nazionale per aziende senza contrattazione aziendale: citato da una fonte, importo non verificato.",
    "pension_fund": {
      "name": "Fondo Gomma Plastica",
      "employee_pct": 1.56,
      "employer_pct": 1.56,
      "base": "retribuzione utile al calcolo del TFR",
      "note": "1,56% + 1,56% dal 1/6/2018 (storico Pensplan). Rinnovo 10/12/2025: contributo azienda 1,78% dal 1/1/2027 e 2,00% dal 1/1/2028; il lavoratore resta all'1,56% (Edotto, leggeinchiaro)."
    },
    "special_leaves": [
      {
        "key": "matrimonio",
        "label": "Congedo matrimoniale",
        "amount": 15,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "Art. 36: 15 giorni consecutivi computati escludendo i giorni festivi, lavoratori non in prova; l'azienda deduce quanto pagato dall'INPS.",
        "source": "ccnl"
      },
      {
        "key": "studio",
        "label": "Diritto allo studio",
        "amount": 150,
        "unit": "ore",
        "paid": true,
        "per": "triennio",
        "note": "Art. 43 (testo 2015): max 150 ore triennali pro-capite retribuite nel monte ore aziendale; esami universitari 1 giorno retribuito per esame, 4 giorni per diploma/laurea.",
        "source": "ccnl"
      },
      {
        "key": "donazione_midollo",
        "label": "Donazione midollo osseo",
        "amount": 3,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "Art. 34 (testo 2015): permessi retribuiti di 3 giorni per accertamenti e donazione.",
        "source": "ccnl"
      },
      {
        "key": "violenza_genere",
        "label": "Congedo vittime di violenza di genere (aggiuntivo)",
        "amount": null,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "Rinnovo 2026-2028: 3 MESI aggiuntivi di astensione retribuita rispetto alla legge, più 4 ore annue retribuite di formazione specifica e mantenimento per 12 mesi del contributo al fondo sanitario (FiscoeTasse).",
        "source": "ccnl"
      }
    ],
    "sources": [
      {
        "url": "https://www.fiscoetasse.com/new-rassegna-stampa/3261-ccnl-gomma-plastica-rinnovo-2026-aumenti-e-novita.html",
        "title": "FiscoeTasse - CCNL gomma plastica rinnovo 2026",
        "covers": "TEM 1/1/2026 per livello, tranche livello F, novità normative"
      },
      {
        "url": "https://leggeinchiaro.it/ccnl-gomma-tabelle-retributive-2026/",
        "title": "Legge in Chiaro - CCNL gomma tabelle 2026",
        "covers": "TEM 2026 e 1/4/2027 per livello, tranche, previdenza"
      },
      {
        "url": "https://edotto.com/articolo/gomma-plastica-rinnovo-2026-2028",
        "title": "Edotto - Gomma plastica. Rinnovo 2026-2028",
        "covers": "firma 10/12/2025, vigenza, fondo pensione 2027/2028, orari turnisti"
      },
      {
        "url": "https://pensplan.com/wp-content/uploads/2024/06/Gomma_e_plastica_-_industria.pdf",
        "title": "Pensplan - storico contributivo Fondo Gomma Plastica",
        "covers": "aliquote 1,56%/1,56% dal 1/6/2018"
      },
      {
        "url": "https://wageindicator.org/it-it/ai/lavoro-in-italia/contratti-collettivi-nazionali/ccnl-gomma-plastica-2015/",
        "title": "WageIndicator - testo CCNL gomma plastica 2015",
        "covers": "orario art. 8, riduzioni art. 9, ferie art. 16, 13ª art. 25, permessi art. 34, matrimonio art. 36, studio art. 43"
      },
      {
        "url": "https://leggeinchiaro.it/ccnl-gomma-ferie-permessi-rol/",
        "title": "Legge in Chiaro - gomma ferie permessi ROL",
        "covers": "conferma ferie, ROL 52 ore, ex festività, matrimonio (stesura 2021 + rinnovi)"
      },
      {
        "url": "https://www.dottrinalavoro.it/notizie-c/ccnl-gomma-plastica-sciolta-la-riserva-sullipotesi-di-accordo-per-il-rinnovo-del-contratto",
        "title": "DottrinaLavoro - sciolta la riserva",
        "covers": "approvazione dell'ipotesi 10/12/2025"
      }
    ],
    "confidence": "media",
    "notes": "Minimi 2026 ben verificati; tranche successive solo parziali (vedi minimums_note). Parte normativa letta sul testo 2015, con numeri confermati da guida divulgativa 2026 (che cita stesura 12/4/2021 e rinnovi 2023/2025); i testi dei rinnovi 2023 e 2025 non risultano pubblicati in forma aperta. Codice CNEL non verificato. Lutto: solo legge (L. 53/2000, 3 giorni). Quattordicesima: non prevista dal CCNL nazionale (eventuale da accordi aziendali)."
  },
  {
    "id": "lavoro-domestico",
    "name": "Lavoro domestico (colf e badanti)",
    "full_name": "CCNL sulla disciplina del rapporto di lavoro domestico",
    "signatories": "FIDALDO, DOMINA; Filcams-CGIL, Fisascat-CISL, Uiltucs-UIL, Federcolf",
    "cnel_code": "H501",
    "validity": {
      "from": "2025-11-01",
      "to": "2028-10-31"
    },
    "last_renewal": "2025-10-28",
    "monthly_payments": 13,
    "weekly_hours": 54,
    "work_days": 6,
    "vacation_days": 26,
    "vacation_note": "Art. 17: 26 giorni lavorativi per ogni anno di servizio presso lo stesso datore, indipendentemente dalla durata e distribuzione dell'orario; ai fini del computo la settimana lavorativa è di 6 giorni (lun-sab). Retribuzione giornaliera di ferie = 1/26 della retribuzione mensile. Su settimana di 5 giorni equivalgono a circa 4 settimane + 2 giorni, ma il CCNL le esprime su 6 giorni.",
    "rol_hours": null,
    "ex_holiday_hours": null,
    "permits_note": "Nessun ROL né monte ore di ex festività: art. 16 c. 5 compensa le giornate non più festive con il godimento dell'intera giornata; il 4 ottobre (S. Francesco) è tra le festività retribuite. Art. 19 c. 1: permessi retribuiti per visite mediche, rinnovo permesso di soggiorno e ricongiungimento: 16 ore annue per i conviventi (12 per i conviventi part-time art. 14 c. 2), 12 ore annue per i non conviventi con orario >= 30 h/settimana (riproporzionate sotto le 30 ore). Art. 19 c. 2: permessi retribuiti e ulteriori non retribuiti per assistere familiari con grave disabilità. Orario: conviventi max 54 ore settimanali (10 al giorno non consecutive); non conviventi max 40 ore settimanali (8 al giorno) su 5 o 6 giorni; conviventi part-time (livelli C, B, BS) fino a 30 ore. Riposo settimanale 36 ore.",
    "levels": [
      {
        "code": "A",
        "name": "Livello A (convivente)",
        "monthly_minimum": 908.1
      },
      {
        "code": "AS",
        "name": "Livello A Super (convivente)",
        "monthly_minimum": 958.55
      },
      {
        "code": "B",
        "name": "Livello B (convivente)",
        "monthly_minimum": 983.16
      },
      {
        "code": "BS",
        "name": "Livello B Super (convivente; es. badante di persona autosufficiente)",
        "monthly_minimum": 1053.39
      },
      {
        "code": "C",
        "name": "Livello C (convivente)",
        "monthly_minimum": 1123.63
      },
      {
        "code": "CS",
        "name": "Livello C Super (convivente; es. badante di persona non autosufficiente non formata)",
        "monthly_minimum": 1193.84
      },
      {
        "code": "D",
        "name": "Livello D (convivente)",
        "monthly_minimum": 1404.51
      },
      {
        "code": "DS",
        "name": "Livello D Super (convivente; es. assistente a persona non autosufficiente formato)",
        "monthly_minimum": 1474.73
      }
    ],
    "minimums_valid_from": "2026-01-01",
    "minimum_steps": null,
    "minimums_note": "Tabella A ministeriale (decorrenza 1/1/2026, firmata l'11/2/2026): minimi mensili lordi per lavoratori CONVIVENTI a tempo pieno (54 h/sett.), comprensivi della prima tranche del rinnovo (+40 € al BS) e della rivalutazione ISTAT. Esclusa l'indennità di vitto e alloggio (valori giornalieri: pranzo e/o colazione 2,33; cena 2,33; alloggio 2,00; totale 6,66 €) e un'indennità mensile di 207,69 € che la tabella associa ai livelli D/DS (allineamento della tabella estratta incerto). NON CONVIVENTI (Tabella C, valori ORARI dal 1/1/2026): A 6,51; AS 6,76; B 7,01; BS 7,45; C 7,86; CS 8,30; D 9,57; DS 9,97 €/h; per un non convivente a 40 h/sett. il mensile si ottiene moltiplicando l'orario per le ore effettive (es. 40 x 52 / 12 = 173,33 ore/mese; calcolo non riportato dalle fonti). Conviventi part-time fino a 30 h (Tabella B): 702,25 / 737,39 / 814,60 €/mese (livelli B, BS, C). Tranche future firmate per il BS: +30 € dal 1/1/2027, +15 € dal 1/1/2028, +15 € dal 1/9/2028, riproporzionate sugli altri livelli; i minimi sono inoltre aggiornati ogni anno a gennaio con la rivalutazione ISTAT (90% della variazione secondo fonti divulgative; tabella 2026: variazione indice ISTAT 1,00%) e le nuove tabelle ministeriali: per questo minimum_steps è vuoto (importi 2027 per livello non ancora pubblicati).",
    "pension_fund": null,
    "special_leaves": [
      {
        "key": "matrimonio",
        "label": "Congedo matrimoniale",
        "amount": 15,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "15 giorni di calendario retribuiti (art. 24 c. 1)",
        "source": "ccnl"
      },
      {
        "key": "lutto",
        "label": "Permesso per comprovata disgrazia familiare",
        "amount": 3,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "3 giorni lavorativi per decesso/disgrazia di familiari conviventi o parenti entro il 2° grado (art. 19 c. 3)",
        "source": "ccnl"
      },
      {
        "key": "visite_mediche",
        "label": "Permessi per visite mediche, rinnovo permesso di soggiorno, ricongiungimento",
        "amount": 16,
        "unit": "ore",
        "paid": true,
        "per": "anno",
        "note": "16 ore annue conviventi (12 conviventi part-time art. 14 c. 2); 12 ore annue non conviventi con almeno 30 h/sett., riproporzionate sotto (art. 19 c. 1)",
        "source": "ccnl"
      },
      {
        "key": "formazione",
        "label": "Permessi per formazione professionale",
        "amount": 40,
        "unit": "ore",
        "paid": true,
        "per": "anno",
        "note": "40 ore annue retribuite (tempo pieno e indeterminato, almeno 6 mesi di anzianità), 64 ore per corsi organizzati o riconosciuti da Ebincolf (art. 20)",
        "source": "ccnl"
      }
    ],
    "sources": [
      {
        "url": "https://www.fiscoetasse.com/files/21293/tabella-lavoro-dom.pdf",
        "title": "Ministero del Lavoro - Lavoro domestico, tabella minimi retributivi decorrenza 1 gennaio 2026",
        "covers": "minimi conviventi (Tab. A), part-time conviventi (Tab. B), orari non conviventi (Tab. C), vitto e alloggio"
      },
      {
        "url": "https://www.webcolf.com/risorse/contratto-nazionale/contratto-colf-e-badanti-2025.html",
        "title": "Webcolf - Contratto colf e badanti 2025",
        "covers": "orario art. 14, ferie art. 17, permessi art. 19, matrimonio art. 24, formazione art. 20, festività art. 16, 13ª art. 39, previdenza art. 52, codice CNEL H501"
      },
      {
        "url": "https://www.uil.it/documents/Contratto_ColfBadanti_2021.pdf",
        "title": "UIL - Il nuovo contratto Colf e Badanti 2025-2028 (3/11/2025)",
        "covers": "firma 28/10/2025, durata, tranche BS, previdenza 1%/0,55%, fondi paritetici"
      },
      {
        "url": "https://www.leggioggi.it/colf-badanti-baby-sitter-nuovo-ccnl-aumenti-2026/",
        "title": "LeggiOggi - Colf, badanti e baby-sitter, nuovo CCNL: aumenti",
        "covers": "tranche aumenti BS, permessi art. 19"
      }
    ],
    "confidence": "media",
    "notes": "Minimi 2026 verificati sulla tabella ministeriale (testo estratto da PDF; l'abbinamento tabelle/livelli è coerente con PMI e investireoggi per A, AS, B, BS e per gli orari B/BS). Il testo integrale del CCNL 2025 non è stato letto direttamente: le norme provengono da Webcolf (che cita gli articoli) e da comunicati sindacali. Il modello dell'app (mensile) è riempito con i valori per CONVIVENTI a 54 h; per i non conviventi usare le tariffe orarie in minimums_note. I minimi vengono aggiornati ogni gennaio: a dicembre 2026 vale ancora la tabella 2026; dal 1/1/2027 scatterà la tranche +30 € (BS) più ISTAT, con nuova tabella ministeriale."
  },
  {
    "id": "legno-arredo",
    "name": "Legno-arredo industria",
    "full_name": "CCNL per i dipendenti delle aziende del legno, sughero, mobile, arredamento e boschive e forestali (industria)",
    "signatories": "FederlegnoArredo; Feneal-Uil, Filca-Cisl, Fillea-Cgil",
    "cnel_code": "F051",
    "validity": {
      "from": "2026-01-01",
      "to": "2028-12-31"
    },
    "last_renewal": "2026-09-03",
    "monthly_payments": 13,
    "weekly_hours": 40,
    "work_days": 5,
    "vacation_days": 20,
    "vacation_note": "4 settimane annue; con ferie frazionate 5 giornate = 1 settimana (20 giorni su 5). Godimento continuativo massimo 3 settimane. Fonti divulgative (leggeinchiaro, dipendenti.it); testo non letto.",
    "rol_hours": 64,
    "ex_holiday_hours": 32,
    "permits_note": "ROL 64 ore annue uguali per operai e impiegati, +8 ore (totale 72) per turni avvicendati (leggeinchiaro, art. 20); ex festività 32 ore (4 gruppi da 8). Dipendenti.it indica invece 56 ore di ROL (totale 88): dato in conflitto, testo del CCNL non consultabile. Ore non godute in banca ore.",
    "levels": [
      {
        "code": "AD3",
        "name": "12° gruppo (AD3), par. 210",
        "monthly_minimum": 3227.4
      },
      {
        "code": "AD2",
        "name": "11° gruppo (AD2), par. 205",
        "monthly_minimum": 3165.8
      },
      {
        "code": "AD1",
        "name": "10° gruppo (AD1), par. 195",
        "monthly_minimum": 3037.07
      },
      {
        "code": "AC5",
        "name": "9° gruppo (AC5), par. 185",
        "monthly_minimum": 2909.36
      },
      {
        "code": "AC4",
        "name": "8° gruppo (AC4), par. 170",
        "monthly_minimum": 2717.9
      },
      {
        "code": "AC3",
        "name": "7° gruppo (AC3, AC2, AS4), par. 155",
        "monthly_minimum": 2526.29
      },
      {
        "code": "AS3",
        "name": "6° gruppo (AS3), par. 147,5",
        "monthly_minimum": 2431.09
      },
      {
        "code": "AC1",
        "name": "5° gruppo (AC1, AS2), par. 140",
        "monthly_minimum": 2333.39
      },
      {
        "code": "AS1",
        "name": "4° gruppo (AS1, AE4), par. 134",
        "monthly_minimum": 2257.04
      },
      {
        "code": "AE3",
        "name": "3° gruppo (AE3), par. 126,5",
        "monthly_minimum": 2161.48
      },
      {
        "code": "AE2",
        "name": "2° gruppo (AE2), par. 119",
        "monthly_minimum": 2065.36
      },
      {
        "code": "AE1",
        "name": "1° gruppo (AE1), par. 100",
        "monthly_minimum": 1824.08
      }
    ],
    "minimums_valid_from": "2026-09-01",
    "minimum_steps": [
      {
        "from": "2027-01-01",
        "levels": {
          "AD3": 3288.52,
          "AD2": 3225.46,
          "AD1": 3093.82,
          "AC5": 2963.2,
          "AC4": 2767.38,
          "AC3": 2571.4,
          "AS3": 2474.02,
          "AC1": 2374.14,
          "AS1": 2296.04,
          "AE3": 2198.3,
          "AE2": 2099.99,
          "AE1": 1853.18
        }
      }
    ],
    "minimums_note": "ATTENZIONE: importi = TOTALE mensile lordo di paga base + contingenza + EDR (10,33 €), non conglobati. Split verificato solo per alcuni livelli su ilCCNL (dal 1/9/2026): AC1 paga base 1.804,61 + contingenza 518,45 + EDR 10,33 = 2.333,39; AC2/AC3 1.993,55 + 522,41 + 10,33 = 2.526,29; AC4 2.182,35 + 525,22 + 10,33 = 2.717,90. Valori 1/1/2027 da leggeinchiaro (aumento 39 € a par. 134, riparametrato); a gennaio 2027 e gennaio 2028 si aggiungeranno adeguamenti IPCA non ancora noti. Una tantum 100 € con la retribuzione di dicembre 2026 (esclusa da TFR, pro rata gen-ago 2026), non inclusa. Dal 2027 scatti di anzianità +20% circa.",
    "pension_fund": {
      "name": "Arco",
      "employee_pct": 1.3,
      "employer_pct": 2.3,
      "base": "retribuzione utile ai fini del calcolo del TFR",
      "note": "2,3% datore dal 1/1/2022 (storico Pensplan); il rinnovo 3/9/2026 porta il contributo datore al 2,40% nel 2027 e al 2,60% nel 2028 (ADAPT). Lavoratore minimo 1,3%."
    },
    "special_leaves": [
      {
        "key": "matrimonio",
        "label": "Congedo matrimoniale",
        "amount": 15,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "giorni di calendario; fonte divulgativa (leggeinchiaro), non verificato sul testo",
        "source": "ccnl"
      },
      {
        "key": "violenza",
        "label": "Congedo vittime di violenza",
        "amount": null,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "il rinnovo 2026 prevede un ulteriore periodo massimo di 2 mesi di congedo retribuito oltre la legge (fonte ADAPT); amount null perché l'unità mesi non è prevista dallo schema",
        "source": "ccnl"
      }
    ],
    "sources": [
      {
        "url": "https://farecontrattazione.adapt.it/wp-content/uploads/2026/09/Il-rinnovo-del-CCNL-Legno-Arredo-Industria.pdf",
        "title": "ADAPT - Il rinnovo del CCNL Legno Arredo Industria (2026)",
        "covers": "firma 3/9/2026, vigenza 2026-2028, 95+39 € a par. 134, una tantum, Arco 2,40/2,60, codice F051"
      },
      {
        "url": "https://leggeinchiaro.it/ccnl-legno-tabelle-retributive-2026/",
        "title": "Leggeinchiaro - CCNL Legno tabelle 2026",
        "covers": "minimi per livello 1/1/2025, 1/9/2026, 1/1/2027; scioglimento riserva 16/10/2026"
      },
      {
        "url": "https://ilccnl.it/ccnl/boschi-foreste-legno-arredamento---industria/legno-e-arredamento---industria/tabelleretributive",
        "title": "ilCCNL - Legno e arredamento industria, tabelle",
        "covers": "split paga base/contingenza/EDR AC1-AC4 dal 1/9/2026"
      },
      {
        "url": "https://pensplan.com/wp-content/uploads/2024/06/Legno_e_arredamento_-_industria.pdf",
        "title": "Pensplan - Legno e arredamento industria, storico contributivo Arco",
        "covers": "Arco 2,3% datore, 1,3% lavoratore, base TFR"
      },
      {
        "url": "https://leggeinchiaro.it/ccnl-legno-ferie-permessi-ex-festivita-rol/",
        "title": "Leggeinchiaro - Legno ferie, permessi, ROL",
        "covers": "ferie 4 settimane, ROL 64/72, ex festività 32, matrimonio"
      },
      {
        "url": "https://www.dipendenti.it/guida/ccnl-legno-arredamento",
        "title": "Dipendenti.it - CCNL Legno-Arredamento",
        "covers": "conferma minimi 1/9/2026, ferie 20 gg, ROL 56 (in conflitto)"
      }
    ],
    "confidence": "media",
    "notes": "Ipotesi firmata 3/9/2026, divenuta definitiva con scioglimento della riserva comunicato il 16/10/2026 (Assolombarda via leggeinchiaro). A dicembre 2026 vale la tabella 1/9/2026. Testo dell'accordo e circolare esplicativa disponibili solo ad associati (Assolombarda), quindi minimi presi da fonti divulgative coerenti tra loro e parzialmente confermate da ilCCNL. Una sintesi di ricerca riportava 34 € a gennaio 2027: ADAPT e leggeinchiaro indicano 39 €, adottato 39. ROL in conflitto tra fonti (64 vs 56). Lutto, studio, visite mediche: non verificati. Mensilità: risulta solo la tredicesima. Altea (sanità): 18 €/mese dal 2027."
  },
  {
    "id": "logistica-trasporto-merci",
    "name": "Logistica, trasporto merci e spedizione",
    "full_name": "CCNL Logistica, Trasporto Merci e Spedizione",
    "signatories": "Confetra, Fedespedi, ANITA e altre associazioni datoriali (24 in totale, comprese centrali cooperative e artigiane); Filt-CGIL, Fit-CISL, Uiltrasporti-UIL",
    "cnel_code": "I100",
    "validity": {
      "from": "2025-01-01",
      "to": "2027-12-31"
    },
    "last_renewal": "2024-12-06",
    "monthly_payments": 14,
    "weekly_hours": 39,
    "work_days": 5,
    "vacation_days": 22,
    "vacation_note": "Art. 24: 22 giorni lavorativi per anno solare indipendentemente dall'anzianità; ai fini delle ferie il sabato non è considerato giornata lavorativa (quindi 22 gg su settimana di 5). Per il personale non viaggiante con orario distribuito su 6 giorni: 26 giorni lavorativi (sabato conteggiato).",
    "rol_hours": 40,
    "ex_holiday_hours": 32,
    "permits_note": "Personale non viaggiante (art. 9 c. 14): 40 ore annue di permessi retribuiti (5 gruppi da 8 ore) in aggiunta alle festività abolite. Art. 14: permessi individuali retribuiti in gruppi di 4 o 8 ore in sostituzione delle 4 festività abolite dalla L. 54/1977 (4 giornate = 32 ore su giornata di 8 ore), da fruire nell'anno; se non fruiti decadono e sono pagati entro aprile dell'anno successivo. Personale viaggiante: permessi specifici ex art. 11 c. 11 (non dettagliati qui). Nuovi assunti nei piani di nuova occupazione (art. 4 bis): maturazione ridotta di ROL ed ex festività nei primi 3 anni (30%/60%/90%). Orario: 39 ore settimanali medie su 4 mesi per il non viaggiante, distribuibili su 5 o 6 giorni.",
    "levels": [
      {
        "code": "Q",
        "name": "Quadro (parametro 169)",
        "monthly_minimum": 2574.98
      },
      {
        "code": "1",
        "name": "1° livello (parametro 159)",
        "monthly_minimum": 2411.46
      },
      {
        "code": "2",
        "name": "2° livello (parametro 146)",
        "monthly_minimum": 2218.22
      },
      {
        "code": "3S",
        "name": "3° livello Super (parametro 132)",
        "monthly_minimum": 2000.37
      },
      {
        "code": "3",
        "name": "3° livello (parametro 128)",
        "monthly_minimum": 1946.84
      },
      {
        "code": "4",
        "name": "4° livello (parametro 122)",
        "monthly_minimum": 1850.23
      },
      {
        "code": "4J",
        "name": "4° livello Junior (parametro 119)",
        "monthly_minimum": 1802.92
      },
      {
        "code": "5",
        "name": "5° livello (parametro 116)",
        "monthly_minimum": 1761.64
      },
      {
        "code": "6",
        "name": "6° livello (parametro 109)",
        "monthly_minimum": 1648.74
      },
      {
        "code": "C3",
        "name": "Viaggiante Qualifica 3 - parametro C (133,5)",
        "monthly_minimum": 2021.61
      },
      {
        "code": "B3",
        "name": "Viaggiante Qualifica 3 - parametro B (133)",
        "monthly_minimum": 2010.37
      },
      {
        "code": "A3",
        "name": "Viaggiante Qualifica 3 - parametro A (132,5)",
        "monthly_minimum": 2002.47
      },
      {
        "code": "F2",
        "name": "Viaggiante Qualifica 2 - parametro F (129,5)",
        "monthly_minimum": 1948.09
      },
      {
        "code": "E2",
        "name": "Viaggiante Qualifica 2 - parametro E (129)",
        "monthly_minimum": 1946.91
      },
      {
        "code": "D2",
        "name": "Viaggiante Qualifica 2 - parametro D (128,5)",
        "monthly_minimum": 1945.68
      },
      {
        "code": "H1",
        "name": "Viaggiante Qualifica 1 - parametro H (124,5)",
        "monthly_minimum": 1885.2
      },
      {
        "code": "G1",
        "name": "Viaggiante Qualifica 1 - parametro G (124)",
        "monthly_minimum": 1876.08
      }
    ],
    "minimums_valid_from": "2026-01-01",
    "minimum_steps": [
      {
        "from": "2027-01-01",
        "levels": {
          "1": 2448.13,
          "2": 2254.89,
          "3": 1976.84,
          "4": 1876.9,
          "5": 1784.97,
          "6": 1672.07,
          "Q": 2621.65,
          "3S": 2030.37,
          "4J": 1829.59,
          "C3": 2071.61,
          "B3": 2050.37,
          "A3": 2035.8,
          "F2": 1978.09,
          "E2": 1976.91,
          "D2": 1975.68,
          "H1": 1913.53,
          "G1": 1902.75
        }
      },
      {
        "from": "2027-06-01",
        "levels": {
          "1": 2496.84,
          "2": 2302.61,
          "3": 2016.54,
          "4": 1912.8,
          "5": 1817.1,
          "6": 1703.67,
          "Q": 2681.12,
          "3S": 2070.37,
          "4J": 1865.27,
          "C3": 2131.65,
          "B3": 2100.37,
          "A3": 2079.11,
          "F2": 2017.83,
          "E2": 2016.61,
          "D2": 2015.34,
          "H1": 1951.23,
          "G1": 1938.72
        }
      }
    ],
    "minimums_note": "Importi mensili lordi = minimo tabellare conglobato (comprende l'ex contingenza) + EPA (Elemento Professionale d'Area, cifra fissa introdotta dal rinnovo 6/12/2024, incide su tutti gli istituti). Escluso l'EDR (importo fisso per livello, es. 12,80 € Quadri, 8,26 € 6° livello, 10,00 € B3) e gli scatti. Ricostruzione verificata: base 2024 (circolare Legacoop) + tranche 1/1/2025 (tabellare + EPA) + tranche 1/1/2026 (solo tabellare, es. +40 € al 3S, +40 € B3) coincide al centesimo con la tabella leggeinchiaro 2026. Tranche successive: 1/1/2027 solo EPA; 1/6/2027 tabellare + ultima quota EPA (l'ultima quota EPA è arrotondata per far quadrare il totale, es. 46,66 € al Quadro). Livello 6° Junior soppresso dal 1/1/2026; ICE cessata dal 1/1/2025. Livelli viaggianti di qualifica 1/2/3 con altri parametri (es. 110, 116, 119) e livelli junior non riportati.",
    "pension_fund": {
      "name": "Priamo",
      "employee_pct": 1,
      "employer_pct": 1,
      "base": "minimo tabellare conglobato + EPA + scatti di anzianità + superminimi + eventuale terzo elemento + indennità di mensa ove esistente + indennità di funzione quadri",
      "note": "Art. 50 (per personale non tenuto al versamento al FASC). TFR: 1% della retribuzione utile per i già occupati al 28/4/1993, quota di legge per i successivi. Cooperative: Previdenza Cooperativa (per il personale viaggiante cooperativo contributo datore +0,5% dal 1/1/2025); artigiani: previdenza complementare di settore."
    },
    "special_leaves": [
      {
        "key": "matrimonio",
        "label": "Congedo matrimoniale",
        "amount": 15,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "15 giorni di calendario retribuiti, non computati nelle ferie; preavviso di almeno 30 giorni (art. 20 c. 8)",
        "source": "ccnl"
      },
      {
        "key": "lutto",
        "label": "Permesso per decesso",
        "amount": 3,
        "unit": "giorni",
        "paid": true,
        "per": "anno",
        "note": "Minimo 3 giorni lavorativi l'anno (4 se occorre viaggiare fuori provincia); coniuge, convivente more uxorio, parenti entro il II grado anche del coniuge/convivente, conviventi anagrafici (art. 20 c. 4)",
        "source": "ccnl"
      },
      {
        "key": "grave_infermita",
        "label": "Permesso per grave infermità familiare",
        "amount": 5,
        "unit": "giorni",
        "paid": true,
        "per": "anno",
        "note": "Minimo 5 giorni lavorativi l'anno (migliorativo rispetto ai 3 di legge), da fruire entro 7 giorni dall'accertamento (art. 20 c. 5)",
        "source": "ccnl"
      },
      {
        "key": "nascita",
        "label": "Permesso nascita/adozione/affido figlio",
        "amount": 2,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "Minimo 2 giorni retribuiti al netto di quelli previsti per legge (art. 20 c. 7)",
        "source": "ccnl"
      },
      {
        "key": "visite_mediche",
        "label": "Permessi per esami clinici e visite specialistiche",
        "amount": 10,
        "unit": "ore",
        "paid": true,
        "per": "anno",
        "note": "Su 20 ore annue di permessi per giustificati motivi, 10 sono retribuite in caso di esami clinici, visite e interventi specialistici (art. 20 c. 3)",
        "source": "ccnl"
      },
      {
        "key": "studio",
        "label": "Permessi lavoratori studenti",
        "amount": 30,
        "unit": "ore",
        "paid": true,
        "per": "anno",
        "note": "30 ore annue retribuite per lavoratori studenti, oltre ai giorni retribuiti per sostenere esami (art. 22)",
        "source": "ccnl"
      }
    ],
    "sources": [
      {
        "url": "https://www.legacoop.coop/wp-content/uploads/2025/10/Nuovo-Testo-Unico-del-CCNL-logistica-trasporto-e-spedizione.pdf",
        "title": "Nuovo Testo Unico CCNL Logistica, Trasporto e Spedizione (Legacoop, ott. 2025)",
        "covers": "vigenza, orario art. 9, ROL, ex festività art. 14, 13ª/14ª, permessi art. 20, studio art. 22, ferie art. 24, Priamo art. 50"
      },
      {
        "url": "https://legacoop.coop/wp-content/uploads/2024/12/Circolare-rinnovo-ccnl-merci-e-logistica-6-dicembre-.pdf",
        "title": "Legacoop - Circolare rinnovo CCNL 6/12/2024 (codice CNEL I100)",
        "covers": "tabelle paga base, EPA e tranche per livello, novità normative"
      },
      {
        "url": "https://filtcgil.it/images/PDF/GDL_01_gennaiofebbraio_2025-CCNL_Logistica.pdf",
        "title": "Il Giornale della Logistica - Rinnovato il CCNL (Filt-CGIL)",
        "covers": "calendario tranche viaggianti/non viaggianti"
      },
      {
        "url": "https://leggeinchiaro.it/ccnl-logistica-trasporto-merci-tabelle-retributive-2026/",
        "title": "Leggeinchiaro - Tabelle retributive 2026",
        "covers": "minimi 2026 e 2027 per livello (verificati contro la circolare Legacoop)"
      }
    ],
    "confidence": "alta",
    "notes": "Minimi 2026 ricostruiti al centesimo dalla circolare Legacoop e coincidenti con leggeinchiaro; valori 2027 da leggeinchiaro, coerenti con le tranche Legacoop (la nota di leggeinchiaro su un errore al 3° livello giugno 2027 è infondata: 1.976,84 + 9,70 + 30,00 = 2.016,54). Le parti normative sono lette dal Testo Unico. Elenco completo dei firmatari datoriali non verificato voce per voce."
  },
  {
    "id": "metalmeccanici-artigianato",
    "name": "Metalmeccanici artigianato (Area Meccanica)",
    "full_name": "CCNL Area Meccanica per i dipendenti delle imprese artigiane dei settori metalmeccanica e installazione di impianti, orafi argentieri e affini, odontotecnica, restauro beni culturali",
    "signatories": "Confartigianato (Metalmeccanica di produzione, Impianti, Autoriparazione, Orafi, Odontotecnici, Restauro), CNA (Produzione, Installazione e Impianti, Servizi alla Comunità/Autoriparatori, Artistico e Tradizionale, Benessere e Sanità-SNO), Casartigiani, CLAAI; Fiom-Cgil, Fim-Cisl, Uilm-Uil",
    "cnel_code": "C030",
    "validity": {
      "from": "2023-01-01",
      "to": "2026-12-31"
    },
    "last_renewal": "2024-11-19",
    "monthly_payments": 13,
    "weekly_hours": 40,
    "work_days": 5,
    "vacation_days": 20,
    "vacation_note": "Operai: 160 ore annue retribuite (4 settimane, giornate ragguagliate a 8 ore = 20 giorni su 5). Impiegati: 4 settimane fino a 18 anni di anzianità, 4 settimane + 5 giorni oltre 18 anni.",
    "rol_hours": null,
    "ex_holiday_hours": 32,
    "permits_note": "Art. 18 (testo ipotesi 19/11/2024): gruppi di 8 ore di permessi retribuiti in sostituzione delle 4 festività abolite (32 ore), da usare entro il 30 aprile dell'anno successivo o accantonare in banca ore, altrimenti pagati. Nel testo nazionale letto NON compare un monte ROL; una fonte divulgativa (leggeinchiaro) parla di 88 ore annue e 16 ore per visite mediche, non verificate: rol_hours lasciato null. Eventuali permessi aggiuntivi possono derivare da contratti regionali (CCRL).",
    "levels": [
      {
        "code": "1Q",
        "name": "1Q Quadro (solo meccanica di produzione)",
        "monthly_minimum": 2106.03
      },
      {
        "code": "1",
        "name": "1° livello - impiegato direttivo (solo meccanica di produzione)",
        "monthly_minimum": 2106.03
      },
      {
        "code": "2",
        "name": "2° livello",
        "monthly_minimum": 1959.57
      },
      {
        "code": "2bis",
        "name": "2° bis (non previsto per autoriparazione)",
        "monthly_minimum": 1850.31
      },
      {
        "code": "3",
        "name": "3° livello",
        "monthly_minimum": 1779.22
      },
      {
        "code": "4",
        "name": "4° livello",
        "monthly_minimum": 1676.98
      },
      {
        "code": "5",
        "name": "5° livello",
        "monthly_minimum": 1615.17
      },
      {
        "code": "6",
        "name": "6° livello",
        "monthly_minimum": 1540.21
      }
    ],
    "minimums_valid_from": "2026-11-01",
    "minimum_steps": null,
    "minimums_note": "Retribuzione tabellare mensile lorda nazionale, settore metalmeccanica/installazione impianti/autoriparazione: dal luglio 2011 conglobati paga base, contingenza ed EDR; include gli AFAC dell'accordo 21/12/2023 divenuti tabellare dal 1/12/2024. Esclusi: indennità quadri 70 €/mese (1Q) e indennità funzioni direttive 50 €/mese (1° livello impiegati), elementi regionali (es. E.R.V. Veneto) e scatti. Quarta e ultima tranche del rinnovo: 1/11/2026 (+20 € al 4°; totale +120 €, 216 € con AFAC). Valori precedenti dal 1/3/2026 (leggeinchiaro): 1Q/1 2.080,91; 2 1.936,20; 2bis 1.828,24; 3 1.758,00; 4 1.656,98; 5 1.595,91; 6 1.521,84. Altri settori dell'Area (orafi, odontotecnica, restauro) hanno tabelle proprie.",
    "pension_fund": {
      "name": "Fon.Te.",
      "employee_pct": 1,
      "employer_pct": 1,
      "base": "minimi tabellari (retribuzione tabellare: minimo, contingenza, EDR)",
      "note": "Tabella Fon.Te (al 01/01/2019) sezione CCNL Artigiani: 1% + 1%, base minimi tabellari, contingenza ed EDR (accordi 11/2/1999). Confermato da tabella informaimpresa 11/2026 (contributo ditta 1% previsto dal CCNL Area Meccanica, lavoratore 1% su retribuzione tabellare). Ex fondo Artifond confluito in Fon.Te dal 2011. Alcuni CCRL (es. Veneto: 1,6% su retribuzione utile TFR, fondo Solidarietà Veneto o Fon.Te) sostituiscono il contributo datore."
    },
    "special_leaves": [],
    "sources": [
      {
        "url": "https://www.fiscoetasse.com/BusinessCenter/download/Metalmeccanici-artigianato-CNE-2024.pdf",
        "title": "Ipotesi di accordo rinnovo CCNL Area Meccanica 19/11/2024 (testo)",
        "covers": "parti, vigenza 2023-2026, tranche 1/12/2024-1/7/2025-1/3/2026-1/11/2026, orario 40 ore, ex festività, ferie"
      },
      {
        "url": "https://www.informaimpresa.it/wp-content/uploads/2026/11/Tab.-retributive-Area-Meccanica_11.2026_MECCANICA-af0ca50994108cb8397e5d1189c7edc5.pdf",
        "title": "Informaimpresa - Tabelle retributive Area Meccanica dal 01/11/2026",
        "covers": "retribuzione tabellare per livello dal 1/11/2026, 13 mensilità, CNEL C030, previdenza 1%"
      },
      {
        "url": "https://ilccnl.it/contratto/ccnl/metalmeccanica---artigianato",
        "title": "ilCCNL - Metalmeccanica artigianato",
        "covers": "conferma minimi livelli 1-3 dal 1/11/2026, ferie 160 ore, CCNL 19/11/2024"
      },
      {
        "url": "https://leggeinchiaro.it/ccnl-metalmeccanici-artigianato-tabelle-retributive-2026/",
        "title": "Leggeinchiaro - Metalmeccanici artigianato tabelle 2026",
        "covers": "minimi dal 1/3/2026"
      },
      {
        "url": "https://www.fondofonte.it/wp-content/uploads/2013/03/tabella-contribuzione.pdf",
        "title": "Fon.Te - Tabella contribuzione",
        "covers": "aliquote CCNL artigiani 1%/1%"
      }
    ],
    "confidence": "media",
    "notes": "CCNL scade il 31/12/2026: a dicembre 2026 vale la tabella 1/11/2026 e non ci sono tranche future firmate; probabile trattativa di rinnovo nel 2027 (non trovato nulla). Valori livelli 2-6 e 4° letti da tabella di un'associazione territoriale (Veneto) per la parte nazionale, confermati per i livelli 1-3 da ilCCNL. ROL, permessi speciali (matrimonio, lutto, studio, visite) non verificati sul testo nazionale: lasciati vuoti/null. Una fonte divulgativa indica ferie 26 giorni lavorativi: in contrasto con il testo (160 ore/4 settimane), non adottata. Welfare e premi regionali (CCRL) esclusi."
  },
  {
    "id": "metalmeccanici-industria",
    "name": "Metalmeccanici industria",
    "full_name": "CCNL per l'industria metalmeccanica e della installazione di impianti",
    "signatories": "Federmeccanica, Assistal; Fim-Cisl, Fiom-Cgil, Uilm-Uil",
    "cnel_code": "C011",
    "validity": {
      "from": "2025-11-22",
      "to": "2028-06-30"
    },
    "last_renewal": "2025-11-22",
    "monthly_payments": 13,
    "weekly_hours": 40,
    "work_days": 5,
    "vacation_days": 20,
    "vacation_note": "Art. 10, Sez. IV Tit. III: 4 settimane per anno di servizio (settimana = 5 giorni lavorativi su settimana corta, 6 su settimana lunga). Anzianità oltre 10 e fino a 18 anni: +1 giorno; oltre 18 anni: +1 settimana (5 settimane). Il rinnovo 22/11/2025 conferma la disciplina (ADAPT). Una guida divulgativa (leggeinchiaro) sostiene che dal 2027 le maggiorazioni per anzianità diventino PAR, ma nel testo dell'ipotesi di accordo letto non ce n'è traccia: NON verificato.",
    "rol_hours": 72,
    "ex_holiday_hours": 32,
    "permits_note": "Art. 5 Sez. IV Tit. III (testo ipotesi 22/11/2025): 13 permessi annui retribuiti (PAR) di 8 ore = 104 ore, di cui 72 ex riduzione d'orario e 32 in sostituzione delle festività abolite. Settore siderurgico: 124 ore (92+32). Turnisti con 15+ turni settimanali comprendenti notte e/o sabato-domenica: +8 ore; non siderurgici con 18+ turni con notte: +4 ore dal 1/1/2027; con 21 turni: ulteriori +4 ore dal 1/1/2028. Fino a 7 PAR (prima 5) destinabili a fruizione collettiva; preavviso individuale 7 giorni (prima 10); tetto assenze contemporanee 6%; fruizione per gruppi di 2 ore (non turnisti); PAR non goduti in conto ore individuale per 24 mesi, poi liquidati. Lutti familiari: si usano i PAR individuali (entro 15 giorni dal decesso, 30 per extracomunitari).",
    "levels": [
      {
        "code": "D1",
        "name": "D1 (ex 2ª categoria)",
        "monthly_minimum": 1784.94
      },
      {
        "code": "D2",
        "name": "D2 (ex 3ª categoria)",
        "monthly_minimum": 1979.37
      },
      {
        "code": "C1",
        "name": "C1 (ex 3ª super)",
        "monthly_minimum": 2022.12
      },
      {
        "code": "C2",
        "name": "C2 (ex 4ª categoria)",
        "monthly_minimum": 2064.88
      },
      {
        "code": "C3",
        "name": "C3 (ex 5ª categoria)",
        "monthly_minimum": 2211.43
      },
      {
        "code": "B1",
        "name": "B1 (ex 5ª super)",
        "monthly_minimum": 2370.33
      },
      {
        "code": "B2",
        "name": "B2 (ex 6ª categoria)",
        "monthly_minimum": 2542.98
      },
      {
        "code": "B3",
        "name": "B3 (ex 7ª categoria)",
        "monthly_minimum": 2838.99
      },
      {
        "code": "A1",
        "name": "A1 (ex 8ª categoria Quadri)",
        "monthly_minimum": 2907.01
      }
    ],
    "minimums_valid_from": "2026-06-01",
    "minimum_steps": [
      {
        "from": "2027-06-01",
        "levels": {
          "D1": 1833.02,
          "D2": 2032.7,
          "C1": 2076.59,
          "C2": 2120.52,
          "C3": 2271.01,
          "B1": 2434.19,
          "B2": 2611.49,
          "B3": 2915.48,
          "A1": 2985.33
        }
      },
      {
        "from": "2028-06-01",
        "levels": {
          "D1": 1885.37,
          "D2": 2090.76,
          "C1": 2135.89,
          "C2": 2181.09,
          "C3": 2335.88,
          "B1": 2503.72,
          "B2": 2686.08,
          "B3": 2998.76,
          "A1": 3070.61
        }
      }
    ],
    "minimums_note": "Minimi contrattuali mensili lordi (esclusi scatti di anzianità, superminimi, elemento perequativo). Valori dal 1/6/2026 (aumento C3 +53,17 €; il verbale 16/6/2026 ha quantificato la quota IPCA, 41,01 € su 53,17 € al C3, inferiore all'incremento programmato, quindi restano i valori di tabella). Le tranche 2027 e 2028 sono gli importi minimi firmati: ogni giugno le parti verificano l'IPCA al netto degli energetici importati e, se l'adeguamento IPCA risulta superiore, i minimi sono adeguati all'importo maggiore. Elemento perequativo: 485 € annui (con la retribuzione di giugno) ai lavoratori di aziende senza contrattazione aziendale su premi/elementi collettivi e senza superminimi individuali (o con superminimo annuo inferiore, fino a concorrenza). Welfare (flexible benefits): 250 €/anno dal 2026 (per il 2026 entro febbraio). Minimi 1/6/2025 (pre-rinnovo) da D1 1.742,03 a A1 2.837,12.",
    "pension_fund": {
      "name": "Cometa",
      "employee_pct": 1.2,
      "employer_pct": 2,
      "base": "minimi contrattuali del livello di inquadramento",
      "note": "Contributo aziendale 2,2% (anziché 2%) dal 1/6/2022 per i lavoratori iscritti dopo il 5/2/2021 che hanno aderito entro i 35 anni e versano il contributo minimo. Il contributo azienda spetta solo se il lavoratore versa almeno l'1,2%. Il rinnovo 2025 non ha modificato le aliquote (ADAPT: nessun costo aggiuntivo per Cometa). Il credito welfare di 250 € è destinabile anche a Cometa."
    },
    "special_leaves": [
      {
        "key": "matrimonio",
        "label": "Congedo matrimoniale",
        "amount": 15,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "15 giorni consecutivi (di calendario), lavoratori non in prova; l'azienda integra fino al normale trattamento netto; preavviso almeno 6 giorni (Sez. IV Tit. VI art. 3, testo unico 2024).",
        "source": "ccnl"
      },
      {
        "key": "studio",
        "label": "Diritto allo studio (corsi per titolo legale QEQ livelli 3-8)",
        "amount": 150,
        "unit": "ore",
        "paid": true,
        "per": "triennio",
        "note": "Art. 8 Sez. IV Tit. VI: 150 ore triennali a carico del monte ore aziendale (7 ore annue x 3 x n. dipendenti), fruibili anche in un solo anno; 250 ore triennali per corsi di alfabetizzazione/obbligo di istruzione (QEQ 1-2); studenti universitari: +16 ore retribuite per ogni ulteriore esame dopo aver esaurito le 150 ore e superato 9 esami nel triennio.",
        "source": "ccnl"
      },
      {
        "key": "malattia_figlio",
        "label": "Permesso malattia figli fino a 4 anni",
        "amount": 3,
        "unit": "giorni",
        "paid": true,
        "per": "anno",
        "note": "Dal 1/1/2026: 3 giorni annui, indennità a carico azienda pari all'80% del normale trattamento netto; non cumulabile tra i genitori nella stessa giornata; preavviso entro 2 ore dall'inizio del turno, certificato entro 2 giorni lavorativi.",
        "source": "ccnl"
      },
      {
        "key": "visite_patologie_gravi",
        "label": "Permessi per visite/terapie (malattie oncologiche, croniche o invalidanti >= 74%)",
        "amount": 10,
        "unit": "ore",
        "paid": true,
        "per": "anno",
        "note": "Dal 1/1/2026 (L. 106/2025): 10 ore annue per visite, esami, cure frequenti; anche al genitore di figlio minorenne con tali patologie. Trattamento economico secondo L. 106/2025 (EC News cita circ. INPS 152/2025: 66,66% della retribuzione oraria) - da verificare. Previsto anche congedo non retribuito fino a 24 mesi con conservazione del posto.",
        "source": "ccnl"
      },
      {
        "key": "aspettativa_migranti",
        "label": "Aspettativa per ricongiungimento familiare (lavoratori migranti)",
        "amount": null,
        "unit": "giorni",
        "paid": false,
        "per": "triennio",
        "note": "Aziende con più di 150 dipendenti, anzianità oltre 5 anni: una volta ogni triennio, da 1 a 2 mesi non frazionabili, non retribuita, max 1% della forza dell'unità produttiva.",
        "source": "ccnl"
      }
    ],
    "sources": [
      {
        "url": "https://www.fiscoetasse.com/BusinessCenter/download/Metalmeccanici-industria-2025.pdf",
        "title": "Ipotesi di accordo rinnovo CCNL 22/11/2025 (testo)",
        "covers": "vigenza, tabella minimi 2026-2028, PAR/ROL, turnisti, malattia figli, patologie gravi, aspettativa migranti, welfare"
      },
      {
        "url": "https://www.dottrinalavoro.it/notizie-c/ccnl-metalmeccanica-industria-nuovi-minimi-tabellari-giugno-2026",
        "title": "DottrinaLavoro - nuovi minimi giugno 2026 (fonte FIM-CISL)",
        "covers": "minimi 1/6/2026, aumenti per livello, elemento perequativo 485 €"
      },
      {
        "url": "https://www.fiscoetasse.com/approfondimenti/16929-ccnl-metalmeccanici-industria-2025-novita-aumenti-e-welfare.html",
        "title": "FiscoeTasse - CCNL metalmeccanici industria 2025",
        "covers": "minimi 2026/2027/2028, verbale 16/6/2026 IPCA, welfare"
      },
      {
        "url": "https://www.ecnews.it/lavoro/rapporto-di-lavoro/diritto-sindacale/rinnovo-del-ccnl-metalmeccanica-industria/",
        "title": "EC News - Il rinnovo del CCNL Metalmeccanica industria",
        "covers": "minimi 2026-2028, clausola IPCA, nuovi permessi"
      },
      {
        "url": "https://www.crs4.it/repository/documents/trasparenza/site/personale/ccnl/ccnl_metalmeccanici_11-06-2024.pdf",
        "title": "Testo unico CCNL metalmeccanici (CCNL 5/2/2021 + verbali fino all'11/6/2024)",
        "covers": "ferie art. 10, congedo matrimoniale, diritto allo studio art. 8"
      },
      {
        "url": "https://www.adaptuniversitypress.it/wp-content/uploads/2025/12/2026_CCNL_metalmeccanici_EBOOK.pdf",
        "title": "ADAPT - Primo commento al rinnovo del 22/11/2025",
        "covers": "codice CNEL C011, ferie confermate, elemento perequativo 485 €, nessun costo aggiuntivo Cometa"
      },
      {
        "url": "https://www.cometafondo.it/faq/contribuzione/",
        "title": "Fondo Cometa - FAQ contribuzione",
        "covers": "aliquote 1,2% lavoratore / 2% azienda su minimi contrattuali"
      },
      {
        "url": "https://www.dottrinalavoro.it/notizie-c/fondo-cometa-aumenta-il-contributo-aziendale-per-gli-under-35",
        "title": "DottrinaLavoro - Cometa 2,2% under 35",
        "covers": "contributo azienda 2,2% per under 35 di nuova adesione"
      }
    ],
    "confidence": "alta",
    "notes": "Vigenza: il testo dell'ipotesi indica decorrenza 22/11/2025 e scadenza 30/6/2028 (il CCNL 5/2/2021 è rimasto in ultrattività dall'1/7/2024); EC News riporta 31/10/2028, probabilmente errato. Riserva sciolta il 23/2/2026 dopo consultazione (93,13% favorevoli, fonte ilccnl). Lutto: nessun permesso aggiuntivo oltre la legge (3 gg L. 53/2000), si possono usare i PAR. Le tranche 2027/2028 vanno riverificate a giugno per l'eventuale adeguamento IPCA superiore."
  },
  {
    "id": "metalmeccanici-pmi-confapi",
    "name": "Metalmeccanici PMI Confapi",
    "full_name": "CCNL per i lavoratori addetti alla piccola e media industria metalmeccanica e alla installazione di impianti (Unionmeccanica-Confapi)",
    "signatories": "Unionmeccanica Confapi; Fim-Cisl, Fiom-Cgil, Uilm-Uil",
    "cnel_code": "C018",
    "validity": {
      "from": "2025-01-01",
      "to": "2028-12-31"
    },
    "last_renewal": "2026-06-04",
    "monthly_payments": 13,
    "weekly_hours": 40,
    "work_days": 5,
    "vacation_days": 20,
    "vacation_note": "4 settimane (20 giorni su settimana di 5, 24 su 6); dopo 10 anni di anzianità 4 settimane + 1 giorno; dopo 18 anni 5 settimane (25 giorni). Da fonte divulgativa (leggeinchiaro, artt. 21-22-33 CCNL 26/5/2021) e sintesi MySolution ('da 4 a 5 settimane in base all'anzianità'); la guida è incoerente sulla prima soglia (10 vs 9 anni). Testo del CCNL non letto direttamente.",
    "rol_hours": 72,
    "ex_holiday_hours": 32,
    "permits_note": "Permessi annui retribuiti (PAR) 104 ore annue complessive (art. 21), comprensive delle 32 ore (4 gruppi di 8 ore) sostitutive delle ex festività L. 54/1977: la quota di 72 ore è ricavata per differenza (104-32), non dichiarata come tale dalla fonte. Fruizione collettiva o individuale con preavviso di 20 giorni; non goduti in conto ore per 24 mesi, poi pagati (art. 22). Rinnovo 4/6/2026: turnisti +4 ore PAR dal 1/1/2027 al 31/12/2028 nelle aziende con almeno 50 dipendenti per unità produttiva, esteso alle più piccole dal 1/1/2029 (EC News). Orario normale 40 ore (art. 20, fonte leggeinchiaro). Dati da fonti secondarie: confidenza media.",
    "levels": [
      {
        "code": "1",
        "name": "1° livello",
        "monthly_minimum": 1639.96
      },
      {
        "code": "2",
        "name": "2° livello",
        "monthly_minimum": 1811.11
      },
      {
        "code": "3",
        "name": "3° livello",
        "monthly_minimum": 2009.48
      },
      {
        "code": "4",
        "name": "4° livello",
        "monthly_minimum": 2096.58
      },
      {
        "code": "5",
        "name": "5° livello",
        "monthly_minimum": 2245.87
      },
      {
        "code": "6",
        "name": "6° livello",
        "monthly_minimum": 2407.97
      },
      {
        "code": "7",
        "name": "7° livello",
        "monthly_minimum": 2583.36
      },
      {
        "code": "8",
        "name": "8° livello e 8° Quadro",
        "monthly_minimum": 2809.37
      },
      {
        "code": "9",
        "name": "9° livello e 9° Quadro",
        "monthly_minimum": 3124.3
      }
    ],
    "minimums_valid_from": "2026-06-01",
    "minimum_steps": [
      {
        "from": "2027-06-01",
        "levels": {
          "1": 1672.82,
          "2": 1847.4,
          "3": 2049.75,
          "4": 2138.59,
          "5": 2290.87,
          "6": 2456.22,
          "7": 2635.12,
          "8": 2865.66,
          "9": 3186.9
        }
      },
      {
        "from": "2028-06-01",
        "levels": {
          "1": 1712.98,
          "2": 1891.75,
          "3": 2098.96,
          "4": 2189.93,
          "5": 2345.87,
          "6": 2515.19,
          "7": 2698.38,
          "8": 2934.46,
          "9": 3263.42
        }
      }
    ],
    "minimums_note": "Minimi tabellari mensili lordi (conglobati), esclusi scatti biennali (art. 41) e superminimi. Aumento a regime 200 € al 5° livello in 5 tranche: 27,90 € (1/6/2025) e 22,10 € (1/9/2025) dall'accordo ponte 24/7/2025, poi 50 € (1/6/2026), 45 € (1/6/2027), 55 € (1/6/2028); altri livelli riparametrati (1/6/2026: da +36,51 € al 1° a +69,56 € al 9°). Il verbale 17/6/2026 ha fissato i minimi dal 1/6/2026. Le tranche 2027/2028 possono essere adeguate all'IPCA-NEI effettiva solo per la parte eccedente le soglie 2,653% (2027) e 2,729% (2028) (fonte leggeinchiaro). Tabella per livello da UNA sola fonte divulgativa (leggeinchiaro, che cita volantino Fiom e comunicati Fim); 5° livello 2.245,87 € e tranche +50/45/55 € confermati da DottrinaLavoro e PMI.it. Elemento perequativo/EDR: non verificato. Welfare: dal 2028 250 €/anno.",
    "pension_fund": {
      "name": "Fondapi",
      "employee_pct": 1.2,
      "employer_pct": 2,
      "base": "retribuzione Fondapi = minimi conglobati + EDR + indennità di funzione quadri + elemento retributivo 8ª e 9ª categoria",
      "note": "Scheda Fondapi 'I destinatari e i contributi' (in vigore dal 30/10/2026): lavoratore minimo 1,20% (se sceglie un'aliquota superiore, calcolata sulla retribuzione utile TFR), azienda 2,00% dal 1/1/2020. TFR: 100% per prima occupazione dopo il 28/4/1993, 40%-100% per gli altri."
    },
    "special_leaves": [
      {
        "key": "matrimonio",
        "label": "Congedo matrimoniale",
        "amount": 15,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "15 giorni di calendario consecutivi, lavoratori non in prova; l'azienda integra fino al normale trattamento netto; preavviso almeno 10 giorni (art. 56 secondo lexplain.it, fonte divulgativa).",
        "source": "ccnl"
      },
      {
        "key": "malattia_figlio",
        "label": "Permesso malattia figli fino a 4 anni",
        "amount": 3,
        "unit": "giorni",
        "paid": true,
        "per": "anno",
        "note": "Rinnovo 4/6/2026: dal 1/1/2027 (NON ancora in vigore a dicembre 2026) 3 giorni annui per malattia dei figli fino a 4 anni, indennità a carico azienda 50% del netto, 80% dal 1/1/2028 (EC News).",
        "source": "ccnl"
      }
    ],
    "sources": [
      {
        "url": "https://leggeinchiaro.it/ccnl-metalmeccanica-confapi-pmi-tabelle-retributive/",
        "title": "Legge in Chiaro - CCNL Metalmeccanica PMI Confapi: tabelle retributive",
        "covers": "minimi per livello 1/6/2026, 2027, 2028, tranche, vigenza, CNEL C018"
      },
      {
        "url": "https://www.dottrinalavoro.it/notizie-c/ccnl-metalmeccanica-pmi-confapi-sottoscritta-lipotesi-di-rinnovo",
        "title": "DottrinaLavoro - sottoscritta l'ipotesi di rinnovo",
        "covers": "tranche 5° livello, scadenza 31/12/2028"
      },
      {
        "url": "https://www.ecnews.it/lavoro/rapporto-di-lavoro/diritto-sindacale/ccnl-metalmeccanica-pmi-confapi-le-principali-novita-del-rinnovo-del-4-giugno-2026/",
        "title": "EC News - novità del rinnovo 4/6/2026",
        "covers": "verbale 17/6/2026, PAR turnisti, malattia figli, comporto disabili, welfare"
      },
      {
        "url": "https://ilccnl.it/ccnl/metalmeccanica-pi---confapi/metalmeccanica-pi---confapi",
        "title": "ilccnl - testo consolidato Metalmeccanica P.I. Confapi",
        "covers": "decorrenza, scadenza 31/12/2028, accordo 17/6/2026, approvazione lavoratori"
      },
      {
        "url": "https://leggeinchiaro.it/ccnl-metalmeccanica-confapi-pmi-ferie-permessi-rol/",
        "title": "Legge in Chiaro - ferie, permessi e ROL Confapi",
        "covers": "ferie, PAR 104 ore, ex festività"
      },
      {
        "url": "https://leggeinchiaro.it/ccnl-metalmeccanica-confapi-pmi-orario-lavoro-straordinari/",
        "title": "Legge in Chiaro - orario di lavoro Confapi",
        "covers": "orario 40 ore (art. 20)"
      },
      {
        "url": "https://www.fondapi.it/documenti/i-destinatari-e-i-contributi",
        "title": "Fondapi - Nota informativa, scheda 'I destinatari e i contributi'",
        "covers": "aliquote 1,20% / 2,00% e base di calcolo"
      },
      {
        "url": "https://www.lexplain.it/congedo-matrimoniale-ccnl-metalmeccanici-confapi-come-funziona-quanto-spetta-e-come-richiederlo/",
        "title": "Lexplain - congedo matrimoniale Confapi",
        "covers": "congedo matrimoniale 15 giorni"
      }
    ],
    "confidence": "media",
    "notes": "Testo integrale del rinnovo 4/6/2026 e del CCNL 26/5/2021 non letto direttamente: la tabella minimi per livello viene da una sola fonte divulgativa, coerente con le altre fonti sul 5° livello. Vigenza economica del rinnovo 1/1/2025-31/12/2028 (leggeinchiaro); DottrinaLavoro indica decorrenza dal 4/6/2026 per la parte normativa. Approvazione dei lavoratori comunicata il 24/7/2026. Diritto allo studio: probabile 150 ore/triennio come nell'industria, ma NON verificato per Confapi (omesso). Lutto: nessun dato CCNL verificato."
  },
  {
    "id": "multiservizi",
    "name": "Multiservizi / imprese di pulizia e servizi integrati",
    "full_name": "CCNL per i dipendenti da imprese esercenti servizi di pulizia e servizi integrati/multiservizi",
    "signatories": "Rinnovo 2025: AGCI Servizi, Confcooperative Lavoro e Servizi, Legacoop Produzione e Servizi, Unionservizi-Confapi; Filcams-CGIL, Fisascat-CISL, Uiltrasporti-UIL (ANIP-Confindustria firmataria del CCNL 2021 ma non del rinnovo 2025)",
    "cnel_code": "K511",
    "validity": {
      "from": "2025-06-01",
      "to": "2028-12-31"
    },
    "last_renewal": "2025-08-06",
    "monthly_payments": 14,
    "weekly_hours": 40,
    "work_days": 5,
    "vacation_days": 22,
    "vacation_note": "22 giorni lavorativi con settimana su 5 giorni, 26 giorni con settimana su 6 giorni (dopo 12 mesi di anzianità; il primo anno matura pro rata). Fonte: sintesi USB del CCNL 2008-2011 e leggeinchiaro (dati coerenti); testo vigente non letto.",
    "rol_hours": 40,
    "ex_holiday_hours": null,
    "permits_note": "Riduzione orario: 40 ore annue (art. 43 'Ferie e riduzione orario di lavoro', testo ipotesi rinnovo 19/12/2007 e sintesi USB 2008), di norma come giornate di riposo. ATTENZIONE: leggeinchiaro (2026) afferma invece che i ROL 'non sono previsti': dato da verificare sul testo vigente. Ex festività: le fonti lette non indicano un monte ore annuo di permessi; leggeinchiaro riferisce che le 4 festività soppresse, se lavorate, danno diritto a riposo compensativo/pagamento (art. 41): ex_holiday_hours = null.",
    "levels": [
      {
        "code": "Q",
        "name": "Quadro (parametro 220)",
        "monthly_minimum": 2337.11
      },
      {
        "code": "7",
        "name": "7° livello (parametro 201)",
        "monthly_minimum": 2182.11
      },
      {
        "code": "6",
        "name": "6° livello (parametro 174)",
        "monthly_minimum": 1954.56
      },
      {
        "code": "5",
        "name": "5° livello (parametro 140)",
        "monthly_minimum": 1670.94
      },
      {
        "code": "4",
        "name": "4° livello (parametro 128)",
        "monthly_minimum": 1572.03
      },
      {
        "code": "3",
        "name": "3° livello (parametro 118)",
        "monthly_minimum": 1488.38
      },
      {
        "code": "2",
        "name": "2° livello (parametro 109)",
        "monthly_minimum": 1413.5
      },
      {
        "code": "1",
        "name": "1° livello (parametro 100)",
        "monthly_minimum": 1338.83
      }
    ],
    "minimums_valid_from": "2026-10-01",
    "minimum_steps": [
      {
        "from": "2027-05-01",
        "levels": {
          "1": 1366.35,
          "2": 1443.5,
          "3": 1520.86,
          "4": 1607.26,
          "5": 1709.47,
          "6": 2002.45,
          "7": 2237.43,
          "Q": 2397.66
        }
      },
      {
        "from": "2027-12-01",
        "levels": {
          "1": 1384.7,
          "2": 1463.5,
          "3": 1542.51,
          "4": 1630.75,
          "5": 1735.16,
          "6": 2034.38,
          "7": 2274.31,
          "Q": 2438.03
        }
      },
      {
        "from": "2028-07-01",
        "levels": {
          "1": 1407.64,
          "2": 1488.5,
          "3": 1569.57,
          "4": 1660.11,
          "5": 1767.27,
          "6": 2074.29,
          "7": 2320.41,
          "Q": 2488.49
        }
      },
      {
        "from": "2028-10-01",
        "levels": {
          "1": 1425.99,
          "2": 1508.5,
          "3": 1591.22,
          "4": 1683.6,
          "5": 1792.96,
          "6": 2106.22,
          "7": 2357.29,
          "Q": 2528.86
        }
      },
      {
        "from": "2029-03-01",
        "levels": {
          "1": 1435.16,
          "2": 1518.5,
          "3": 1602.05,
          "4": 1695.34,
          "5": 1805.8,
          "6": 2122.18,
          "7": 2375.73,
          "Q": 2549.04
        }
      }
    ],
    "minimums_note": "Nell’app i minimi includono già contingenza ed EDR (10.33 €). Nota della fonte: Retribuzione TABELLARE mensile lorda (tranche 1/10/2026 dell'accordo integrativo 6/8/2025, art. 73). ESCLUSA l'indennità di contingenza, che si aggiunge per formare la 'retribuzione base': Q e 7° 532,06; 6° 524,77; 5° 518,53; 4° 517,50; 3° 515,42; 2° 513,96; 1° 512,71 €/mese (es. 2° livello: 889,21 + 513,96 = 1.403,17). EDR 10,33 €/mese per tutti i livelli, escluso. Aumento complessivo 2° livello: 215 € in 8 tranche (7/2025, 5/2026, 10/2026, 5/2027, 12/2027, 7/2028, 10/2028, 3/2029). Nel documento trascritto (fiscoetasse) ci sono refusi: 6° liv. 12/2027 stampato 1.499,23, 7° liv. 7/2028 1.773,02, 5° liv. 7/2028 1.233,41, 3° liv. 7/2028 1.043,32, Q 3/2029 2.005,55; qui sono riportati i valori coerenti con gli aumenti della tabella art. 73 e con le colonne 'retribuzione base' e le tranche successive (es. Q 3/2029: 2.538,71 - 532,06 = 2.006,65).",
    "pension_fund": {
      "name": "Previambiente (aziende FISE/ANIP), Fondapi (Confapi), fondo cooperativo (Cooperlavoro, oggi Previdenza Cooperativa)",
      "employee_pct": 1,
      "employer_pct": 1,
      "base": "minimo tabellare + indennità di contingenza alla data dell'1/1/2001",
      "note": "Art. 54 del testo 2007 e scheda Laborfonds (CCNL multiservizi): 1% azienda + 1% lavoratore su minimo tabellare e contingenza all'1/1/2001, più TFR. Fondo in base all'associazione datoriale; ilccnl elenca Fondapi per questo CCNL. Eventuali modifiche del rinnovo 2021/2025 non verificate."
    },
    "special_leaves": [
      {
        "key": "matrimonio",
        "label": "Congedo matrimoniale",
        "amount": 15,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "15 giorni lavorativi (sic, sintesi USB CCNL 2008) con decorrenza della retribuzione; dato non verificato sul testo vigente",
        "source": "ccnl"
      },
      {
        "key": "lutto",
        "label": "Permesso per lutto",
        "amount": 3,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "3 giorni per decesso familiare, elevati a 5 (di cui solo 3 retribuiti) se l'evento è fuori provincia (sintesi USB 2008)",
        "source": "ccnl"
      },
      {
        "key": "esami",
        "label": "Permessi per esami",
        "amount": 2,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "2 giorni per ciascun esame universitario; 5/8/10 giorni per conseguimento licenza elementare/media/diploma superiore (sintesi USB 2008)",
        "source": "ccnl"
      },
      {
        "key": "studio",
        "label": "Diritto allo studio",
        "amount": 150,
        "unit": "ore",
        "paid": true,
        "per": "triennio",
        "note": "150 ore pro capite per triennio, usufruibili anche in un solo anno (sintesi USB 2008)",
        "source": "ccnl"
      },
      {
        "key": "nascita",
        "label": "Permesso nascita figli",
        "amount": 1,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "1 giorno (sintesi USB 2008; ora superato dal congedo di paternità obbligatorio di legge)",
        "source": "ccnl"
      }
    ],
    "sources": [
      {
        "url": "https://www.fiscoetasse.com/BusinessCenter/download/Pulizia-e-multiservizi-CNEL-K56-ago25.pdf",
        "title": "Accordo integrativo 6/8/2025 - tabelle aumenti art. 73 e minimi per tranche",
        "covers": "firmatari, tabelle minimi 2025-2029, contingenza, EDR"
      },
      {
        "url": "https://ilccnl.it/ccnl/multiservizi---servizi-di-pulizia/multiservizi---servizi-di-pulizia",
        "title": "ilccnl - testo consolidato Multiservizi",
        "covers": "codice CNEL K511, firmatari 2021 e 2025, decorrenze"
      },
      {
        "url": "https://leggeinchiaro.it/ccnl-pulizie-multiservizi-ferie-permessi-rol/",
        "title": "Leggeinchiaro - Pulizie multiservizi ferie permessi ROL",
        "covers": "ferie 22/26 gg, orario 40h, ex festività, ANIP non firmataria"
      },
      {
        "url": "https://www.lavoro.gov.it/sites/default/files/archivio-doc-pregressi/AreaLavoro_tutela/CCNLpuliziemultiservizi2007_12_19.pdf",
        "title": "Ipotesi rinnovo CCNL pulizie/multiservizi 19/12/2007 (Ministero del Lavoro)",
        "covers": "riduzione orario 40 ore, previdenza complementare art. 54"
      },
      {
        "url": "https://www.usb.it/fileadmin/archivio/nazionale/20080130_vol_contratto_multiservizi_bn.pdf",
        "title": "USB - Sintesi contratto multiservizi 2008",
        "covers": "ferie, ROL, matrimonio, lutto, studio"
      },
      {
        "url": "https://www.laborfonds.it/images/pdf/contratti-collettivi/IT_CCNL_AZIENDEDISERVIZI.pdf",
        "title": "Laborfonds - schede contributive CCNL aziende di servizi",
        "covers": "contribuzione 1%+1% CCNL multiservizi"
      }
    ],
    "confidence": "media",
    "notes": "Minimi verificati sul testo dell'accordo 6/8/2025 (trascrizione fiscoetasse con refusi, corretti per coerenza aritmetica come spiegato in minimums_note). Le parti normative (ferie, ROL, permessi, fondo) provengono da testi 2007/2008 e da leggeinchiaro: il testo consolidato vigente non è stato letto; c'è contrasto sulle 40 ore di riduzione orario (presenti nel testo 2007, 'non previste' per leggeinchiaro). Il codice CNEL è K511 secondo ilccnl (il file fiscoetasse riporta 'K51'/'K56'). Non va confuso con i CCNL multiservizi di Conflavoro/Confsal o con il CCNL pulizie artigianato."
  },
  {
    "id": "sanita-privata-aiop",
    "name": "Sanità privata AIOP (personale non medico)",
    "full_name": "CCNL per il personale dipendente non medico delle strutture sanitarie associate AIOP/ARIS (ospedalità privata)",
    "signatories": "AIOP, ARIS; FP-Cgil, CISL-FP, UIL-FPL (adesione Cisal Sanità 15/6/2021)",
    "cnel_code": null,
    "validity": {
      "from": "2016-01-01",
      "to": "2018-12-31"
    },
    "last_renewal": "2020-10-08",
    "monthly_payments": 13,
    "weekly_hours": 36,
    "work_days": 6,
    "vacation_days": 30,
    "vacation_note": "Art. 32: 30 giorni lavorativi per anno solare; se l'orario non è su 6 giorni si computano su giornate di 6 ore (180 ore annue, pari a 25 giorni con 36 ore su 5 giorni da 7,2 h – conversione aritmetica). Garantiti a richiesta 15 giorni consecutivi tra 15/6 e 15/9.",
    "rol_hours": null,
    "ex_holiday_hours": null,
    "permits_note": "Festività soppresse (art. 32): 4 giornate di ferie aggiuntive da fruire entro l'anno (computabili a 6 ore = 24 ore, conversione non confermata dalla fonte). Non risulta un ROL separato (non verificato). Orario art. 18: 36 ore per le posizioni da A a DS3 (esclusa D4); 38 ore per D4 e altri dipendenti; di norma su 6 giorni, su 5 se l'organizzazione lo consente.",
    "levels": [
      {
        "code": "A",
        "name": "A (operai)",
        "monthly_minimum": 1467.45
      },
      {
        "code": "A1",
        "name": "A1",
        "monthly_minimum": 1506.44
      },
      {
        "code": "A2",
        "name": "A2",
        "monthly_minimum": 1544.35
      },
      {
        "code": "A3",
        "name": "A3",
        "monthly_minimum": 1566.67
      },
      {
        "code": "A4",
        "name": "A4",
        "monthly_minimum": 1592.19
      },
      {
        "code": "B",
        "name": "B (impiegati d'ordine, operai specializzati)",
        "monthly_minimum": 1579.86
      },
      {
        "code": "B1",
        "name": "B1",
        "monthly_minimum": 1624.54
      },
      {
        "code": "B2",
        "name": "B2",
        "monthly_minimum": 1669.36
      },
      {
        "code": "B3",
        "name": "B3",
        "monthly_minimum": 1697.76
      },
      {
        "code": "B4",
        "name": "B4",
        "monthly_minimum": 1733.54
      },
      {
        "code": "C",
        "name": "C (impiegati di concetto)",
        "monthly_minimum": 1803.61
      },
      {
        "code": "C1",
        "name": "C1",
        "monthly_minimum": 1857.14
      },
      {
        "code": "C2",
        "name": "C2",
        "monthly_minimum": 1921.25
      },
      {
        "code": "C3",
        "name": "C3",
        "monthly_minimum": 1984.1
      },
      {
        "code": "C4",
        "name": "C4",
        "monthly_minimum": 2076.38
      },
      {
        "code": "D",
        "name": "D (infermieri, tecnici sanitari)",
        "monthly_minimum": 1953.87
      },
      {
        "code": "D1",
        "name": "D1",
        "monthly_minimum": 2022.94
      },
      {
        "code": "D2",
        "name": "D2",
        "monthly_minimum": 2084.77
      },
      {
        "code": "D3",
        "name": "D3",
        "monthly_minimum": 2147.12
      },
      {
        "code": "D4",
        "name": "D4",
        "monthly_minimum": 2209.98
      },
      {
        "code": "DS",
        "name": "DS (coordinatori, caposala)",
        "monthly_minimum": 2101.08
      },
      {
        "code": "DS1",
        "name": "DS1",
        "monthly_minimum": 2180.26
      },
      {
        "code": "DS2",
        "name": "DS2",
        "monthly_minimum": 2261.56
      },
      {
        "code": "DS3",
        "name": "DS3",
        "monthly_minimum": 2345.38
      },
      {
        "code": "DS4",
        "name": "DS4",
        "monthly_minimum": 2418.05
      },
      {
        "code": "E",
        "name": "E",
        "monthly_minimum": 2410.22
      },
      {
        "code": "E1",
        "name": "E1",
        "monthly_minimum": 2936.33
      },
      {
        "code": "E2",
        "name": "E2",
        "monthly_minimum": 3554.39
      }
    ],
    "minimums_valid_from": "2020-07-01",
    "minimum_steps": null,
    "minimums_note": "Stipendio mensile lordo totale per posizione economica dalla tabella in vigore dal 1/7/2020 (CCNL 8/10/2020), 13 mensilità; divisore orario 156 (36h) o 165 (38h), giornaliero 26. Le fonti non scompongono il valore in minimo stipendiale ed eventuali elementi aggiuntivi. Esclusi anzianità e indennità. Il CCNL è in ultrattività: a dicembre 2026 AIOP/ARIS non hanno firmato alcun rinnovo (conciliazione fallita febbraio 2026, mobilitazioni a novembre-dicembre 2026), quindi gli importi 2020 restano quelli contrattuali. Una guida divulgativa cita 'accordi ponte 2023-2025' con aumenti, ma non è stato trovato alcun riscontro: non considerati.",
    "pension_fund": null,
    "special_leaves": [
      {
        "key": "matrimonio",
        "label": "Congedo matrimoniale",
        "amount": 15,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "15 giorni di calendario entro 45 giorni dal matrimonio (art. 34, fonte divulgativa)",
        "source": "ccnl"
      },
      {
        "key": "lutto",
        "label": "Lutto",
        "amount": 5,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "5 giorni di calendario per coniuge/convivente, genitori, figli, fratelli, parenti e affini entro il 2° grado (art. 34, fonte divulgativa)",
        "source": "ccnl"
      },
      {
        "key": "visite_mediche",
        "label": "Visite ed esami (prenotati tramite CUP)",
        "amount": 12,
        "unit": "ore",
        "paid": true,
        "per": "anno",
        "note": "2 permessi l'anno, massimo 12 ore complessive (art. 34, fonte divulgativa)",
        "source": "ccnl"
      },
      {
        "key": "motivi_personali",
        "label": "Permessi per motivi personali/familiari",
        "amount": 18,
        "unit": "ore",
        "paid": true,
        "per": "anno",
        "note": "fino a 18 ore l'anno se concessi dalla struttura (art. 34, fonte divulgativa)",
        "source": "ccnl"
      }
    ],
    "sources": [
      {
        "url": "https://www.lexplain.it/tabelle-retributive-ccnl-case-di-cura-aiop-e-aris-personale-non-medico/",
        "title": "Lexplain – Tabelle retributive CCNL case di cura AIOP/ARIS personale non medico",
        "covers": "tabella completa da luglio 2020, 13 mensilità, divisori"
      },
      {
        "url": "https://ilccnl.it/ccnl/case-di-cura-private---personale-non-medico/case-di-cura-private---personale-non-medico---aiop/tabelleretributive",
        "title": "ilCCNL – Tabella AIOP non medici in vigore dal 01/07/2020",
        "covers": "conferma livelli A-A3"
      },
      {
        "url": "https://ilccnl.it/contratto/ccnl/case-di-cura-private---personale-non-medico---aiop",
        "title": "ilCCNL – CCNL Case di cura private personale non medico AIOP",
        "covers": "vigenza 2016-2018, firmatari, orario art. 18, ferie art. 32, tredicesima art. 66"
      },
      {
        "url": "https://leggeinchiaro.it/ccnl-sanita-privata-aiop-aris-ferie-festivita-permessi/",
        "title": "Leggeinchiaro – Sanità privata AIOP/ARIS ferie, festività, permessi",
        "covers": "festività soppresse, permessi art. 34"
      },
      {
        "url": "https://www.fpcgil.it/wp-content/uploads/2026/02/2026_02_12_Resoconto-Tentativo-Conciliazione-San-Privata-e-RSA.pdf",
        "title": "FP Cgil – Resoconto tentativo di conciliazione 12/2/2026",
        "covers": "stallo rinnovo (da snippet di ricerca)"
      },
      {
        "url": "https://www.quotidianosanita.it/?p=155679",
        "title": "Quotidiano Sanità – Acop pronta al tavolo, Aiop e Aris aprano la trattativa (dic. 2026)",
        "covers": "stato rinnovo dicembre 2026 (da snippet di ricerca)"
      }
    ],
    "confidence": "media",
    "notes": "Tabelle da Lexplain, confermate da ilCCNL per i livelli A-A3; non verificate sul PDF ufficiale. Il dato Don Gnocchi (A 1.316,27) ha struttura diversa (minimo stipendiale + elemento aggiuntivo) e non è stato usato. Ex festività e ROL non convertiti in ore. Previdenza complementare non verificata. Il CCNL RSA AIOP e i CCNL Unimpresa/Confail per la sanità privata sono contratti diversi, non considerati."
  },
  {
    "id": "studi-professionali",
    "name": "Studi professionali (Confprofessioni)",
    "full_name": "CCNL per i dipendenti degli studi professionali",
    "signatories": "Confprofessioni; Filcams-Cgil, Fisascat-Cisl, Uiltucs",
    "cnel_code": null,
    "validity": {
      "from": "2024-02-16",
      "to": "2027-02-15"
    },
    "last_renewal": "2024-02-16",
    "monthly_payments": 14,
    "weekly_hours": 40,
    "work_days": 5,
    "vacation_days": 22,
    "vacation_note": "22 giorni lavorativi con settimana di 5 giorni; 26 con settimana di 6 giorni (fonte divulgativa, art. 100 e ss.).",
    "rol_hours": 40,
    "ex_holiday_hours": 32,
    "permits_note": "ROL (art. 91 secondo Leggeinchiaro): 40 ore annue con settimana di 5 giorni, 66 ore con settimana di 6 giorni; maturazione progressiva per i neoassunti confermata dal CCNL 2024 (entità non verificata). Ex festività: 32 ore (4 giorni). Dati da fonte divulgativa, non verificati sul testo.",
    "levels": [
      {
        "code": "Q",
        "name": "Quadri",
        "monthly_minimum": 2436.76
      },
      {
        "code": "1",
        "name": "1° livello",
        "monthly_minimum": 2156.38
      },
      {
        "code": "2",
        "name": "2° livello",
        "monthly_minimum": 1878.26
      },
      {
        "code": "3S",
        "name": "3° super",
        "monthly_minimum": 1742.2
      },
      {
        "code": "3",
        "name": "3° livello",
        "monthly_minimum": 1726.37
      },
      {
        "code": "4S",
        "name": "4° super",
        "monthly_minimum": 1674.1
      },
      {
        "code": "4",
        "name": "4° livello",
        "monthly_minimum": 1614.12
      },
      {
        "code": "5",
        "name": "5° livello",
        "monthly_minimum": 1502.19
      }
    ],
    "minimums_valid_from": "2026-12-01",
    "minimum_steps": null,
    "minimums_note": "Minimo tabellare mensile lordo (contingenza ed EDR conglobati), 14 mensilità, dopo l'ultima tranche del CCNL 16/2/2024 (1/12/2026, +20 € al 3° livello; tranche precedenti 1/3/2024, 1/10/2024, 1/10/2025). Esclusi scatti triennali (20-30 €) e 'elemento di allineamento' per livelli 1 (42,35), 2 (102,53), 3S (110,40) per ex Confedertecnica assunti prima dell'1/7/2004. Il 4/12/2026 è stata firmata un'ipotesi di rinnovo (vigenza 31/12/2026–31/12/2029, +201 € a regime al 3° livello in 4 tranche marzo 2027, novembre 2027, marzo 2028, novembre 2028): importi per livello non ancora disponibili e ipotesi soggetta a consultazione, quindi non inseriti in minimum_steps.",
    "pension_fund": {
      "name": "Fon.Te.",
      "employee_pct": 0.55,
      "employer_pct": 1.55,
      "base": "retribuzione utile al calcolo del TFR",
      "note": "Dal 1/10/2010 il fondo di riferimento è Fon.Te. (ex Previprof confluito, accordo 22/7/2010). Aliquote da scheda Pensplan; TFR 50% o 100% (100% per prima occupazione dopo il 28/4/1993)."
    },
    "special_leaves": [
      {
        "key": "matrimonio",
        "label": "Congedo matrimoniale",
        "amount": 15,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "giorni di calendario (art. 102, fonte divulgativa)",
        "source": "ccnl"
      },
      {
        "key": "lutto",
        "label": "Lutto",
        "amount": 3,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "3 giorni lavorativi per decesso di familiari fino al 3° grado, entro 7 giorni (art. 102, fonte divulgativa)",
        "source": "ccnl"
      },
      {
        "key": "nascita",
        "label": "Nascita figlio",
        "amount": 3,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "3 giorni lavorativi (art. 102, fonte divulgativa; rapporto con il congedo di paternità di legge non verificato)",
        "source": "ccnl"
      },
      {
        "key": "studio",
        "label": "Permessi per studio",
        "amount": 40,
        "unit": "ore",
        "paid": true,
        "per": "anno",
        "note": "fino a 40 ore annue, non più di un dipendente per volta (art. 109, fonte divulgativa)",
        "source": "ccnl"
      },
      {
        "key": "esami",
        "label": "Esami universitari",
        "amount": 3,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "giorno della prova + 2 giorni lavorativi precedenti (art. 109, fonte divulgativa)",
        "source": "ccnl"
      }
    ],
    "sources": [
      {
        "url": "https://leggeinchiaro.it/ccnl-studi-professionali-tabelle-retributive/",
        "title": "Leggeinchiaro – CCNL Studi professionali tabelle retributive",
        "covers": "minimi per tranche 2024-2026, 14 mensilità, elemento di allineamento, scatti"
      },
      {
        "url": "https://www.lexplain.it/tabelle-retributive-ccnl-studi-professionali-2024-2026/",
        "title": "Lexplain – Tabelle CCNL studi professionali 2024-2026",
        "covers": "minimi per livello e decorrenze (conferma)"
      },
      {
        "url": "https://ilccnl.it/ccnl/studi-professionali/studi-professionali-dal-010704/tabelleretributive",
        "title": "ilCCNL – Tabella studi professionali dal 01/12/2026",
        "covers": "Q, 1, 2, 3S dal 1/12/2026"
      },
      {
        "url": "https://www.businessonline.it/news/ccnl-studi-professionali-2026-firmato-aumenti-stipendi-arretrati-tempi-pagamenti-modifiche-welfare-maternit-e-praticantato_n89598.html",
        "title": "BusinessOnline – Ipotesi rinnovo 4/12/2026",
        "covers": "nuovo rinnovo, tranche 2027-2028, vigenza"
      },
      {
        "url": "https://leggeinchiaro.it/ccnl-studi-professionali-ferie-permessi-rol/",
        "title": "Leggeinchiaro – Studi professionali ferie, permessi, ROL",
        "covers": "ferie, ROL, ex festività, permessi speciali"
      },
      {
        "url": "https://pensplan.com/wp-content/uploads/2024/06/Studi_professionali.pdf",
        "title": "Pensplan – Studi professionali: storico contributivo",
        "covers": "Fon.Te. 1,55%/0,55%"
      }
    ],
    "confidence": "media",
    "notes": "Minimi concordi su tre fonti secondarie (differenze di 1 centesimo sul 1° livello: Lexplain 2.156,37, Leggeinchiaro/ilCCNL 2.156,38; una ricerca citava 1.878,32 e 1.742,30 per 2° e 3S ma le pagine lette riportano 1.878,26 e 1.742,20). Scadenza incerta tra le fonti (15/2/2027 ilCCNL/IPSOA, 28/2/2027 altre). Ferie, ROL, permessi solo da fonte divulgativa: da verificare sul testo CCNL (artt. 91, 100-109). Codice CNEL non verificato."
  },
  {
    "id": "telecomunicazioni",
    "name": "Telecomunicazioni (Asstel)",
    "full_name": "CCNL per il personale dipendente da imprese esercenti servizi di telecomunicazione",
    "signatories": "Asstel (Assotelecomunicazioni); Slc-Cgil, Fistel-Cisl, Uilcom-Uil",
    "cnel_code": "K411",
    "validity": {
      "from": "2023-01-01",
      "to": "2028-12-31"
    },
    "last_renewal": "2025-11-11",
    "monthly_payments": 13,
    "weekly_hours": 40,
    "work_days": 5,
    "vacation_days": 20,
    "vacation_note": "Art. 31: 4 settimane annue = 24 giorni lavorativi su settimana di 6 giorni; con settimana di 5 giorni ogni giorno vale 1,2, quindi 20 giornate effettive. Oltre 10 anni di anzianità: 1 giorno in più (fonte divulgativa).",
    "rol_hours": 72,
    "ex_holiday_hours": 32,
    "permits_note": "Art. 26 c. 9: riduzione orario 72 ore annue (permessi in gruppi di almeno 2 ore), più 8 ore per turnisti su 15+ turni settimanali con notte e/o sabato-domenica. Art. 28 c. 5: 4 giorni di permesso retribuito per ex festività religiose (32 ore = 4 x 8h su orario 40h/5gg). Il 4 novembre è pagato come festività cadente di domenica. Dal rinnovo 2025 nuova festività di San Francesco (4 ottobre). Non fruiti: conto ore individuale per ulteriori 18 mesi. Riduzione non applicata a chi ha già orari inferiori a 40 ore.",
    "levels": [
      {
        "code": "Q",
        "name": "Quadri (D1)",
        "monthly_minimum": 2611.59
      },
      {
        "code": "7",
        "name": "7° livello (C4)",
        "monthly_minimum": 2611.59
      },
      {
        "code": "6",
        "name": "6° livello (C3)",
        "monthly_minimum": 2378.51
      },
      {
        "code": "5S",
        "name": "5° super (C2)",
        "monthly_minimum": 2108.93
      },
      {
        "code": "5",
        "name": "5° livello (C1)",
        "monthly_minimum": 2038.73
      },
      {
        "code": "4",
        "name": "4° livello (B2)",
        "monthly_minimum": 1887.02
      },
      {
        "code": "3",
        "name": "3° livello (B1)",
        "monthly_minimum": 1743.34
      },
      {
        "code": "2",
        "name": "2° livello (A2)",
        "monthly_minimum": 1596.04
      },
      {
        "code": "1",
        "name": "1° livello (A1)",
        "monthly_minimum": 1429.8
      }
    ],
    "minimums_valid_from": "2026-12-01",
    "minimum_steps": [
      {
        "from": "2027-07-01",
        "levels": {
          "1": 1459.92,
          "2": 1631.58,
          "3": 1783.7,
          "4": 1932.1,
          "5": 2088.73,
          "6": 2439.58,
          "7": 2680.26,
          "Q": 2680.26,
          "5S": 2161.26
        }
      },
      {
        "from": "2028-12-01",
        "levels": {
          "1": 1518.96,
          "2": 1701.25,
          "3": 1862.81,
          "4": 2020.45,
          "5": 2186.73,
          "6": 2559.28,
          "7": 2814.86,
          "Q": 2814.86,
          "5S": 2263.82
        }
      }
    ],
    "minimums_note": "TEM mensile lordo conglobato (minimi + ex contingenza + EDR + Elemento Retributivo di Settore), settore Telecomunicazioni. Calcolato: retribuzione contrattuale al 31/12/2025 (tabella dell'accordo) + incrementi TEM dal 1/1/2026 e dal 1/12/2026; i valori finali al 1/12/2028 coincidono con il riepilogo dell'accordo (il 2° livello risulta 1.701,24 sommando le tranche, l'accordo riporta 1.701,25: usato il valore dell'accordo). Valori 1/1/2026 (prima tranche): Q/7 2.542,92; 6 2.317,44; 5S 2.056,60; 5 1.988,73; 4 1.841,94; 3 1.702,98; 2 1.560,50; 1 1.399,68. Esclusi: elemento retributivo 7° livello 59,39 €, indennità di funzione Quadri 98,13 € (comprensiva del precedente), scatti. La parte speciale CRM/BPO (call center) ha tranche diverse (+288 € a regime al 5°: apr 2026, dic 2026, dic 2027, lug 2028, dic 2028) e non è riportata qui. Nuovo sistema di classificazione per aree/fasce in fase sperimentale (tra parentesi le corrispondenze).",
    "pension_fund": {
      "name": "Telemaco",
      "employee_pct": 1,
      "employer_pct": 1.6,
      "base": "retribuzione assunta a base del calcolo del TFR",
      "note": "Contributo azienda elevato all'1,6% dal 1/1/2026 (accordo 11/11/2025); contributo minimo lavoratore 1% della retribuzione secondo il sito del fondo; TFR 100% per prima occupazione dopo il 28/4/1993. Dal 1/7/2026 adesione automatica dei neoassunti (sito Telemaco)."
    },
    "special_leaves": [
      {
        "key": "matrimonio",
        "label": "Congedo matrimoniale",
        "amount": 15,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "15 giorni consecutivi, di norma entro 30 giorni dal matrimonio, non computabili nelle ferie; anche unioni civili (art. 32)",
        "source": "ccnl"
      },
      {
        "key": "lutto_infermita",
        "label": "Decesso/grave infermità familiari o ricovero figlio",
        "amount": 3,
        "unit": "giorni",
        "paid": true,
        "per": "anno",
        "note": "art. 32 c. 4: 3 giorni lavorativi/anno (L. 53/2000), esteso al ricovero del figlio minore di 18 anni (prima 14)",
        "source": "ccnl"
      },
      {
        "key": "bes",
        "label": "Assistenza figli con bisogni educativi speciali",
        "amount": 125,
        "unit": "ore",
        "paid": false,
        "per": "anno",
        "note": "permessi a recupero estesi a 125 ore dal rinnovo 2025 (periodicità non verificata)",
        "source": "ccnl"
      }
    ],
    "sources": [
      {
        "url": "https://www.fiscoetasse.com/BusinessCenter/download/Telecomunicazioni-CNEL-K411-2026.pdf",
        "title": "Testo accordo di rinnovo CCNL TLC 11/11/2025 (CNEL K411)",
        "covers": "vigenza, art. 26 riduzione orario, art. 28 ex festività, art. 32 permessi, tabelle incrementi TEM e riepilogo, Telemaco 1,6%"
      },
      {
        "url": "https://www.uilfpc.it/wp-content/uploads/2025/11/20251112-Comunicato-unitario__RINNOVO-CCNL-TELECOMUNICAZIONI_.pdf",
        "title": "Comunicato unitario Slc-Fistel-Uilcom 12/11/2025",
        "covers": "tranche, Telemaco, permessi, novità"
      },
      {
        "url": "https://leggeinchiaro.it/ccnl-telecomunicazioni-tabelle-retributive-2026/",
        "title": "Leggeinchiaro – CCNL TLC tabelle 2026",
        "covers": "conferma TEM dal 1/1/2026, 13 mensilità"
      },
      {
        "url": "https://leggeinchiaro.it/ccnl-telecomunicazioni-ferie-festivita-permessi/",
        "title": "Leggeinchiaro – CCNL TLC ferie, festività, permessi",
        "covers": "ferie art. 31"
      },
      {
        "url": "https://www.fondotelemaco.it/contribuzione/",
        "title": "Fondo Telemaco – Contribuzione",
        "covers": "1% lavoratore, 1,6% azienda"
      }
    ],
    "confidence": "alta",
    "notes": "Minimi calcolati dal testo dell'accordo (tabelle ufficiali), verificati contro i totali a regime. Ipotesi 11/11/2025 confermata (scioglimento riserva 11/12/2025; validazione 79,47%). Accordo valido per i trienni 2023-2025 e 2026-2028; il 'from' 2023-01-01 riflette il triennio, il testo dice che decorre dalla stipula salvo singoli istituti. Ferie: il giorno aggiuntivo oltre 10 anni deriva da fonte divulgativa. Monthly payments 13 (nessuna quattordicesima) secondo Leggeinchiaro."
  },
  {
    "id": "tessile-abbigliamento",
    "name": "Tessile-abbigliamento-moda industria",
    "full_name": "CCNL per le imprese e i lavoratori del settore Tessile Abbigliamento Moda (industria)",
    "signatories": "SMI - Sistema Moda Italia (Confindustria Moda); Filctem-Cgil, Femca-Cisl, Uiltec-Uil",
    "cnel_code": "D014",
    "validity": {
      "from": "2024-04-01",
      "to": "2027-03-31"
    },
    "last_renewal": "2025-05-06",
    "monthly_payments": 13,
    "weekly_hours": 40,
    "work_days": 5,
    "vacation_days": 20,
    "vacation_note": "4 settimane annue (= 20 giorni su settimana di 5 giorni). Aumenti con anzianità: intermedi +1 giorno lavorativo oltre 12 fino a 20 anni, +1 settimana oltre 20 anni; impiegati +1 giorno oltre 10 fino a 18 anni, +1 settimana oltre 18 anni.",
    "rol_hours": 56,
    "ex_holiday_hours": 32,
    "permits_note": "Riduzione orario (art. 33 p.1.1, testo 2017): 56 ore annue per i lavoratori giornalieri; 52 ore per addetti a squadre (turni) art. 38 c.4, più ulteriori 8 ore se su turno notturno per almeno 50 notti/anno. Nelle riduzioni confluiscono i compensi per festività 4 novembre (e 15 agosto se coincidente con sabato/domenica). Ex festività: 4 giornate da 8 ore su 5 giorni (32 ore) o 5 da 6 ore su 6 giorni (30 ore). Il rinnovo 2024 ha eliminato la non maturazione delle riduzioni durante maternità e servizio militare. Una fonte divulgativa (dipendenti.it) indica 40 ore di ex festività: in contrasto con il testo, non adottato.",
    "levels": [
      {
        "code": "8",
        "name": "8° livello (quadri)",
        "monthly_minimum": 2457.72
      },
      {
        "code": "7",
        "name": "7° livello",
        "monthly_minimum": 2318.5
      },
      {
        "code": "6",
        "name": "6° livello",
        "monthly_minimum": 2175.37
      },
      {
        "code": "5",
        "name": "5° livello",
        "monthly_minimum": 2037.96
      },
      {
        "code": "4",
        "name": "4° livello",
        "monthly_minimum": 1938.95
      },
      {
        "code": "3S",
        "name": "3° bis",
        "monthly_minimum": 1894.94
      },
      {
        "code": "3",
        "name": "3° livello",
        "monthly_minimum": 1853.17
      },
      {
        "code": "2S",
        "name": "2° bis",
        "monthly_minimum": 1799.17
      },
      {
        "code": "2",
        "name": "2° livello",
        "monthly_minimum": 1760.02
      },
      {
        "code": "1",
        "name": "1° livello",
        "monthly_minimum": 1469.68
      }
    ],
    "minimums_valid_from": "2026-01-01",
    "minimum_steps": [
      {
        "from": "2027-01-01",
        "levels": {
          "1": 1560,
          "2": 1803.7,
          "3": 1899.25,
          "4": 1986.95,
          "5": 2088.36,
          "6": 2229.13,
          "7": 2376.1,
          "8": 2518.68,
          "3S": 1941.98,
          "2S": 1843.81
        }
      }
    ],
    "minimums_note": "E.R.N. (Elemento Retributivo Nazionale) mensile lordo, voce unica (contingenza 0 secondo ilCCNL), tabella Capitolo VI dell'ipotesi 11/11/2024. Valori 1/1/2027 verificati anche come somma ERN 2026 + 3ª tranche per livello. 8° livello: esclusa indennità di funzione quadri 51,65 € (leggeinchiaro riporta 2.509,37 inclusa). Viaggiatori e piazzisti: 1ª cat. 2.103,15 (2026) / 2.156,91 (2027); 2ª cat. 1.982,67 / 2.033,07. Elemento di garanzia retributiva (EGR) 350 € annui (da gennaio 2026) per lavoratori senza contrattazione aziendale né altri trattamenti, non incluso. Welfare 200 €/anno 2024-2026.",
    "pension_fund": {
      "name": "Previmoda",
      "employee_pct": 1.5,
      "employer_pct": 2.3,
      "base": "E.R.N. (minimo contrattuale mensile)",
      "note": "Datore 2,00% fino al 30/6/2026, 2,30% dal 1/7/2026 (CCNL rinnovato e Nota informativa Previmoda in vigore 1/7/2026). Ulteriore 0,24% dell'ERN a carico azienda per premorienza/invalidità (dal 1/4/2025). TFR: 100% o minimo 27% per ante 29/4/1993 (27% calcolato sull'ERN)."
    },
    "special_leaves": [
      {
        "key": "matrimonio",
        "label": "Congedo matrimoniale",
        "amount": 15,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "15 giorni consecutivi (art. 60, testo 2017); per operai/intermedi integrazione al 100% della retribuzione netta con deduzione INPS",
        "source": "ccnl"
      },
      {
        "key": "lutto",
        "label": "Permesso per decesso o grave infermità",
        "amount": 3,
        "unit": "giorni",
        "paid": true,
        "per": "anno",
        "note": "max 3 giorni/anno per decesso o grave infermità di coniuge, parente entro 2° grado, convivente; esteso a figli e genitori del coniuge/partner (testo accordo 2024)",
        "source": "ccnl"
      },
      {
        "key": "malattia_figlio",
        "label": "Permesso malattia figli 3-8 anni",
        "amount": 10,
        "unit": "giorni",
        "paid": false,
        "per": "anno",
        "note": "10 giorni annui non retribuiti (in alternativa tra genitori), fino a 12 anni per genitore unico (accordo 2024)",
        "source": "ccnl"
      },
      {
        "key": "studio",
        "label": "Formazione/diritto allo studio",
        "amount": 150,
        "unit": "ore",
        "paid": true,
        "per": "anno",
        "note": "art. 65: max 150 ore pro capite annue, a carico di un monte ore aziendale di 6 ore x dipendenti (biennale sotto 25 dipendenti)",
        "source": "ccnl"
      },
      {
        "key": "lavoratori_studenti",
        "label": "Lavoratori studenti",
        "amount": 100,
        "unit": "ore",
        "paid": true,
        "per": "anno",
        "note": "art. 66: max 100 ore annue (monte 4 ore x dipendenti); inoltre permessi retribuiti per i giorni d'esame e i 2 giorni lavorativi precedenti",
        "source": "ccnl"
      },
      {
        "key": "donazione_midollo",
        "label": "Donazione midollo osseo",
        "amount": null,
        "unit": "ore",
        "paid": true,
        "per": "evento",
        "note": "permessi retribuiti per le analisi di idoneità (quanto necessario)",
        "source": "ccnl"
      }
    ],
    "sources": [
      {
        "url": "https://www.studiobergonzini.it/uploads/25112413451020241111-accordopdf.pdf",
        "title": "Testo ipotesi di accordo 11/11/2024 SMI - Filctem, Femca, Uiltec",
        "covers": "tabella ERN dic 2024/gen 2026/gen 2027, tranche, EGR, Previmoda 2,30% dal 1/7/2026, permessi lutto"
      },
      {
        "url": "https://ilccnl.it/contratto/ccnl/abbigliamento-maglieria-e-lana---industria",
        "title": "ilCCNL - Tessili e abbigliamento industria",
        "covers": "conferma minimi livelli 1-3 dal 1/1/2026, CCNL 6/5/2025, ferie 4 settimane, 40 ore, 13 mensilità"
      },
      {
        "url": "https://leggeinchiaro.it/ccnl-tessile-tabelle-retributive-2026/",
        "title": "Leggeinchiaro - CCNL Tessile tabelle 2026",
        "covers": "conferma minimi 1/1/2026 tutti i livelli"
      },
      {
        "url": "https://www.uiltecfvg.it/wp-content/uploads/2019/10/CCNL-Tessile-Abbigliamento-Moda-2016-19.pdf",
        "title": "CCNL Tessile Abbigliamento Moda 2016-2019 (testo)",
        "covers": "riduzione orario 56 ore, ex festività, ferie, congedo matrimoniale, 150 ore, lavoratori studenti"
      },
      {
        "url": "https://www.previmoda.it/wp-content/uploads/2023/09/Parte-I-Scheda-i-destinatari-e-i-contributi.pdf",
        "title": "Previmoda - Nota informativa, destinatari e contributi (in vigore 1/7/2026)",
        "covers": "aliquote 1,50/2,30, base ERN, 0,24%"
      },
      {
        "url": "https://www.dipendenti.it/guida/ccnl-tessile-abbigliamento",
        "title": "Dipendenti.it - CCNL Tessile",
        "covers": "firma 6/5/2025, tranche, ROL 56"
      }
    ],
    "confidence": "alta",
    "notes": "Ipotesi firmata 11/11/2024, riserva sciolta; testo contrattuale 6/5/2025. Aumento 200 € al 4° livello: 95 € dal 1/12/2024, 57 € dal 1/1/2026, 48 € dal 1/1/2027. Scadenza 31/3/2027: a dicembre 2026 vale la tabella 1/1/2026. Dal prossimo rinnovo il parametro del 1° livello sarà 79. Le norme su ferie/ROL/permessi sono lette sul testo 2016-2019, perché il testo consolidato vigente non è pubblicamente scaricabile; l'accordo 2024 non risulta modificarle, salvo la maturazione delle riduzioni durante maternità. Accordo 29/10/2026 (Confindustria Moda) su portabilità contributo datoriale previdenza: contenuto non verificato. Sanimoda: 18 €/mese a carico azienda dal 1/1/2026."
  },
  {
    "id": "turismo-pubblici-esercizi",
    "name": "Turismo - Pubblici esercizi (FIPE)",
    "full_name": "CCNL per i dipendenti da aziende dei settori Pubblici Esercizi, Ristorazione Collettiva e Commerciale e Turismo",
    "signatories": "FIPE-Confcommercio, Angem, Legacoop Produzione e Servizi, Confcooperative Lavoro e Servizi, AGCI Servizi; Filcams-Cgil, Fisascat-Cisl, Uiltucs-Uil",
    "cnel_code": "H05Y",
    "validity": {
      "from": "2024-06-01",
      "to": "2027-12-31"
    },
    "last_renewal": "2024-06-05",
    "monthly_payments": 14,
    "weekly_hours": 40,
    "work_days": 6,
    "vacation_days": 26,
    "vacation_note": "26 giorni lavorativi annui (computo su settimana di 6 giorni lavorativi); nel primo anno maturazione pro rata. Su settimana corta circa 22 giorni (conversione non esatta).",
    "rol_hours": 72,
    "ex_holiday_hours": 32,
    "permits_note": "Totale permessi 104 ore annue = 72 ROL + 32 ex festività. Per i neoassunti dal 1/1/2018: primi due anni solo le 32 ore di ex festività; terzo e quarto anno ulteriori 36 ore di ROL; dal quinto anno 100% (104 ore). L'azienda può programmare fino a 72 ore annue di tali permessi con comunicazione a RSU/RSA. Fonte: sintesi del rinnovo 2018 (disciplina confermata, non verificata sul testo consolidato 2024).",
    "levels": [
      {
        "code": "QA",
        "name": "Quadro A",
        "monthly_minimum": 2462.96
      },
      {
        "code": "QB",
        "name": "Quadro B",
        "monthly_minimum": 2271.62
      },
      {
        "code": "1",
        "name": "1° livello",
        "monthly_minimum": 2107.66
      },
      {
        "code": "2",
        "name": "2° livello",
        "monthly_minimum": 1916.32
      },
      {
        "code": "3",
        "name": "3° livello",
        "monthly_minimum": 1800.74
      },
      {
        "code": "4",
        "name": "4° livello",
        "monthly_minimum": 1692.69
      },
      {
        "code": "5",
        "name": "5° livello",
        "monthly_minimum": 1580.08
      },
      {
        "code": "6S",
        "name": "6° livello super",
        "monthly_minimum": 1514.82
      },
      {
        "code": "6",
        "name": "6° livello",
        "monthly_minimum": 1491.58
      },
      {
        "code": "7",
        "name": "7° livello",
        "monthly_minimum": 1390.2
      }
    ],
    "minimums_valid_from": "2026-06-01",
    "minimum_steps": [
      {
        "from": "2027-06-01",
        "levels": {
          "1": 2148.02,
          "2": 1951.89,
          "3": 1833.43,
          "4": 1722.69,
          "5": 1607.25,
          "6": 1516.53,
          "7": 1412.6,
          "QA": 2512.29,
          "QB": 2316.17,
          "6S": 1540.36
        }
      },
      {
        "from": "2027-12-01",
        "levels": {
          "1": 2201.83,
          "2": 1999.32,
          "3": 1877.02,
          "4": 1762.69,
          "5": 1643.48,
          "6": 1549.79,
          "7": 1442.46,
          "QA": 2578.07,
          "QB": 2375.57,
          "6S": 1574.41
        }
      }
    ],
    "minimums_note": "Importi = minimo mensile lordo comprensivo di paga base + indennità di contingenza (non è stata trovata la ripartizione per livello). Escluso terzo elemento provinciale/aziendale e scatti. Le tranche future sono CALCOLATE sommando ai minimi giugno 2026 gli aumenti per livello riportati da leggeinchiaro (giu 2027: QA 49,33; QB 44,55; 1 40,36; 2 35,57; 3 32,69; 4 30,00; 5 27,17; 6S 25,54; 6 24,95; 7 22,40 — dic 2027: QA 65,78; QB 59,40; 1 53,81; 2 47,43; 3 43,59; 4 40,00; 5 36,23; 6S 34,05; 6 33,26; 7 29,86). Il valore 4° livello a dicembre 2027 (1.762,69) coincide con una seconda fonte. Ristorazione collettiva: tranche 2025 e 2026 decorrenti da settembre anziché giugno (minimi uguali dal 1/9/2026). Una fonte segnala valori ridotti per aziende minori: non verificati.",
    "pension_fund": {
      "name": "Fon.Te.",
      "employee_pct": 0.55,
      "employer_pct": 0.55,
      "base": "retribuzione utile ai fini del calcolo del TFR",
      "note": "Tabella contribuzione Fon.Te (dati aggiornati al 01/01/2019) sezione CCNL Pubblici esercizi FIPE: lavoratore 0,55%, datore 0,55%, quota TFR 50% minima. Non verificato se il rinnovo 2024 abbia modificato le aliquote."
    },
    "special_leaves": [
      {
        "key": "matrimonio",
        "label": "Congedo matrimoniale",
        "amount": 15,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "giorni di calendario; fonte divulgativa (leggeinchiaro), non verificato sul testo",
        "source": "ccnl"
      },
      {
        "key": "lutto",
        "label": "Permesso per lutto",
        "amount": 3,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "fonte divulgativa (leggeinchiaro); coincide con la legge 53/2000, miglioramento CCNL non verificato",
        "source": "ccnl"
      }
    ],
    "sources": [
      {
        "url": "https://leggeinchiaro.it/ccnl-pubblici-esercizi-tabelle-retributive-2026/",
        "title": "Leggeinchiaro - CCNL Pubblici esercizi tabelle retributive 2026",
        "covers": "minimi dal 1/6/2026, tranche giu/dic 2027 per livello, 14 mensilità, vigenza"
      },
      {
        "url": "https://ilccnl.it/ccnl/pubblici-esercizi-e-ristorazione-collettiva---confcommercio/turismo-confcommercio---pubblici-esercizi?link=159%2F160",
        "title": "ilCCNL - Pubblici esercizi archivio accordi",
        "covers": "CCNL 5/6/2024 (1/6/2024-31/12/2027), accordo integrativo tabelle 26/6/2024, accordi 10/2/2026 e 20/10/2026"
      },
      {
        "url": "https://lawinsider.com/it/contracts/5DzczK4CknB",
        "title": "Sintesi rinnovo CCNL Pubblici esercizi 2018",
        "covers": "ROL 72 + ex festività 32 = 104 ore, maturazione neoassunti"
      },
      {
        "url": "https://leggeinchiaro.it/ccnl-pubblici-esercizi-ferie-permessi-rol-festivita/",
        "title": "Leggeinchiaro - ferie e permessi Pubblici esercizi",
        "covers": "26 giorni ferie, matrimonio, lutto"
      },
      {
        "url": "https://www.fondofonte.it/wp-content/uploads/2013/03/tabella-contribuzione.pdf",
        "title": "Fon.Te - Tabella contribuzione (al 01/01/2019)",
        "covers": "aliquote FIPE 0,55/0,55"
      },
      {
        "url": "https://www.pmi.it/impresa/normativa/446603/rinnovato-il-ccnl-turismo-2024-primi-aumenti-da-subito.html",
        "title": "PMI.it - Rinnovo CCNL Turismo Federalberghi 2024",
        "covers": "differenze CCNL Federalberghi/Faita"
      }
    ],
    "confidence": "media",
    "notes": "Scelto il CCNL FIPE (pubblici esercizi, ristorazione collettiva e commerciale, turismo). Rinnovo: ipotesi 5/6/2024 + accordo integrativo 26/6/2024 che ha definito le tabelle con arrotondamenti. Aumento complessivo 200 € al 4° livello in 5 tranche (giu 2024 50, giu 2025 40, giu 2026 40, giu 2027 30, dic 2027 40). Minimi tratti da fonte divulgativa (leggeinchiaro), non da tabella ufficiale FIPE/sindacati: confidenza media. ilCCNL elenca anche un accordo del 20/10/2026 (appalti/dumping) e un accordo 10/2/2026 su assistenza integrativa (12 €/16 € in caso di mancato versamento): non incidono sui minimi. Premio di risultato/elemento sostitutivo per livello previsto dall'art. 13 (es. 4°-5° 210 €), non incluso. FEDERALBERGHI/FAITA (alberghi, campeggi) applicano un CCNL Turismo diverso, firmato il 5/7/2024 (1/7/2024-31/12/2027): 200 € al 4° livello con tranche diverse (lug 2024 70, giu 2025 40, mag 2026 35, apr 2027 35, nov 2027 20); una guida indica 4° livello 1.695,69 € da maggio 2026: non verificato. Non verificati sul testo: visite mediche, studio, mensilità aggiuntive per aziende stagionali."
  },
  {
    "id": "vigilanza-privata",
    "name": "Vigilanza privata e servizi fiduciari",
    "full_name": "CCNL per i dipendenti da istituti e imprese di Vigilanza Privata e Servizi Fiduciari (Vigilanza Privata e Servizi di Sicurezza)",
    "signatories": "ANIVP, ASSIV, UNIV, Legacoop Produzione e Servizi, AGCI Servizi, Confcooperative Lavoro e Servizi (ANIsicurezza nell'accordo 16/2/2024); Filcams-CGIL, Fisascat-CISL, Uiltucs-UIL",
    "cnel_code": "HV17",
    "validity": {
      "from": "2023-06-01",
      "to": "2026-12-31"
    },
    "last_renewal": "2024-02-16",
    "monthly_payments": 14,
    "weekly_hours": 40,
    "work_days": null,
    "vacation_days": null,
    "vacation_note": "Non verificato sul testo del CCNL. Le tabelle ministeriali del costo del lavoro (DD n. 50/2024) considerano: Servizi fiduciari/di sicurezza 'Ferie (22 giorni)'; GPG (sezione vigilanza) 'Ferie (25/23 giorni)' a seconda del sistema di turnazione (5+1 oppure 6+1+1). Per questo vacation_days = null.",
    "rol_hours": null,
    "ex_holiday_hours": null,
    "permits_note": "Non verificato sul testo CCNL. Tabelle ministeriali DD 50/2024: Servizi fiduciari 'Permessi annui retribuiti' 48 ore; GPG 'Permessi annui retribuiti (20 gg - ex artt. 76 e 84)' (circa 140 ore nel sistema 5+1). Non è chiaro come si ripartiscano tra riduzione orario ed ex festività. Orario 40 ore: indicato solo da scheda divulgativa (leggeinchiaro, 'Orario 40h, turni 5+1'); le GPG lavorano tipicamente in turni 5+1, per cui work_days = null.",
    "levels": [
      {
        "code": "Q",
        "name": "GPG/Vigilanza - Quadro",
        "monthly_minimum": 2434.74
      },
      {
        "code": "1",
        "name": "GPG/Vigilanza - 1° livello",
        "monthly_minimum": 2086.89
      },
      {
        "code": "2",
        "name": "GPG/Vigilanza - 2° livello",
        "monthly_minimum": 1946.09
      },
      {
        "code": "3",
        "name": "GPG/Vigilanza - 3° livello",
        "monthly_minimum": 1723.31
      },
      {
        "code": "4",
        "name": "GPG/Vigilanza - 4° livello",
        "monthly_minimum": 1528.88
      },
      {
        "code": "5",
        "name": "GPG/Vigilanza - 5° livello",
        "monthly_minimum": 1450.44
      },
      {
        "code": "6",
        "name": "GPG/Vigilanza - 6° livello",
        "monthly_minimum": 1350.44
      },
      {
        "code": "SF-A",
        "name": "Servizi fiduciari/di sicurezza - livello A",
        "monthly_minimum": 2032.24
      },
      {
        "code": "SF-B",
        "name": "Servizi fiduciari/di sicurezza - livello B",
        "monthly_minimum": 1849.18
      },
      {
        "code": "SF-C",
        "name": "Servizi fiduciari/di sicurezza - livello C",
        "monthly_minimum": 1556.29
      },
      {
        "code": "SF-D",
        "name": "Servizi fiduciari/di sicurezza - livello D",
        "monthly_minimum": 1300
      },
      {
        "code": "SF-E",
        "name": "Servizi fiduciari/di sicurezza - livello E",
        "monthly_minimum": 1207.14
      }
    ],
    "minimums_valid_from": "2026-12-01",
    "minimum_steps": null,
    "minimums_note": "Paga base tabellare conglobata mensile lorda (comprende l'ex contingenza; l'AFAC è confluita nel minimo dal 1/6/2023), ultima tranche dal 1/12/2026: valori = 'paga base tabellare conglobata' annua delle tabelle ministeriali DD 50/2024 diviso 12, coincidenti al centesimo con leggeinchiaro. Valori precedenti dal 1/4/2026: GPG Q 2.319,03; 1° 1.992,60; 2° 1.860,38; 3° 1.651,31; 4° 1.468,88; 5° 1.393,87; 6° 1.293,87; Fiduciari A 2.003,05; B 1.822,65; C 1.534,00; D 1.281,43; E 1.188,57. Per i livelli GPG 'ex super' (IV ex IVS, III ex IIIS, I ex IS) la paga base è la stessa del livello, più un elemento aggiuntivo (S.a.P.) indicato da leggeinchiaro (es. 4° ex super 75,53 € dal 1/12/2026). Esclusi scatti di anzianità. Il contratto scade il 31/12/2026: non risultano tranche successive firmate dalle parti confederali (trattativa in corso a settembre 2026).",
    "pension_fund": {
      "name": "Fon.Te. (cooperative: Previdenza Cooperativa)",
      "employee_pct": 0.5,
      "employer_pct": 0.5,
      "base": "retribuzione utile per il computo del TFR",
      "note": "Art. Previdenza integrativa CCNL 30/5/2023: 0,50% lavoratore + 0,50% datore; TFR 3,45% o 6,91% (50% o 100%); quota una tantum d'iscrizione 15,50 € (11,88 azienda, 3,62 lavoratore)."
    },
    "special_leaves": [
      {
        "key": "matrimonio",
        "label": "Congedo matrimoniale / unione civile",
        "amount": 15,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "15 giorni di calendario, richiesta con almeno 20 giorni di anticipo, decorrenza dal terzo giorno antecedente la celebrazione",
        "source": "ccnl"
      },
      {
        "key": "studio",
        "label": "Diritto allo studio",
        "amount": 150,
        "unit": "ore",
        "paid": true,
        "per": "triennio",
        "note": "Max 150 ore pro capite per triennio, anche in un solo anno, entro il monte ore aziendale (10 ore x 3 x n. dipendenti) e il limite del 2% di assenti contemporanei",
        "source": "ccnl"
      },
      {
        "key": "violenza_genere",
        "label": "Congedo per donne vittime di violenza",
        "amount": 90,
        "unit": "giorni",
        "paid": true,
        "per": "evento",
        "note": "Oltre ai 90 giorni di legge al 100%, ulteriori 90 giorni retribuiti al 70% (sintesi Filcams ipotesi 2023)",
        "source": "ccnl"
      }
    ],
    "sources": [
      {
        "url": "https://www.lavoro.gov.it/temi-e-priorita-rapporti-di-lavoro-e-relazioni-industriali/focus/dd-50-del-08082024",
        "title": "Ministero del Lavoro - DD n. 50 dell'8/8/2024, costo medio orario vigilanza privata e servizi di sicurezza",
        "covers": "paga base tabellare conglobata per livello e decorrenza fino a dicembre 2026, ferie/permessi nelle tabelle"
      },
      {
        "url": "https://leggeinchiaro.it/ccnl-vigilanza-servizi-fiduciari-tabelle-retributive-2026/",
        "title": "Leggeinchiaro - Vigilanza e servizi fiduciari tabelle 2026",
        "covers": "minimi mensili per tranche, ex super, proroga al 31/12/2026"
      },
      {
        "url": "https://filcams.cgil.it/media/ccnl_vigilanza_privata_servizi_sicurezza_30_05_2023",
        "title": "Filcams - Testi CCNL Vigilanza Privata e Servizi di Sicurezza 30/05/2023",
        "covers": "previdenza integrativa Fon.Te., matrimonio, studio, permessi"
      },
      {
        "url": "https://filcams.cgil.it/media/ccnl_vigilanza_sintesi_accordo",
        "title": "Filcams - Sintesi ipotesi di accordo 2023",
        "covers": "firmatari, durata originaria al 31/5/2026, congedo violenza, AFAC nel minimo"
      },
      {
        "url": "https://ilccnl.it/ccnl/vigilanza-privata/servizi-fiduciari",
        "title": "ilccnl - CCNL Vigilanza Privata (servizi fiduciari)",
        "covers": "codice CNEL HV17, elenco accordi, scadenza 31/12/2026"
      }
    ],
    "confidence": "media",
    "notes": "Minimi verificati su fonte istituzionale (tabelle ministeriali DD 50/2024, costruite sull'accordo 16/2/2024) e coincidenti con leggeinchiaro. La scadenza originaria era il 31/5/2026; la proroga al 31/12/2026 (accordo 21/11/2024 o 2/12/2024 secondo le fonti) non è stata letta direttamente. Una pagina leggeinchiaro riporta un diverso calendario di aumenti (dic. 2024/lug. 2025/lug. 2026) che contrasta con le tabelle ministeriali: si è data prevalenza a queste ultime. Ferie, ROL ed ex festività non verificati sul testo CCNL (null). Codice CNEL HV17 da ilccnl (pagina servizi fiduciari). Non riguarda il CCNL Vigilanza privata ANPIT-CISAL (rinnovato il 4/6/2026, decorrenza 1/7/2026) né quello Confial-Federdat."
  }
];
