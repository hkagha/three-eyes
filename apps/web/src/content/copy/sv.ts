import type { Copy } from "./en";

/**
 * sv copy, written from the English on 2026-12-04.
 * Waiting for a native copywriter's review before launch (decision log, Q37 revised).
 * Generated from the English structure: paths, ids and links stay as in en.ts.
 */
export const sv: Copy = {
  "cvSeal": {
    "toc": {
      "label": "På den här sidan",
      "links": [
        [
          "För vem",
          "#for"
        ],
        [
          "Vad vi kontrollerar",
          "#checked"
        ],
        [
          "Så fungerar det",
          "#process"
        ],
        [
          "Pris",
          "#price"
        ],
        [
          "Din kontroll",
          "#control"
        ],
        [
          "Om en rad inte kan bekräftas",
          "#not-confirmed"
        ],
        [
          "Frågor",
          "#faq"
        ]
      ]
    },
    "tabs": [
      {
        "label": "Utbildning",
        "example": "Civilingenjör, industriell ekonomi, 2017",
        "method": "Bekräftad med universitetets studieadministration",
        "evidence": "Utdrag ur examensregistret sparat",
        "time": "Oftast den rad som går snabbast att bekräfta"
      },
      {
        "label": "Anställningar",
        "example": "Logistikanalytiker, 2019–2023",
        "method": "Bekräftad med tidigare arbetsgivares HR",
        "evidence": "Samtalslogg, granskad av en andra verifierare",
        "time": "Beror på hur snabbt arbetsgivaren svarar"
      },
      {
        "label": "Språk",
        "example": "Svenska, yrkesmässig nivå",
        "method": "Certifikatet kontrollerat med utfärdaren",
        "evidence": "Kopia av certifikatet sparad",
        "time": "Går snabbt när du laddar upp certifikatet"
      },
      {
        "label": "Certifikat",
        "example": "PRINCE2 Practitioner",
        "method": "Kontrollerad i utfärdarens offentliga register",
        "evidence": "Registerpost sparad",
        "time": "Bekräftas oftast online"
      }
    ],
    "tabsLabels": {
      "item": "I ditt CV",
      "method": "Så kontrollerar vi det",
      "evidence": "Underlag vi sparar",
      "time": "Tid"
    },
    "illustration": "Illustration. En riktig anonymiserad rapport ersätter den före lansering.",
    "activity": {
      "title": "Vem som har öppnat din rapport",
      "rows": [
        [
          "Företag A",
          "Öppnad i dag, 09.42"
        ],
        [
          "Företag B",
          "Öppnad måndag, 14.10"
        ]
      ],
      "regenerate": "Ny kod"
    },
    "message": {
      "from": "Three Eyes",
      "text": "Vi har inte kunnat bekräfta det här än. Så här kan du hjälpa oss.",
      "line": "Projektledare, lagersystem",
      "actions": [
        "Lägg till en kontakt",
        "Ladda upp ett dokument",
        "Ta bort raden"
      ]
    },
    "title": "CV-sigill · Three Eyes",
    "description": "Låt Three Eyes kontrollera varje rad i ditt CV och dela resultatet med arbetsgivare genom en enda kod. 1 490 kr inkl. moms, giltigt i 36 månader.",
    "hero": {
      "label": "För arbetssökande",
      "heading": "CV-sigill",
      "lead": "Vi bekräftar din utbildning, dina anställningar, språk och certifikat med de personer och register som står bakom dem. Arbetsgivare anger din kod och ser vad som bekräftades, hur och när.",
      "cta": {
        "label": "Verifiera mitt CV",
        "path": "/login/?next=seal"
      },
      "secondary": {
        "label": "Se en exempelrapport",
        "path": "/cv-seal/#sample"
      }
    },
    "statement": {
      "label": "Vad sigillet är",
      "text": "Ditt CV, kontrollerat rad för rad med skolorna, arbetsgivarna och utfärdarna bakom det. Med en kod kan en arbetsgivare se vad som bekräftades.",
      "marks": [
        "kontrollerat",
        "kod"
      ]
    },
    "audiences": {
      "label": "För vem",
      "items": [
        {
          "title": "Erfarna yrkespersoner",
          "text": "För seniora roller och förtroendeposter, där arbetsgivare kontrollerar referenser noga.",
          "path": "/cv-seal/professionals/"
        },
        {
          "title": "Internationella talanger",
          "text": "För dig vars examen eller arbetsgivare finns utanför landet där du söker jobb.",
          "path": "/cv-seal/international/"
        },
        {
          "title": "Nyutexaminerade",
          "text": "För ditt första jobb, med examen, praktik och språk bekräftade.",
          "path": "/cv-seal/graduates/"
        }
      ]
    },
    "checked": {
      "label": "Vad vi kontrollerar",
      "heading": "Vad vi kontrollerar",
      "intro": "Varje rad i din rapport markeras som Verifierad eller Ej verifierad. Det finns inget mellanläge, och för varje verifierad rad finns underlag sparat.",
      "rows": [
        [
          "Examina och diplom",
          "Bekräftas med skolan eller det nationella registret"
        ],
        [
          "Anställningar och datum",
          "Bekräftas med arbetsgivaren, eller med löne- eller anställningsavtal som du lämnar"
        ],
        [
          "Titlar och ansvarsområden",
          "Bekräftas med en tidigare chef eller HR-kontakt som du anger"
        ],
        [
          "Språk",
          "Certifikat sparat, eller ett testresultat från en erkänd aktör"
        ],
        [
          "Certifikat och licenser",
          "Bekräftas med utfärdaren eller det offentliga registret"
        ],
        [
          "Offentliga profiler och närvaro online",
          "Jämförs med det som står i ditt CV"
        ]
      ],
      "note": "Vi kontrollerar inte belastningsregistret. Om ett sådant dokument laddas upp raderar vi det."
    },
    "sample": {
      "label": "Exempelrapport",
      "heading": "Det här ser arbetsgivaren",
      "text": "Ett försättsblad med din kod och QR-kod, en sammanfattning och sedan varje rad i ditt CV med status, hur den kontrollerades och datum. Rapporten är på ditt CV:s språk, med en engelsk version utan kostnad.",
      "placeholder": "[REAL DATA NEEDED: anonymised sample report from a real case, approved by the candidate]"
    },
    "process": {
      "label": "Så fungerar det",
      "heading": "Så fungerar det",
      "steps": [
        {
          "title": "Skapa ett konto och ladda upp ditt CV",
          "text": "PDF, Word eller ett foto. Du kontrollerar det vi har läst och rättar det vi fått fel."
        },
        {
          "title": "Betala en gång",
          "text": "Kort eller den betalmetod du brukar använda. Kontrollen börjar direkt."
        },
        {
          "title": "Svara på våra frågor",
          "text": "Vi ber om dokument och kontakter som vi inte hittar själva. Du svarar i ditt konto."
        },
        {
          "title": "Få din rapport och kod",
          "text": "Inom 10 arbetsdagar efter ditt sista svar. Dela koden med de arbetsgivare du väljer."
        }
      ]
    },
    "price": {
      "label": "Pris",
      "amount": "1 490 kr",
      "note": "En betalning, inkl. moms. Priser i din valuta visas i kassan.",
      "rows": [
        [
          "Giltigt i",
          "36 månader"
        ],
        [
          "Rapport för ett uppdaterat CV",
          "690 kr"
        ],
        [
          "Ny kod, så att gamla länkar slutar fungera",
          "Högst en gång i månaden"
        ],
        [
          "Kontroll med e-legitimation",
          "Valfritt"
        ]
      ]
    },
    "control": {
      "label": "Din kontroll",
      "heading": "Din kontroll",
      "points": [
        "Arbetsgivare behöver din kod och måste logga in för att öppna rapporten.",
        "Du ser vilka företag som har öppnat den och när.",
        "Arbetsgivare kan läsa rapporten men inte ladda ner den.",
        "Skapa en ny kod när du vill, en gång i månaden.",
        "Radera ditt konto och dina uppgifter när du vill."
      ]
    },
    "notConfirmed": {
      "label": "Om en rad inte kan bekräftas",
      "heading": "Om en rad inte kan bekräftas",
      "text": "Om en källa inte svarar eller uppger något annat än ditt CV frågar vi dig innan något publiceras. Du kan rätta raden eller ta bort den ur rapporten. Rader vi inte kunde bekräfta markeras som Ej verifierad och döljs aldrig."
    },
    "faq": {
      "heading": "Frågor",
      "items": [
        {
          "q": "Kan jag få pengarna tillbaka?",
          "a": "Kontrollen börjar så snart du har betalat, och det godkänner du i kassan. [LAWYER: final wording on withdrawal and refunds under Directive 2011/83/EU art. 14(3)]"
        },
        {
          "q": "Vad betyder Verifierad?",
          "a": "Det betyder att vi har bekräftat raden med en källa och sparar underlaget. Det är ingen garanti om dig som person eller som anställd. Läs mer på vår sida om hur vi verifierar."
        },
        {
          "q": "Vem kan se mina uppgifter?",
          "a": "Våra verifierare medan de arbetar med ditt ärende, och de arbetsgivare du ger din kod till. Dina uppgifter lagras inom EU."
        },
        {
          "q": "Behöver jag e-legitimation?",
          "a": "Nej. Inloggning med e-legitimation är frivillig. Om du använder den visar rapporten att din identitet har bekräftats."
        },
        {
          "q": "Vad händer om min tidigare arbetsgivare har lagt ner?",
          "a": "Vi letar efter annat underlag, som offentliga bolagsuppgifter, avtal eller lönebesked som du lämnar. Om vi inte kan bekräfta raden markeras den som Ej verifierad och vi förklarar varför."
        }
      ]
    },
    "cta": {
      "heading": "Börja med ditt CV",
      "text": "Skapa ett konto, ladda upp ditt CV och betala. Kontrollen börjar direkt.",
      "button": {
        "label": "Verifiera mitt CV",
        "path": "/login/?next=seal"
      }
    }
  },
  "sealAudiences": {
    "professionals": {
      "title": "CV-sigill för yrkespersoner · Three Eyes",
      "label": "CV-sigill för erfarna yrkespersoner",
      "heading": "Låt din bakgrund tala redan före intervjun.",
      "lead": "Seniora roller och förtroendeposter innebär ofta veckor av referenstagning. Med ett CV-sigill ser arbetsgivaren din bekräftade bakgrund samma dag som du söker.",
      "points": [
        [
          "Varje arbetsgivare och datum bekräftat",
          "Även företag som har gått samman eller lagts ner, där uppgifterna finns kvar."
        ],
        [
          "Ansvar, inte bara titlar",
          "Vi bekräftar vad du gjorde med en tidigare chef eller HR-kontakt som du anger."
        ],
        [
          "Använd den i 36 månader",
          "En rapport för varje ansökan. Uppdatera den för 690 kr när ditt CV ändras."
        ]
      ],
      "faq": [
        {
          "q": "Kontaktas min nuvarande arbetsgivare?",
          "a": "Bara om du anger den som kontakt och godkänner det. Du bestämmer vilka kontakter vi använder."
        },
        {
          "q": "Hur lång tid tar det?",
          "a": "10 arbetsdagar efter ditt sista svar."
        }
      ]
    },
    "international": {
      "title": "CV-sigill för internationella talanger · Three Eyes",
      "label": "CV-sigill för internationella talanger",
      "heading": "Gör din erfarenhet från utlandet lätt att lita på.",
      "lead": "Arbetsgivare i Norden, Baltikum och Polen kan ofta inte bedöma en examen eller en arbetsgivare från ett annat land. Vi bekräftar dem med källan och visar underlaget.",
      "points": [
        [
          "Utländska examina",
          "Bekräftas med universitetet eller det nationella registret i landet där du studerade."
        ],
        [
          "Arbetsgivare utomlands",
          "Kontaktas på sitt eget språk där vi kan, och datum och roll bekräftas."
        ],
        [
          "Rapport på ditt CV:s språk och på engelska",
          "Så att arbetsgivare på alla våra nio marknader kan läsa den."
        ]
      ],
      "faq": [
        {
          "q": "Vilka länder kan ni kontrollera?",
          "a": "[REAL DATA NEEDED: list of countries and source types the verification team can cover at launch, with typical turnaround]"
        },
        {
          "q": "Tar det längre tid?",
          "a": "Det kan det göra, eftersom vissa källor svarar långsamt. Vi berättar vilka rader som fortfarande väntar och varför."
        }
      ]
    },
    "graduates": {
      "title": "CV-sigill för nyutexaminerade · Three Eyes",
      "label": "CV-sigill för nyutexaminerade",
      "heading": "Ditt första jobb, med examen redan bekräftad.",
      "lead": "När ditt CV är kort räknas varje rad. Vi bekräftar din examen, praktik, extrajobb och språk, så att arbetsgivare kan lita på dem som de står.",
      "points": [
        [
          "Examen och betyg",
          "Bekräftas med din skola eller det nationella registret."
        ],
        [
          "Praktik och extrajobb",
          "Bekräftas med arbetsgivaren eller en handledare som du anger."
        ],
        [
          "Språk",
          "Utifrån dina certifikat eller ett erkänt test."
        ]
      ],
      "faq": [
        {
          "q": "Finns det ett studentpris?",
          "a": "[REAL DATA NEEDED: decision on student pricing]"
        },
        {
          "q": "Kan jag lägga till mitt examensarbete eller projekt?",
          "a": "Ja, så länge det finns en källa vi kan kontrollera, till exempel skolans publiceringsregister."
        }
      ]
    },
    "shared": {
      "back": "Allt om CV-sigillet",
      "pointsLabel": "Det här gör sigillet för dig",
      "cta": {
        "label": "Verifiera mitt CV",
        "path": "/login/?next=seal"
      },
      "priceLine": "1 490 kr inkl. moms · giltigt i 36 månader"
    }
  },
  "platform": {
    "title": "Rekryteringsplattform · Three Eyes",
    "description": "En kostnadsfri rekryteringsplattform med CV-verifiering inbyggd. Publicera jobb, driv din karriärsida och anställ utifrån bekräftade fakta. Betala bara när du anställer.",
    "hero": {
      "label": "Rekryteringsplattform",
      "heading": "Anställ utifrån fakta du kan kontrollera.",
      "lead": "Jobb, karriärsida, kandidater, intervjuer och erbjudanden på ett ställe, med verifiering inbyggd i varje steg. Kostnadsfri att använda. Du betalar bara när du anställer.",
      "cta": {
        "label": "Börja gratis",
        "path": "/platform/#start"
      },
      "secondary": {
        "label": "Se demon",
        "path": "/platform/demo/"
      },
      "note": "Tre månader gratis. Inget kort behövs."
    },
    "sample": {
      "role": "Logistikanalytiker",
      "meta": "Göteborg · 4 på kortlistan · sista dag 30 nov",
      "columns": [
        "Kandidat",
        "Steg",
        "Verifierade rader"
      ],
      "rows": [
        [
          "Kandidat A",
          "Intervju",
          "5 av 5",
          true
        ],
        [
          "Kandidat B",
          "Intervju",
          "4 av 5",
          false
        ],
        [
          "Kandidat C",
          "Urval",
          "6 av 6",
          true
        ],
        [
          "Kandidat D",
          "Urval",
          "Kontrolleras",
          false
        ]
      ],
      "caption": "En kortlista i rekryteringsplattformen. Exempeldata."
    },
    "problem": {
      "label": "Problemet",
      "heading": "De flesta CV:n kontrolleras aldrig.",
      "text": "Det tar tid att kontrollera uppgifter, så det sker ofta sent eller inte alls. Då har du redan lagt timmar på intervjuer. [REAL DATA NEEDED: sourced figure on CV discrepancies in our markets, with citation]"
    },
    "overview": {
      "label": "Vad som ingår",
      "heading": "Allt du behöver för att anställa, på ett ställe",
      "modules": [
        [
          "Jobb och karriärsida",
          "Publicera jobb på din egen karriärsida, via länk, i en widget på din webbplats och på Three Eyes jobbtavla."
        ],
        [
          "Kandidatprofiler",
          "CV:n läses in till strukturerade profiler. Ditt team kontrollerar och rättar dem."
        ],
        [
          "360° due diligence",
          "En rapport om varje kandidat från offentliga källor: varje uppgift i CV:t kontrollerad, en bredare offentlig profil och en länk till varje källa."
        ],
        [
          "Rekryteringsflöde",
          "Flytta kandidater från ansökan till anställning, med steg du kan anpassa."
        ],
        [
          "Intervjuer",
          "Bokningslänkar, intervjumallar och bedömningsformulär."
        ],
        [
          "Erbjudanden",
          "Mallar för erbjudanden, godkännanden och e-signering."
        ],
        [
          "Talangpool",
          "Behåll kandidater som godkänner det, och få påminnelser innan deras uppgifter måste raderas."
        ]
      ]
    },
    "verification": {
      "label": "Verifiering i rekryteringen",
      "heading": "Se vad som är bekräftat innan du bokar intervjun.",
      "points": [
        "Varje kandidatprofil visar vilka rader i CV:t som har bekräftats online och vilka som behöver granskas närmare.",
        "Kör en 360° due diligence-rapport på valfri kandidat: karriär, företag och styrelseuppdrag, publikationer, nyheter och närvaro online, varje fynd med länkar till sina källor.",
        "Skicka en kompletterande fråga med ett klick. Kandidaten svarar i sitt konto.",
        "Kandidater med CV-sigill visar sin rapport direkt i ansökan."
      ]
    },
    "ai": {
      "label": "AI som du styr",
      "heading": "Din AI-modell, dina regler. Eller ingen alls.",
      "text": "Koppla in den AI-leverantör du redan använder, eller stäng av AI. Varje förslag kommer med en förklaring, och en människa fattar varje beslut om en kandidat.",
      "points": [
        [
          "Använd din egen modell",
          "Välj valfri leverantör. Vi varnar dig när en modell körs utanför EU."
        ],
        [
          "Förklaringar",
          "Se med enkla ord varför en kandidat flaggades eller rangordnades."
        ],
        [
          "Människor beslutar",
          "AI avvisar aldrig en kandidat på egen hand."
        ]
      ]
    },
    "pulsanalys": {
      "label": "PulsAnalys-profiler",
      "heading": "Vad rollen kräver, bredvid hur en kandidat arbetar.",
      "text": "Beställ en PulsAnalys-rekryteringsprofil för ett jobb, och personprofiler för kandidaterna på din kortlista. Det är ett betalt tillval, prissatt av PulsAnalys och visat innan du bekräftar. Resultaten sparas som PDF i jobbet och i kandidatens akt, bredvid intervjuanteckningarna.",
      "link": {
        "label": "Om PulsAnalys-profiler",
        "path": "/pulsanalys/"
      }
    },
    "compliance": {
      "label": "Säkerhet och regelefterlevnad",
      "heading": "Byggd för reglerna du anställer under.",
      "rows": [
        [
          "Datalagring",
          "Inom EU"
        ],
        [
          "Gallring",
          "Raderingsdatum per land, med påminnelser och automatisk radering"
        ],
        [
          "Anonymiserat urval",
          "Påslaget som standard fram till intervjusteget"
        ],
        [
          "Lönetransparens",
          "Lönefält obligatoriskt där lagen kräver det"
        ],
        [
          "EU:s AI-förordning",
          "Mänsklig tillsyn, loggning och förklaringar för AI-funktioner"
        ],
        [
          "Kandidatens samtycke",
          "Landets regler tillämpas, inklusive Finlands godkännandesteg"
        ]
      ]
    },
    "pricing": {
      "heading": "Kostnadsfri att använda. Betala bara när du anställer.",
      "text": "Inget abonnemang och inga licenser per användare. Vi kommer överens med dig om en avgift per anställning, fast eller i procent. Om personen slutar inom tre månader får du en kreditering.",
      "link": {
        "label": "Se priser",
        "path": "/pricing/"
      }
    },
    "start": {
      "heading": "Starta din kostnadsfria provperiod",
      "text": "Registrera dig, publicera ditt första jobb och bjud in ditt team. Vi hör av oss under provperioden för att komma överens om din avgift.",
      "button": {
        "label": "Skapa företagskonto",
        "path": "/login/?next=company-signup"
      }
    },
    "demo": {
      "heading": "Se den innan du registrerar dig",
      "text": "En guidad visning av plattformen med ett exempelföretag, från det första jobbet till anställningen. Den spelas upp av sig själv, eller så stegar du igenom den.",
      "button": {
        "label": "Se demon",
        "path": "/platform/demo/"
      }
    }
  },
  "platformDemo": {
    "title": "Visning av plattformen · Three Eyes",
    "description": "En guidad visning av rekryteringsplattformen Three Eyes med exempeldata: jobb, CV-inflöde, CV-banken, kandidatprofiler, verifiering, 360° due diligence-rapporter, rekryteringsflödet, roller i teamet och inställningar.",
    "label": "Visning av plattformen",
    "heading": "Se plattformen i arbete.",
    "lead": "Följ ett exempelföretag genom rekryteringen, från det första jobbet till anställningen. Visningen spelas upp av sig själv, eller så stegar du igenom den i din egen takt. Alla namn och siffror är exempeldata.",
    "controls": {
      "play": "Spela",
      "pause": "Pausa",
      "prev": "Bakåt",
      "next": "Nästa",
      "restart": "Se igen",
      "chapters": "Kapitel",
      "step": "Steg",
      "of": "av"
    },
    "sample": "Exempeldata",
    "chapters": [
      {
        "title": "Din arbetsyta",
        "lines": [
          "Det här är arbetsytan för ett exempelföretag. Översikten visar öppna jobb och var kandidaterna befinner sig.",
          "Varje jobb visar hur många personer som finns i varje steg, så att du ser var rekryteringen har saktat in."
        ]
      },
      {
        "title": "Skriv en annons",
        "lines": [
          "Ett nytt jobb börjar som utkast. Skriv titel, ort, lönespann och själva annonsen.",
          "Publicera när annonsen är klar. Ansökningarna kommer sedan in på jobbets sida."
        ]
      },
      {
        "title": "CV:n kommer in på tre sätt",
        "lines": [
          "Ansökningar är ett sätt. Ditt team kan också ladda upp CV:n i bulk, eller vidarebefordra dem till en e-postadress som skapas för varje jobb.",
          "En administratör slår på eller av varje väg under Inställningar. Varje CV väntar på att en person kontrollerar det innan det blir en kandidat."
        ]
      },
      {
        "title": "Ladda upp en hög med CV:n",
        "lines": [
          "Släpp in en mapp med CV:n som PDF- eller DOCX-filer. Webbläsaren läser varje fil och hittar namn, e-postadress och telefonnummer.",
          "En person går igenom listan och rättar det som lästs fel.",
          "När du bekräftar läggs kandidaterna till och varje person får besked om att vi har deras CV, som GDPR kräver."
        ]
      },
      {
        "title": "Sök i CV-banken",
        "lines": [
          "Alla CV:n som ditt företag har kan sökas i fulltext, inte bara via taggar.",
          "Kombinera ord med AND, OR och NOT, sätt fraser inom citattecken och avgränsa efter ort, källa eller tagg.",
          "Resultaten rangordnas efter hur väl de matchar, och de matchande orden visas."
        ]
      },
      {
        "title": "Öppna en kandidat",
        "lines": [
          "En profil visar CV:t uppdelat i separata rader: varje anställning, examen, språk och certifikat.",
          "Ditt team lägger till taggar, betyg och anteckningar, och lägger till kandidaten i ett jobb."
        ]
      },
      {
        "title": "Verifiering av människor",
        "lines": [
          "Varje rad i CV:t har en status. Verifierare på Three Eyes kontaktar arbetsgivarna, skolorna och utfärdarna som nämns i CV:t.",
          "När en källa svarar visar raden datum och hur den bekräftades.",
          "En rad markeras som Verifierad först när en källa har bekräftat den. Programvara markerar aldrig en rad som Verifierad."
        ]
      },
      {
        "title": "360° due diligence",
        "lines": [
          "Kör en 360°-kontroll från kandidatens sida. Er egen AI söker i offentliga källor efter varje uppgift i CV:t och efter personens bredare offentliga profil.",
          "Varje uppgift får ett fynd: styrkt, delvis styrkt, motsagd eller inget hittat. Varje fynd länkar till sidorna det kommer från, så att du kan öppna dem själv.",
          "360°-profilen samlar det som är offentligt om personen: karriär, företag och styrelseuppdrag, publikationer, nyheter och närvaro online, var och en med sina källor.",
          "Ditt team godkänner eller avfärdar varje fynd. Hela rapporten kan skrivas ut eller sparas som PDF i kandidatens akt."
        ]
      },
      {
        "title": "Gå vidare i rekryteringsflödet",
        "lines": [
          "Varje jobb har ett flöde: ansökt, urval, intervju, erbjudande och anställd.",
          "Ditt team flyttar en kandidat vidare när det har bestämt sig. Ingen flyttas eller avvisas automatiskt.",
          "När någon tackar ja markerar du anställningen. Det är då avgiften gäller."
        ]
      },
      {
        "title": "Ditt team",
        "lines": [
          "Bjud in kollegor som administratörer, HR, rekryterare eller rekryterande chefer.",
          "Rekryterande chefer ser bara jobben de är med i, och kan läsa och kommentera utan att ändra något."
        ]
      },
      {
        "title": "Dina regler",
        "lines": [
          "Välj hur länge CV:n sparas. Plattformen visar vad som ska raderas och raderar det när tiden har gått ut.",
          "AI är valfritt. Koppla in din egen nyckel från Mistral, OpenAI eller Anthropic, eller låt AI vara avstängt. Med AI påslaget läser den CV:n, jämför dem med jobbet och kör 360°-kontrollerna. Människor fattar besluten."
        ]
      }
    ],
    "end": {
      "heading": "Det var plattformen.",
      "text": "Prova med dina egna jobb. De tre första månaderna är gratis, utan kort, och därefter betalar du en avgift bara när du anställer.",
      "primary": {
        "label": "Börja gratis",
        "path": "/login/?next=company-signup"
      },
      "secondary": {
        "label": "Prata med oss",
        "path": "/about/#contact"
      }
    },
    "noscript": "Visningen behöver JavaScript för att spelas upp. Varje kapitel beskrivs i listan."
  },
  "agencies": {
    "title": "För bemannings- och rekryteringsföretag · Three Eyes",
    "label": "För byråer",
    "heading": "Skicka kortlistor som kunden kan kontrollera.",
    "lead": "Driv uppdrag, dela verifierade kortlistor i en kundportal och fakturera från samma ställe. Kostnadsfri att använda, med en avgift per tillsättning.",
    "points": [
      [
        "Byråläge",
        "Hantera kunder och uppdrag, vart och ett med sitt eget flöde."
      ],
      [
        "Avgiftsmodeller",
        "Retainer, success fee eller fast pris per uppdrag. Fakturarader skapas vid varje delmål."
      ],
      [
        "Kundportal",
        "Kunderna ser kortlistan, verifieringsresultaten och dina anteckningar, och godkänner intervjuer."
      ],
      [
        "Verifierade kortlistor",
        "Visa vilka rader i CV:t som är bekräftade innan kunden lägger tid på intervjuer."
      ],
      [
        "Volym",
        "Massåtgärder och mallar för rekrytering i stor skala."
      ]
    ],
    "cta": {
      "label": "Prata med oss",
      "path": "/about/#contact"
    },
    "pointsLabel": "Byggd för byråarbete",
    "end": {
      "heading": "Berätta hur din byrå arbetar",
      "text": "Vi lägger upp provperioden efter dina kunder, dina avgiftsmodeller och hur du presenterar kandidater.",
      "button": {
        "label": "Prata med oss",
        "path": "/about/#contact"
      }
    }
  },
  "pricing": {
    "end": {
      "heading": "Kom överens om avgiften under provperioden",
      "text": "Börja gratis. Under dina tre månader kommer vi överens om en avgift per anställning som passar hur ofta du anställer.",
      "button": {
        "label": "Börja gratis",
        "path": "/platform/#start"
      },
      "secondary": {
        "label": "Prata med oss",
        "path": "/about/#contact"
      }
    },
    "title": "Priser · Three Eyes",
    "label": "Priser",
    "heading": "Enkla priser, redovisade i sin helhet.",
    "platform": {
      "label": "Företag",
      "heading": "Rekryteringsplattform",
      "price": "Gratis",
      "sub": "Betala bara när du anställer",
      "rows": [
        [
          "Kostnadsfri provperiod",
          "3 månader, inget kort"
        ],
        [
          "Avgift per anställning",
          "Överenskommen med dig, fast eller i procent"
        ],
        [
          "När vi fakturerar",
          "Månadsvis, efter den anställdas startdatum"
        ],
        [
          "Den anställda slutar inom 3 månader",
          "Kreditering på nästa faktura"
        ],
        [
          "Anställningen avbryts före start",
          "Ingen avgift"
        ]
      ],
      "cta": {
        "label": "Börja gratis",
        "path": "/platform/#start"
      },
      "secondary": {
        "label": "Prata med oss",
        "path": "/about/#contact"
      }
    },
    "seal": {
      "label": "Arbetssökande",
      "heading": "CV-sigill",
      "price": "1 490 kr",
      "sub": "En betalning, inkl. moms",
      "rows": [
        [
          "Giltigt i",
          "36 månader"
        ],
        [
          "Rapport för ett uppdaterat CV",
          "690 kr"
        ],
        [
          "Rapportens språk",
          "Ditt CV:s språk och engelska"
        ],
        [
          "Leveranstid",
          "10 arbetsdagar efter dina svar"
        ]
      ],
      "cta": {
        "label": "Verifiera mitt CV",
        "path": "/cv-seal/"
      }
    },
    "pulsanalys": {
      "label": "PulsAnalys-profiler",
      "text": "Pris per profil sätts av PulsAnalys. Du ser priset innan du beställer, i vår rekrytering eller på plattformen.",
      "link": {
        "label": "Om PulsAnalys-profiler",
        "path": "/pulsanalys/"
      }
    },
    "recruitment": {
      "label": "Rekrytering och headhunting",
      "text": "Retainer, success fee eller fast pris, överenskommet per uppdrag.",
      "link": {
        "label": "Om vår rekryteringstjänst",
        "path": "/recruitment/"
      }
    },
    "hireDefinition": {
      "heading": "Vad som räknas som en anställning",
      "text": "En kandidat som du markerar som Anställd i plattformen, med ett startdatum. Anställningar under din provperiod är kostnadsfria."
    },
    "faq": [
      {
        "q": "Är priserna desamma i alla länder?",
        "a": "Priserna kan skilja sig mellan länder. Du ser alltid priset i din valuta innan du betalar."
      },
      {
        "q": "Vad händer när provperioden är slut?",
        "a": "Om vi inte har kommit överens om en avgift blir ditt konto skrivskyddat. Inget raderas, och vi kan förlänga provperioden om du behöver mer tid."
      }
    ]
  },
  "recruitment": {
    "title": "Rekrytering och headhunting · Three Eyes",
    "description": "Rekrytering och headhunting i Norden, Baltikum och Polen. Våra rekryterare söker, gör urval och intervjuar åt dig, och varje CV på din kortlista är kontrollerat.",
    "label": "Rekrytering och headhunting",
    "heading": "Vi hittar personerna. Vi kontrollerar det de berättar.",
    "lead": "Våra rekryterare söker, gör urval och intervjuar åt dig. Varje kandidat på din kortlista kommer med ett redan kontrollerat CV.",
    "process": {
      "label": "Så arbetar vi",
      "steps": [
        {
          "title": "Uppdragsbeskrivning",
          "text": "Vi kommer överens med dig om roll, profil och tidsplan."
        },
        {
          "title": "Rollprofil",
          "text": "Om du vill beskriver ditt team rollen i en PulsAnalys-rekryteringsprofil. Den blir bilden vi söker mot."
        },
        {
          "title": "Sökning",
          "text": "Vi söker i vårt nätverk, i Three Eyes talangpool och på marknaden."
        },
        {
          "title": "Verifierad kortlista",
          "text": "Du får en kortlista där varje kandidats CV är kontrollerat, med PulsAnalys-profil om du bad om en."
        },
        {
          "title": "Intervjuer",
          "text": "Vi håller de första intervjuerna och planerar resten tillsammans med dig."
        },
        {
          "title": "Anställning",
          "text": "Vi stöttar vid erbjudandet och håller kontakten under de första månaderna."
        }
      ]
    },
    "sectors": {
      "label": "Branscher",
      "text": "[REAL DATA NEEDED: sectors and role types the recruitment team covers]"
    },
    "fees": {
      "label": "Avgifter",
      "rows": [
        [
          "Retainer",
          "En del av avgiften vid start, resten vid delmål"
        ],
        [
          "Success fee",
          "Avgift bara när du anställer"
        ],
        [
          "Fast pris",
          "Ett pris för uppdraget"
        ]
      ]
    },
    "contact": {
      "heading": "Berätta om rollen",
      "text": "Berätta om rollen, orten och när personen behöver börja.",
      "button": {
        "label": "Kontakta oss",
        "path": "/about/#contact"
      }
    }
  },
  "pulsanalys": {
    "title": "PulsAnalys rekryteringsprofiler · Three Eyes",
    "description": "Three Eyes erbjuder rekryteringsprofiler från PulsAnalys: ditt team beskriver rollen, kandidaterna besvarar ett DISC-baserat frågeformulär och de två jämförs. I vår rekrytering och på vår rekryteringsplattform.",
    "label": "PulsAnalys-profiler",
    "heading": "Vad rollen kräver, och hur en kandidat arbetar.",
    "lead": "Three Eyes erbjuder rekryteringsprofilen från PulsAnalys, ett Stockholmsföretag bakom DISC-baserade beteendeprofiler. Vi använder den i vår egen rekrytering, och företag på vår rekryteringsplattform kan beställa den för vilket jobb som helst.",
    "process": {
      "label": "Så fungerar det",
      "steps": [
        {
          "title": "Teamet beskriver rollen",
          "text": "Varje person som ska arbeta med den nyanställda svarar på hur de ser på rollen."
        },
        {
          "title": "En kravprofil",
          "text": "PulsAnalys sammanställer svaren till en bild av de styrkor och drivkrafter som rollen kräver. Teamet stämmer av den mot sina mål innan sökningen börjar."
        },
        {
          "title": "Kandidatens personprofil",
          "text": "Kandidaterna på kortlistan besvarar ett frågeformulär. Deras profil visar deras styrkor och hur de brukar agera och anpassa sig i arbetet."
        },
        {
          "title": "Jämförda sida vid sida",
          "text": "Kravprofilen och varje kandidats profil jämförs och visar styrkor och utvecklingsområden. Ditt team använder den för att förbereda intervjuerna."
        }
      ]
    },
    "where": {
      "label": "Var du får den",
      "rows": [
        [
          "I vår rekrytering",
          "En del av uppdraget när du ber om det"
        ],
        [
          "På rekryteringsplattformen",
          "Ett betalt tillval på valfritt jobb eller kandidat"
        ],
        [
          "Pris",
          "Sätts av PulsAnalys och visas innan du beställer"
        ],
        [
          "Resultat",
          "En PDF i jobbet eller i kandidatens akt"
        ],
        [
          "Frågeformulärets språk",
          "[REAL DATA NEEDED: languages from PulsAnalys]"
        ],
        [
          "Tid för kandidaten",
          "[REAL DATA NEEDED: from PulsAnalys]"
        ]
      ]
    },
    "use": {
      "label": "Så använder vi den",
      "text": "En profil beskriver beteenden och preferenser. Vi använder den för att förbereda bättre frågor och samtal, tillsammans med intervjuer, referenser och det kontrollerade CV:t. Den är aldrig det enda skälet att välja eller välja bort en kandidat."
    },
    "about": {
      "label": "Om PulsAnalys",
      "text": "PulsAnalys AB finns i Stockholm. Förutom rekryteringsprofilen gör företaget person-, team- och 360-profiler, och håller kurser i att arbeta med DISC.",
      "link": {
        "label": "pulsanalys.se",
        "path": "https://pulsanalys.se/"
      }
    },
    "contact": {
      "heading": "Lägg till en rollprofil i din nästa rekrytering",
      "text": "Berätta om rollen och vilka som ska arbeta med den nyanställda. Vi lägger upp profilen tillsammans med PulsAnalys.",
      "button": {
        "label": "Kontakta oss",
        "path": "/about/#contact"
      },
      "secondary": {
        "label": "Rekryteringsplattformen",
        "path": "/platform/"
      }
    }
  },
  "verify": {
    "title": "Kontrollera en rapportkod · Three Eyes",
    "label": "För arbetsgivare",
    "heading": "Kontrollera en kandidats rapport.",
    "lead": "Ange koden från kandidatens CV eller skanna QR-koden på rapporten. Du loggar in eller registrerar dig och ser sedan rapporten.",
    "see": {
      "heading": "Det här ser du",
      "rows": [
        [
          "Varje rad i CV:t",
          "Verifierad eller Ej verifierad"
        ],
        [
          "Hur den kontrollerades",
          "Metod, datum och verifierare"
        ],
        [
          "Underlag",
          "Visas med personuppgifter maskerade"
        ],
        [
          "Kontakter",
          "Efter roll, med namn bara där kontakten har godkänt det"
        ]
      ]
    },
    "rules": {
      "heading": "Regler för visning",
      "points": [
        "Du behöver registrera dig eller logga in först.",
        "Rapporter kan läsas men inte laddas ner. Varje sida har en vattenstämpel.",
        "Kandidaten kan se att ditt företag har öppnat rapporten.",
        "Koder slutar fungera när kandidaten skapar en ny eller när rapporten löper ut."
      ]
    }
  },
  "trust": {
    "end": {
      "heading": "Fråga oss hur en kontroll går till",
      "text": "Vi förklarar alla metoder på den här sidan, och vilka uppgifter vi har om dig.",
      "button": {
        "label": "Kontakta oss",
        "path": "/about/#contact"
      }
    },
    "title": "Så verifierar vi · Three Eyes",
    "label": "Förtroende",
    "heading": "Så verifierar vi, och vad det betyder.",
    "lead": "Vi är ett verifieringsföretag, så den här sidan måste vara exakt. Om något här är oklart, skriv till oss.",
    "sections": [
      {
        "id": "verification",
        "title": "Så går verifieringen till",
        "body": [
          "Programvara läser CV:t och listar varje uppgift som en separat rad. Den söker sedan efter bekräftelse i offentliga källor, som bolagsregister och examensregister.",
          "Vi ber kandidaten om dokument och kontakter som vi inte hittade. En utbildad verifierare kontaktar sedan skolor, arbetsgivare och utfärdare direkt.",
          "När en rad bara bekräftas genom ett telefonsamtal granskar en andra verifierare ärendet innan raden kan markeras som Verifierad. Samtal loggas men spelas inte in."
        ]
      },
      {
        "id": "meaning",
        "title": "Vad Verifierad betyder",
        "body": [
          "Verifierad betyder att vi har kontrollerat raden, bekräftat den med en källa och sparar underlaget. Ej verifierad betyder att vi inte kunde bekräfta den. Det betyder inte att raden är felaktig.",
          "En rapport med CV-sigill visar vad vi kom fram till. Den är ingen garanti om kandidaten, och Three Eyes tar inget ekonomiskt ansvar för anställningsbeslut. [LAWYER: final wording for consumers and employers in each market]"
        ]
      },
      {
        "id": "evidence",
        "title": "Vår standard för underlag",
        "body": [
          "[REAL DATA NEEDED: evidence standard per item type, approved by the head of verification]"
        ]
      },
      {
        "id": "ai",
        "title": "Så använder vi AI",
        "body": [
          "Vi använder AI för att läsa CV:n och föreslå vilka rader som behöver kontrolleras. En människa granskar varje förslag. AI markerar aldrig en rad som Verifierad och avvisar aldrig en kandidat.",
          "I rekryteringsplattformen väljer företagen sin egen AI-leverantör eller stänger av AI. Vi visar vilken modell som användes och varför den gav varje förslag."
        ]
      },
      {
        "id": "privacy",
        "title": "Integritet och dina uppgifter",
        "body": [
          "Våra databaser och vår fillagring finns inom EU. Vi sparar personuppgifter bara så länge lagen i respektive land tillåter, och raderar dem automatiskt därefter.",
          "Du kan se, ladda ner och radera dina uppgifter från ditt konto när du vill. [REAL DATA NEEDED: data protection contact]"
        ]
      },
      {
        "id": "security",
        "title": "Säkerhet",
        "body": [
          "[REAL DATA NEEDED: security measures, certifications and audit status once in place]"
        ]
      },
      {
        "id": "accessibility",
        "title": "Tillgänglighet",
        "body": [
          "Vi bygger enligt WCAG 2.2 nivå AA. Om något på webbplatsen inte fungerar för dig, säg till så rättar vi det eller ger dig ett annat sätt att göra det.",
          "[REAL DATA NEEDED: accessibility statement with audit date and known issues]"
        ]
      },
      {
        "id": "subprocessors",
        "title": "Underbiträden",
        "body": [
          "[REAL DATA NEEDED: list of sub-processors, purpose and data location]"
        ]
      }
    ]
  },
  "about": {
    "title": "Om oss · Three Eyes",
    "label": "Om Three Eyes",
    "heading": "Tre perspektiv. En sanning.",
    "lead": "Kandidaten känner sin historia. Arbetsgivaren behöver kunna lita på den. Three Eyes står mellan dem som en oberoende tredje blick, genom CV-verifiering, en rekryteringsplattform för HR-team och rekryteringstjänster.",
    "story": {
      "heading": "Varför vi började",
      "text": "[REAL DATA NEEDED: founders' story in their own words]"
    },
    "founders": {
      "heading": "Grundare",
      "text": "[REAL DATA NEEDED: founder names, roles, photos and short bios]"
    },
    "partners": {
      "heading": "Partner",
      "text": "Vi samarbetar med PulsAnalys AB i Stockholm. Deras rekryteringsprofil är vår fjärde tjänst, i vår egen rekrytering och på rekryteringsplattformen. [REAL DATA NEEDED: partner description approved by PulsAnalys]"
    },
    "values": {
      "heading": "Så arbetar vi",
      "items": [
        [
          "Vi skriver bara ner det vi kan bekräfta.",
          "Om vi inte kunde bekräfta något säger vi det."
        ],
        [
          "Kandidater bemöts med respekt.",
          "De ser fynden först och kan rätta dem."
        ],
        [
          "Människor fattar besluten.",
          "Programvaran hjälper till. Den bestämmer inte."
        ]
      ]
    },
    "contact": {
      "heading": "Kontakt",
      "rows": [
        [
          "Allmänt",
          "[REAL DATA NEEDED: email]"
        ],
        [
          "Försäljning och demo",
          "[REAL DATA NEEDED: email]"
        ],
        [
          "Dataskydd",
          "[REAL DATA NEEDED: email]"
        ],
        [
          "Press",
          "[REAL DATA NEEDED: email]"
        ],
        [
          "Kontor",
          "[REAL DATA NEEDED: address, Stockholm]"
        ]
      ]
    },
    "careers": {
      "heading": "Arbeta hos oss",
      "text": "Vi söker verifierare med respektive språk som modersmål på alla våra nio marknader. [REAL DATA NEEDED: open roles]"
    }
  },
  "resources": {
    "title": "Resurser · Three Eyes",
    "label": "Resurser",
    "heading": "Guider för rekrytering i Norden, Baltikum och Polen",
    "lead": "Reglerna för att anställa och kontrollera kandidater skiljer sig mellan länder. Vi skriver praktiska guider för varje marknad, med källor.",
    "planned": [
      "Kontroll av sökande i Sverige: vad som är tillåtet",
      "Finlands regler för insamling av uppgifter om sökande",
      "Lönetransparens: vad som ändras i varje land",
      "Hur länge du får spara uppgifter om sökande, per land"
    ],
    "plannedLabel": "Kommande guider",
    "note": "Varje siffra i våra guider har en angiven källa och ett datum."
  },
  "jobs": {
    "title": "Jobb · Three Eyes",
    "label": "Jobb",
    "heading": "Jobb hos företag som anställer med Three Eyes",
    "lead": "Sök med ett konto. Ditt CV och ditt CV-sigill följer med till varje ansökan.",
    "search": "Sök jobb",
    "searchPlaceholder": "Roll, kompetens eller företag",
    "filters": [
      "Land",
      "Ort",
      "Bransch",
      "Distans",
      "Språk"
    ],
    "empty": "Inga jobb än. Jobbtavlan öppnar när de första företagen publicerar jobb på Three Eyes.",
    "alerts": {
      "heading": "Få nya jobb via e-post",
      "text": "Berätta vad du letar efter så mejlar vi dig när ett matchande jobb publiceras.",
      "label": "E-post",
      "button": "Skapa jobbevakning",
      "note": "Jobbtavlan och bevakningarna öppnar tillsammans med plattformen."
    }
  },
  "login": {
    "title": "Logga in · Three Eyes",
    "heading": "Logga in på Three Eyes",
    "lead": "Ett konto för ansökningar, ditt CV-sigill och ditt företags arbetsyta.",
    "email": "E-post",
    "button": "Skicka en inloggningslänk till mig",
    "or": "Eller",
    "passkey": "Använd en nyckel (passkey)",
    "eid": "Använd e-legitimation",
    "note": "Inloggningen öppnar tillsammans med plattformen. Sidan visar de planerade inloggningssätten.",
    "roles": [
      [
        "Arbetssökande och sökande",
        "Ansökningar, frågor, dokument och ditt CV-sigill"
      ],
      [
        "Företag",
        "Jobb, kandidater och ditt team"
      ],
      [
        "Arbetsgivare som kontrollerar en rapport",
        "Rapporter som kandidater har delat med dig"
      ]
    ]
  },
  "legal": {
    "privacy": {
      "title": "Integritetspolicy",
      "body": "[LAWYER: privacy notice for jobseekers, applicants, company users and employer verifiers]"
    },
    "terms": {
      "title": "Villkor",
      "body": "[LAWYER: terms for jobseekers, customer companies and employer verifiers, including withdrawal and refund terms]"
    },
    "cookies": {
      "title": "Kakor",
      "body": "Vi använder bara de kakor som behövs för att webbplatsen ska fungera. [LAWYER: cookie policy and list]"
    }
  },
  "notFound": {
    "title": "Sidan hittades inte · Three Eyes",
    "heading": "Vi hittade inte den sidan.",
    "text": "Den kan ha flyttats, eller så är länken fel.",
    "home": "Gå till startsidan"
  },
  "meta": {
    "siteName": "Three Eyes",
    "defaultDescription": "Three Eyes verifierar CV:n, ger HR-team en rekryteringsplattform med inbyggd verifiering, rekryterar åt företag och erbjuder rekryteringsprofiler från PulsAnalys. För arbetsgivare och arbetssökande i Norden, Baltikum och Polen."
  },
  "common": {
    "skipToContent": "Hoppa till innehållet",
    "language": "Språk",
    "chooseLanguage": "Välj språk",
    "menu": "Meny",
    "close": "Stäng",
    "logIn": "Logga in",
    "verified": "Verifierad",
    "notVerified": "Ej verifierad",
    "draftLanguageNotice": "Den här sidan finns ännu inte på ditt språk. Du läser den engelska versionen.",
    "sample": "Exempel",
    "checking": "Kontrolleras",
    "codeForm": {
      "label": "Rapportkod",
      "placeholder": "7KQ4 M2XD",
      "submit": "Öppna rapporten"
    },
    "inclVat": "inkl. moms"
  },
  "nav": {
    "jobseekers": "CV-sigill",
    "jobs": "Jobb",
    "platform": "Rekryteringsplattform",
    "recruitment": "Rekrytering",
    "pricing": "Priser",
    "trust": "Så verifierar vi",
    "checkCode": "Kontrollera en rapportkod",
    "menus": [
      {
        "label": "Arbetssökande",
        "intro": {
          "title": "CV-sigill",
          "text": "Varje rad i ditt CV kontrollerad. En kod för alla arbetsgivare.",
          "path": "/cv-seal/"
        },
        "links": [
          [
            "För yrkespersoner",
            "/cv-seal/professionals/",
            "Låt din bakgrund tala före intervjun"
          ],
          [
            "För internationella talanger",
            "/cv-seal/international/",
            "Gör erfarenhet från utlandet lätt att lita på"
          ],
          [
            "För nyutexaminerade",
            "/cv-seal/graduates/",
            "Din examen och praktik, bekräftade"
          ],
          [
            "Jobb",
            "/jobs/",
            "Sök med ett konto"
          ]
        ]
      },
      {
        "label": "Företag",
        "intro": {
          "title": "Rekryteringsplattform",
          "text": "Kostnadsfri att använda. Betala bara när du anställer.",
          "path": "/platform/"
        },
        "links": [
          [
            "För byråer",
            "/platform/agencies/",
            "Verifierade kortlistor och en kundportal"
          ],
          [
            "Rekrytering och headhunting",
            "/recruitment/",
            "Vi hittar personerna och kontrollerar deras CV:n"
          ],
          [
            "PulsAnalys-profiler",
            "/pulsanalys/",
            "Vad rollen kräver, och hur en kandidat arbetar"
          ],
          [
            "Priser",
            "/pricing/",
            "Enkla priser, redovisade i sin helhet"
          ],
          [
            "Kontrollera en rapportkod",
            "/verify/",
            "Se en rapport som en kandidat har delat med dig"
          ]
        ]
      },
      {
        "label": "Förtroende",
        "intro": {
          "title": "Så verifierar vi",
          "text": "Vad Verifierad betyder, och vad det inte betyder.",
          "path": "/trust/"
        },
        "links": [
          [
            "Standard för underlag",
            "/trust/#evidence",
            "Vad vi godtar som bevis"
          ],
          [
            "Så använder vi AI",
            "/trust/#ai",
            "Programvaran föreslår, människor beslutar"
          ],
          [
            "Integritet och dina uppgifter",
            "/trust/#privacy",
            "Lagras inom EU, raderas i tid"
          ],
          [
            "Tillgänglighet",
            "/trust/#accessibility",
            "Byggd enligt WCAG 2.2 AA"
          ]
        ]
      }
    ],
    "about": "Om oss"
  },
  "footer": {
    "tagline": "Verifierade talanger. Rekrytering att lita på.",
    "groups": [
      {
        "title": "Arbetssökande",
        "links": [
          [
            "CV-sigill",
            "/cv-seal/"
          ],
          [
            "För yrkespersoner",
            "/cv-seal/professionals/"
          ],
          [
            "För internationella talanger",
            "/cv-seal/international/"
          ],
          [
            "För nyutexaminerade",
            "/cv-seal/graduates/"
          ],
          [
            "Jobb",
            "/jobs/"
          ]
        ]
      },
      {
        "title": "Företag",
        "links": [
          [
            "Rekryteringsplattform",
            "/platform/"
          ],
          [
            "För byråer",
            "/platform/agencies/"
          ],
          [
            "Rekrytering och headhunting",
            "/recruitment/"
          ],
          [
            "PulsAnalys-profiler",
            "/pulsanalys/"
          ],
          [
            "Priser",
            "/pricing/"
          ],
          [
            "Kontrollera en rapportkod",
            "/verify/"
          ]
        ]
      },
      {
        "title": "Three Eyes",
        "links": [
          [
            "Om oss",
            "/about/"
          ],
          [
            "Så verifierar vi",
            "/trust/"
          ],
          [
            "Resurser",
            "/resources/"
          ],
          [
            "Kontakt",
            "/about/#contact"
          ]
        ]
      },
      {
        "title": "Juridiskt",
        "links": [
          [
            "Integritetspolicy",
            "/legal/privacy/"
          ],
          [
            "Villkor",
            "/legal/terms/"
          ],
          [
            "Kakor",
            "/legal/cookies/"
          ],
          [
            "Tillgänglighet",
            "/trust/#accessibility"
          ]
        ]
      }
    ],
    "company": "[REAL DATA NEEDED: registered company name, org. no., address]",
    "dataNote": "Dina uppgifter lagras inom EU."
  },
  "home": {
    "title": "Three Eyes · CV-verifiering, rekryteringsplattform och rekrytering",
    "hero": {
      "heading": "Rekrytering på verifierade fakta.",
      "label": "Three Eyes · Norden, Baltikum och Polen",
      "lead": "Three Eyes är ett oberoende företag av människor som arbetar för arbetsgivare och arbetssökande. Vi verifierar CV:n, levererar rekryteringsprogram till HR-avdelningar, rekryterar åt företag och erbjuder rekryteringsprofiler från PulsAnalys. Programvaran hjälper till med läsandet. Människor fattar varje beslut.",
      "servicesLabel": "Våra tjänster",
      "primary": "Verifiera mitt CV",
      "secondary": "Rekryteringsplattform",
      "links": [
        [
          "CV-sigillet, för arbetssökande",
          "/cv-seal/"
        ],
        [
          "Rekryteringsplattformen, för företag",
          "/platform/"
        ]
      ]
    },
    "report": {
      "caption": "Utdrag ur en rapport med CV-sigill, med verifierarens anteckningar. Exempeldata.",
      "title": "Rapport med CV-sigill",
      "candidate": "Exempelkandidat",
      "code": "Report code 7KQ4 M2XD · valid until Oct 2029",
      "lines": [
        {
          "item": "Civilingenjör, industriell ekonomi",
          "sub": "2015–2017",
          "verified": true,
          "note": "Bekräftad med universitetets studieadministration",
          "date": "12 okt. 2026"
        },
        {
          "item": "Logistikanalytiker",
          "sub": "Example Logistics AB · 2019–2023",
          "verified": true,
          "note": "Bekräftad av tidigare arbetsgivares HR. Granskad av en andra verifierare.",
          "date": "13 okt. 2026"
        },
        {
          "item": "Svenska, yrkesmässig nivå",
          "sub": "Språkcertifikat",
          "verified": true,
          "note": "Certifikatet kontrollerat med utfärdaren",
          "date": "13 okt. 2026"
        },
        {
          "item": "Projektledare, lagersystem",
          "sub": "2021–2022",
          "verified": false,
          "note": "Arbetsgivaren svarade inte inom tidsfristen",
          "date": "14 okt. 2026"
        }
      ],
      "summary": "3 av 4 rader verifierade",
      "signed": "Godkänd av verifierare"
    },
    "people": {
      "label": "Vem som gör arbetet",
      "heading": "Bakom varje kontroll finns ett namn.",
      "lead": "Three Eyes är ett företag av människor. Våra verifierare ringer registratorerna, skolorna och de tidigare cheferna. Våra rekryterare gör urval och intervjuar de personer de föreslår. När en rapport utfärdas har en namngiven verifierare skrivit under den.",
      "text": [
        "Vi använder AI där det sparar timmar utan att kosta omdöme. Den delar upp ett CV i separata rader och pekar ut de uppgifter som behöver granskas närmare. Den markerar aldrig en rad som Verifierad och avvisar aldrig en kandidat. De besluten ligger kvar hos en människa.",
        "En anställning avgör var någon ska tillbringa sina arbetsdagar. Det förtjänar människor som lyssnar noga och lyfter telefonen när ett dokument inte räcker. Det är det arbete vi har valt, och vi gör det själva."
      ],
      "rows": [
        [
          "Vem som bekräftar en rad",
          "En verifierare på Three Eyes, tillsammans med källan"
        ],
        [
          "En rad som bara bekräftats per telefon",
          "Granskas av en andra verifierare"
        ],
        [
          "Vem som tar fram en kortlista",
          "En rekryterare som har bedömt varje kandidat"
        ],
        [
          "Vad AI gör",
          "Läser och sorterar. En människa beslutar"
        ]
      ]
    },
    "statement": {
      "label": "Det som förenar dem",
      "text": "En standard bakom varje tjänst. Vi kontrollerar det som står i ett CV med de personer som kan bekräfta det, och vi sparar underlaget.",
      "marks": [
        "standard",
        "underlaget."
      ]
    },
    "pillars": {
      "label": "Våra tjänster",
      "detailHeading": "Så fungerar varje tjänst",
      "caption": "Exempeldata.",
      "items": [
        {
          "who": "För arbetssökande",
          "name": "CV-verifiering",
          "short": "Vi bekräftar varje rad i ett CV med dess källa.",
          "text": "Varje rad i ett CV bekräftad med sin källa. En rapportkod att dela med vilken arbetsgivare som helst.",
          "link": "Om CV-sigillet",
          "path": "/cv-seal/",
          "doc": {
            "title": "Rapport med CV-sigill",
            "rows": [
              [
                "Civilingenjör, industriell ekonomi",
                "Verifierad",
                true
              ],
              [
                "Logistikanalytiker",
                "Verifierad",
                true
              ],
              [
                "Projektledare",
                "Ej verifierad",
                false
              ]
            ]
          }
        },
        {
          "who": "För HR-team",
          "name": "Rekryteringsplattform",
          "short": "Programvara för HR-avdelningar som sköter sin egen rekrytering.",
          "text": "Jobb, kandidater, intervjuer och erbjudanden i ett system, med kontrollerna inbyggda. Ingen avgift förrän du anställer.",
          "link": "Om rekryteringsplattformen",
          "path": "/platform/",
          "doc": {
            "title": "Logistikanalytiker · kortlista",
            "rows": [
              [
                "Kandidat A",
                "5 av 5 verifierade",
                true
              ],
              [
                "Kandidat B",
                "4 av 5 verifierade",
                false
              ],
              [
                "Kandidat C",
                "Kontrolleras",
                false
              ]
            ]
          }
        },
        {
          "who": "För rekryterande chefer",
          "name": "Rekrytering",
          "short": "Vi hittar, bedömer och presenterar kandidater åt dig.",
          "text": "Våra rekryterare söker, gör urval och intervjuar åt dig. Varje CV på din kortlista kommer kontrollerat.",
          "link": "Om vår rekryteringstjänst",
          "path": "/recruitment/",
          "doc": {
            "title": "Sökning · Logistikchef",
            "rows": [
              [
                "Uppdrag och profil",
                "Överenskommet",
                false
              ],
              [
                "Sökning och intervjuer",
                "Klart",
                false
              ],
              [
                "Kortlista, CV:n kontrollerade",
                "Skickad",
                true
              ]
            ]
          }
        },
        {
          "who": "För rekryteringsteam",
          "name": "PulsAnalys-profiler",
          "short": "Jämför vad rollen kräver med hur en kandidat arbetar.",
          "text": "Rekryteringsprofiler från vår partner PulsAnalys, baserade på DISC. Ditt team beskriver rollen, kandidaterna besvarar ett frågeformulär och de två jämförs.",
          "link": "Om PulsAnalys-profiler",
          "path": "/pulsanalys/",
          "doc": {
            "title": "Platschef · rollprofil",
            "rows": [
              [
                "Svar från teamet",
                "6 av 6",
                true
              ],
              [
                "Kravprofil",
                "Klar",
                true
              ],
              [
                "Kandidat A, personprofil",
                "Jämförd",
                false
              ]
            ]
          }
        }
      ]
    },
    "apart": {
      "label": "Det som skiljer oss åt",
      "heading": "Vad CV:t säger, och hur personen arbetar.",
      "lead": "I de flesta rekryteringar jämförs CV:n. Vi lägger fram två saker till för dem som beslutar: varje uppgift kontrollerad med sin källa, och en PulsAnalys-profil som jämför kandidaten med det teamet säger att rollen kräver.",
      "text": "PulsAnalys AB i Stockholm gör DISC-baserade profiler för personer, team och rekrytering. Deras rekryteringsprofil ingår i vår egen rekrytering, och företag på vår rekryteringsplattform kan beställa den för vilket jobb som helst.",
      "rows": [
        [
          "Vad CV:t säger",
          "Kontrollerat med källan av en verifierare"
        ],
        [
          "Vad rollen kräver",
          "En PulsAnalys-rekryteringsprofil, utifrån teamets svar"
        ],
        [
          "Hur kandidaten arbetar",
          "En PulsAnalys-personprofil"
        ],
        [
          "Vem som beslutar",
          "Ert rekryteringsteam, med alla tre framför sig"
        ]
      ],
      "link": "Om PulsAnalys-profiler"
    },
    "sees": {
      "heading": "Samma rapport, var du än möter kandidaten",
      "text": "En rapport listar varje rad i CV:t, dess status och verifierarens anteckning. Arbetssökande delar den med en kod, HR-team ser den i plattformen, och den följer med varje kortlista som våra rekryterare skickar.",
      "link": "Så verifierar vi"
    },
    "recruitmentFacts": {
      "heading": "Rekrytering",
      "text": "För företag som vill att vi hittar personerna och driver processen.",
      "rows": [
        [
          "Avgiftsmodeller",
          "Retainer, success fee eller fast pris"
        ],
        [
          "Kortlista",
          "Varje CV kontrollerat innan du ser det"
        ],
        [
          "Marknader",
          "Norden, Baltikum och Polen"
        ]
      ],
      "link": "Om vår rekryteringstjänst"
    },
    "services": [
      {
        "who": "För arbetssökande",
        "name": "CV-sigill",
        "text": "Låt kontrollera ditt CV en gång och dela en rapportkod med vilken arbetsgivare som helst.",
        "path": "/cv-seal/"
      },
      {
        "who": "För arbetsgivare",
        "name": "Rekryteringsplattform",
        "text": "Publicera tjänster, granska kandidater och se vilka uppgifter som har bekräftats. Ingen avgift förrän du anställer.",
        "path": "/platform/"
      },
      {
        "who": "För rekryterande chefer",
        "name": "Rekrytering",
        "text": "Vi driver sökningen tillsammans med dig, och varje CV på kortlistan kommer kontrollerat.",
        "path": "/recruitment/"
      },
      {
        "who": "För rekryteringsteam",
        "name": "PulsAnalys-profiler",
        "text": "Jämför vad rollen kräver med hur varje kandidat arbetar, i vår rekrytering eller på plattformen.",
        "path": "/pulsanalys/"
      }
    ],
    "routes": [
      {
        "title": "Arbetssökande",
        "text": "Låt kontrollera ditt CV en gång och dela sedan rapporten med arbetsgivare genom en personlig kod.",
        "link": [
          "Om CV-sigillet",
          "/cv-seal/"
        ]
      },
      {
        "title": "Företag",
        "text": "En rekryteringsplattform med inbyggd verifiering. Den är kostnadsfri att använda. Du betalar en avgift när du anställer.",
        "link": [
          "Om rekryteringsplattformen",
          "/platform/"
        ]
      },
      {
        "title": "Arbetsgivare med en kod",
        "text": "Ange koden som en kandidat har gett dig för att öppna rapporten.",
        "inputLabel": "Rapportkod",
        "placeholder": "7KQ4 M2XD",
        "submit": "Öppna rapporten"
      }
    ],
    "how": {
      "heading": "Tre kontroller för varje rad",
      "intro": "En rad markeras som Verifierad först när en källa har bekräftat den och underlaget är sparat.",
      "steps": [
        {
          "title": "Offentliga register",
          "text": "Vi listar varje uppgift i CV:t och letar efter den i offentliga källor, som bolags- och examensregister."
        },
        {
          "title": "Dokument från kandidaten",
          "text": "Där registren inte räcker ber vi kandidaten om dokument eller om en kontakt hos källan."
        },
        {
          "title": "Bekräftelse av en verifierare",
          "text": "En verifierare kontaktar universitetet, arbetsgivaren eller utfärdaren, dokumenterar vad de bekräftade och skriver under rapporten."
        }
      ],
      "note": "En rad som vi inte kan bekräfta markeras som Ej verifierad, med skälet."
    },
    "meaning": {
      "heading": "Vad Verifierad betyder",
      "text": "Verifierad betyder att vi har bekräftat uppgiften med en källa och sparar underlaget. Det är ingen bedömning av personen och ingen garanti.",
      "source": "Ur vår verifieringsstandard",
      "link": "Vår verifieringsstandard"
    },
    "seal": {
      "heading": "CV-verifiering",
      "text": "För arbetssökande som vill att arbetsgivare ska se en kontrollerad bakgrund.",
      "rows": [
        [
          "Pris",
          "1 490 kr inkl. moms"
        ],
        [
          "Giltigt i",
          "36 månader"
        ],
        [
          "Klar",
          "10 arbetsdagar efter ditt sista svar"
        ],
        [
          "Rapport för ett uppdaterat CV",
          "690 kr"
        ],
        [
          "Rapportens språk",
          "Ditt CV:s språk och engelska"
        ]
      ],
      "link": "Om CV-sigillet"
    },
    "pulsFacts": {
      "heading": "PulsAnalys-profiler",
      "text": "För rekryteringsteam som vill jämföra rollen med kandidaten.",
      "rows": [
        [
          "Baserad på",
          "DISC, från PulsAnalys AB, Stockholm"
        ],
        [
          "Beställs",
          "I vår rekrytering eller på plattformen"
        ],
        [
          "Pris",
          "Sätts av PulsAnalys och visas innan du beställer"
        ]
      ],
      "link": "Om PulsAnalys-profiler"
    },
    "companies": {
      "heading": "Rekryteringsplattform",
      "text": "För HR-team som sköter sin egen rekrytering, med verifiering i varje steg.",
      "rows": [
        [
          "Kostnad",
          "Ingen avgift förrän du anställer"
        ],
        [
          "Kostnadsfri provperiod",
          "Tre månader, inget kort"
        ],
        [
          "Data",
          "Lagras inom EU"
        ],
        [
          "AI",
          "Din egen modell, eller ingen"
        ]
      ],
      "link": "Om rekryteringsplattformen"
    }
  }
};
