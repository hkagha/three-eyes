import type { Copy } from "./en";

/**
 * no copy, written from the English on 2026-12-04.
 * Waiting for a native copywriter's review before launch (decision log, Q37 revised).
 * Generated from the English structure: paths, ids and links stay as in en.ts.
 */
export const no: Copy = {
  "cvSeal": {
    "toc": {
      "label": "På denne siden",
      "links": [
        [
          "Hvem den er for",
          "#for"
        ],
        [
          "Hva vi sjekker",
          "#checked"
        ],
        [
          "Slik fungerer det",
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
          "Hvis en linje ikke kan bekreftes",
          "#not-confirmed"
        ],
        [
          "Spørsmål",
          "#faq"
        ]
      ]
    },
    "tabs": [
      {
        "label": "Utdanning",
        "example": "Sivilingeniør, industriell økonomi, 2017",
        "method": "Bekreftet med universitetets studieadministrasjon",
        "evidence": "Utskrift fra vitnemålsregisteret lagret",
        "time": "Som regel den raskeste linjen å bekrefte"
      },
      {
        "label": "Stillinger",
        "example": "Logistikkanalytiker, 2019–2023",
        "method": "Bekreftet med tidligere arbeidsgivers HR",
        "evidence": "Samtalelogg, gjennomgått av en annen verifikator",
        "time": "Avhenger av hvor raskt arbeidsgiveren svarer"
      },
      {
        "label": "Språk",
        "example": "Svensk, profesjonelt nivå",
        "method": "Sertifikatet sjekket med utstederen",
        "evidence": "Kopi av sertifikatet lagret",
        "time": "Går raskt når du laster opp sertifikatet"
      },
      {
        "label": "Sertifiseringer",
        "example": "PRINCE2 Practitioner",
        "method": "Sjekket i utstederens offentlige register",
        "evidence": "Registeroppføring lagret",
        "time": "Bekreftes som regel på nett"
      }
    ],
    "tabsLabels": {
      "item": "På CV-en din",
      "method": "Slik sjekker vi det",
      "evidence": "Dokumentasjon vi lagrer",
      "time": "Tid"
    },
    "illustration": "Illustrasjon. En ekte anonymisert rapport erstatter den før lansering.",
    "activity": {
      "title": "Hvem som har åpnet rapporten din",
      "rows": [
        [
          "Selskap A",
          "Åpnet i dag, 09.42"
        ],
        [
          "Selskap B",
          "Åpnet mandag, 14.10"
        ]
      ],
      "regenerate": "Ny kode"
    },
    "message": {
      "from": "Three Eyes",
      "text": "Vi har ikke kunnet bekrefte dette ennå. Dette trenger vi fra deg.",
      "line": "Prosjektleder, lagersystem",
      "actions": [
        "Legg til en kontakt",
        "Last opp et dokument",
        "Fjern linjen"
      ]
    },
    "title": "CV-segl · Three Eyes",
    "description": "La Three Eyes sjekke hver linje i CV-en din, og del resultatet med arbeidsgivere gjennom én kode. 1 490 SEK inkl. mva., gyldig i 36 måneder.",
    "hero": {
      "label": "For jobbsøkere",
      "heading": "CV-segl",
      "lead": "Vi bekrefter utdanningen, stillingene, språkene og sertifiseringene dine med menneskene og registrene bak dem. Arbeidsgivere skriver inn koden din og ser hva som ble bekreftet, hvordan og når.",
      "cta": {
        "label": "Verifiser CV-en min",
        "path": "/login/?next=seal"
      },
      "secondary": {
        "label": "Se en eksempelrapport",
        "path": "/cv-seal/#sample"
      }
    },
    "statement": {
      "label": "Hva seglet er",
      "text": "CV-en din, sjekket linje for linje med skolene, arbeidsgiverne og utstederne bak den. Med én kode kan en arbeidsgiver se hva som ble bekreftet.",
      "marks": [
        "sjekket",
        "kode"
      ]
    },
    "audiences": {
      "label": "Hvem den er for",
      "items": [
        {
          "title": "Erfarne fagfolk",
          "text": "For seniorroller og tillitsstillinger, der arbeidsgivere sjekker referanser grundig.",
          "path": "/cv-seal/professionals/"
        },
        {
          "title": "Internasjonale talenter",
          "text": "For deg med utdanning eller arbeidsgivere utenfor landet der du søker jobb.",
          "path": "/cv-seal/international/"
        },
        {
          "title": "Nyutdannede",
          "text": "For den første jobben, med grad, praksis og språk bekreftet.",
          "path": "/cv-seal/graduates/"
        }
      ]
    },
    "checked": {
      "label": "Hva vi sjekker",
      "heading": "Hva vi sjekker",
      "intro": "Hver linje i rapporten din merkes Verifisert eller Ikke verifisert. Det finnes ikke noe midt imellom, og for hver verifisert linje er dokumentasjonen lagret.",
      "rows": [
        [
          "Grader og vitnemål",
          "Bekreftes med skolen eller det nasjonale registeret"
        ],
        [
          "Stillinger og datoer",
          "Bekreftes med arbeidsgiveren, eller med lønns- eller kontraktsdokumenter du leverer"
        ],
        [
          "Titler og ansvarsområder",
          "Bekreftes med en tidligere leder eller HR-kontakt du oppgir"
        ],
        [
          "Språk",
          "Sertifikat lagret, eller et testresultat fra en anerkjent tilbyder"
        ],
        [
          "Sertifiseringer og lisenser",
          "Bekreftes med utstederen eller det offentlige registeret"
        ],
        [
          "Offentlige profiler og tilstedeværelse på nett",
          "Sammenlignet med det som står i CV-en din"
        ]
      ],
      "note": "Vi sjekker ikke politiattest eller strafferegister. Hvis et slikt dokument lastes opp, sletter vi det."
    },
    "sample": {
      "label": "Eksempelrapport",
      "heading": "Dette ser arbeidsgiveren",
      "text": "En forside med koden din og QR-kode, et sammendrag og deretter hver linje i CV-en din med status, hvordan den ble sjekket og dato. Rapporten er på CV-ens språk, med en gratis engelsk versjon.",
      "placeholder": "[REAL DATA NEEDED: anonymised sample report from a real case, approved by the candidate]"
    },
    "process": {
      "label": "Slik fungerer det",
      "heading": "Slik fungerer det",
      "steps": [
        {
          "title": "Opprett en konto og last opp CV-en din",
          "text": "PDF, Word eller et bilde. Du sjekker det vi har lest, og retter det vi har fått feil."
        },
        {
          "title": "Betal én gang",
          "text": "Kort eller den lokale betalingsmåten din. Kontrollen starter med en gang."
        },
        {
          "title": "Svar på spørsmålene våre",
          "text": "Vi ber om dokumenter og kontakter vi ikke finner selv. Du svarer i kontoen din."
        },
        {
          "title": "Få rapporten og koden din",
          "text": "Innen 10 virkedager etter ditt siste svar. Del koden med de arbeidsgiverne du velger."
        }
      ]
    },
    "price": {
      "label": "Pris",
      "amount": "1 490 SEK",
      "note": "Én betaling, inkl. mva. Priser i din valuta vises i kassen.",
      "rows": [
        [
          "Gyldig i",
          "36 måneder"
        ],
        [
          "Rapport for en oppdatert CV",
          "690 SEK"
        ],
        [
          "Ny kode, så gamle lenker slutter å virke",
          "Høyst én gang i måneden"
        ],
        [
          "Kontroll med BankID",
          "Valgfritt"
        ]
      ]
    },
    "control": {
      "label": "Din kontroll",
      "heading": "Din kontroll",
      "points": [
        "Arbeidsgivere trenger koden din og må logge inn for å åpne rapporten.",
        "Du ser hvilke selskaper som har åpnet den, og når.",
        "Arbeidsgivere kan lese rapporten, men ikke laste den ned.",
        "Lag en ny kode når du vil, én gang i måneden.",
        "Slett kontoen og dataene dine når du vil."
      ]
    },
    "notConfirmed": {
      "label": "Hvis en linje ikke kan bekreftes",
      "heading": "Hvis en linje ikke kan bekreftes",
      "text": "Hvis en kilde ikke svarer eller sier noe annet enn CV-en din, spør vi deg før noe publiseres. Du kan rette linjen eller fjerne den fra rapporten. Linjer vi ikke kunne bekrefte, merkes Ikke verifisert og skjules aldri."
    },
    "faq": {
      "heading": "Spørsmål",
      "items": [
        {
          "q": "Kan jeg få pengene tilbake?",
          "a": "Kontrollen starter så snart du har betalt, og det godtar du i kassen. [LAWYER: final wording on withdrawal and refunds under Directive 2011/83/EU art. 14(3)]"
        },
        {
          "q": "Hva betyr Verifisert?",
          "a": "Det betyr at vi har bekreftet linjen med en kilde og lagrer dokumentasjonen. Det er ingen garanti om deg som person eller som ansatt. Les mer på siden vår om hvordan vi verifiserer."
        },
        {
          "q": "Hvem kan se dataene mine?",
          "a": "Verifikatorene våre mens de jobber med saken din, og arbeidsgiverne du gir koden din til. Dataene dine lagres i EU."
        },
        {
          "q": "Trenger jeg BankID?",
          "a": "Nei. Innlogging med BankID er valgfritt. Hvis du bruker det, viser rapporten at identiteten din er bekreftet."
        },
        {
          "q": "Hva om min tidligere arbeidsgiver er nedlagt?",
          "a": "Vi ser etter annen dokumentasjon, som offentlige selskapsopplysninger, kontrakter eller lønnsslipper du leverer. Hvis vi ikke kan bekrefte linjen, merkes den Ikke verifisert, og vi forklarer hvorfor."
        }
      ]
    },
    "cta": {
      "heading": "Start med CV-en din",
      "text": "Opprett en konto, last opp CV-en og betal. Kontrollen starter med en gang.",
      "button": {
        "label": "Verifiser CV-en min",
        "path": "/login/?next=seal"
      }
    }
  },
  "sealAudiences": {
    "professionals": {
      "title": "CV-segl for fagfolk · Three Eyes",
      "label": "CV-segl for erfarne fagfolk",
      "heading": "La bakgrunnen din tale før intervjuet.",
      "lead": "Seniorroller og tillitsstillinger betyr ofte uker med referansesjekk. Med et CV-segl ser arbeidsgiveren den bekreftede bakgrunnen din samme dag som du søker.",
      "points": [
        [
          "Hver arbeidsgiver og dato bekreftet",
          "Også selskaper som senere er fusjonert eller nedlagt, der opplysningene finnes."
        ],
        [
          "Ansvar, ikke bare titler",
          "Vi bekrefter hva du gjorde med en tidligere leder eller HR-kontakt du oppgir."
        ],
        [
          "Bruk den i 36 måneder",
          "Én rapport for hver søknad. Oppdater den for 690 SEK når CV-en endres."
        ]
      ],
      "faq": [
        {
          "q": "Blir min nåværende arbeidsgiver kontaktet?",
          "a": "Bare hvis du oppgir dem som kontakt og samtykker. Du bestemmer hvilke kontakter vi bruker."
        },
        {
          "q": "Hvor lang tid tar det?",
          "a": "10 virkedager etter ditt siste svar."
        }
      ]
    },
    "international": {
      "title": "CV-segl for internasjonale talenter · Three Eyes",
      "label": "CV-segl for internasjonale talenter",
      "heading": "Gjør erfaringen din fra utlandet lett å stole på.",
      "lead": "Arbeidsgivere i Norden, Baltikum og Polen kan ofte ikke vurdere en grad eller en arbeidsgiver fra et annet land. Vi bekrefter dem med kilden og viser dokumentasjonen.",
      "points": [
        [
          "Utenlandske grader",
          "Bekreftes med universitetet eller det nasjonale registeret i landet der du studerte."
        ],
        [
          "Arbeidsgivere i utlandet",
          "Kontaktet på sitt eget språk der vi kan, med datoer og rolle bekreftet."
        ],
        [
          "Rapport på CV-ens språk og på engelsk",
          "Slik at arbeidsgivere i alle våre ni markeder kan lese den."
        ]
      ],
      "faq": [
        {
          "q": "Hvilke land kan dere sjekke?",
          "a": "[REAL DATA NEEDED: list of countries and source types the verification team can cover at launch, with typical turnaround]"
        },
        {
          "q": "Tar det lengre tid?",
          "a": "Det kan det, fordi noen kilder svarer sakte. Vi forteller deg hvilke linjer som fortsatt venter, og hvorfor."
        }
      ]
    },
    "graduates": {
      "title": "CV-segl for nyutdannede · Three Eyes",
      "label": "CV-segl for nyutdannede",
      "heading": "Din første jobb, med graden allerede bekreftet.",
      "lead": "Når CV-en er kort, teller hver linje. Vi bekrefter graden, praksisen, deltidsjobbene og språkene dine, slik at arbeidsgivere kan ta dem for god fisk.",
      "points": [
        [
          "Grad og karakterer",
          "Bekreftes med skolen din eller det nasjonale registeret."
        ],
        [
          "Praksis og deltidsjobber",
          "Bekreftes med arbeidsgiveren eller en veileder du oppgir."
        ],
        [
          "Språk",
          "Ut fra sertifikatene dine eller en anerkjent test."
        ]
      ],
      "faq": [
        {
          "q": "Finnes det studentpris?",
          "a": "[REAL DATA NEEDED: decision on student pricing]"
        },
        {
          "q": "Kan jeg legge til masteroppgaven eller prosjekter?",
          "a": "Ja, så lenge det finnes en kilde vi kan sjekke, som skolens publiseringsarkiv."
        }
      ]
    },
    "shared": {
      "back": "Alt om CV-seglet",
      "pointsLabel": "Dette gjør seglet for deg",
      "cta": {
        "label": "Verifiser CV-en min",
        "path": "/login/?next=seal"
      },
      "priceLine": "1 490 SEK inkl. mva. · gyldig i 36 måneder"
    }
  },
  "platform": {
    "title": "Rekrutteringsplattform · Three Eyes",
    "description": "En gratis rekrutteringsplattform med CV-verifisering innebygd. Publiser stillinger, drift karrieresiden din og ansett på bekreftede fakta. Betal bare når du ansetter.",
    "hero": {
      "label": "Rekrutteringsplattform",
      "heading": "Ansett på fakta du kan sjekke.",
      "lead": "Stillinger, karriereside, kandidater, intervjuer og tilbud på ett sted, med verifisering bygget inn i hvert steg. Gratis å bruke. Du betaler bare når du ansetter.",
      "cta": {
        "label": "Start gratis",
        "path": "/platform/#start"
      },
      "secondary": {
        "label": "Se demoen",
        "path": "/platform/demo/"
      },
      "note": "Tre måneder gratis. Ikke noe kort."
    },
    "sample": {
      "role": "Logistikkanalytiker",
      "meta": "Göteborg · 4 på kortlisten · frist 30. nov.",
      "columns": [
        "Kandidat",
        "Steg",
        "Verifiserte linjer"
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
          "Utvelgelse",
          "6 av 6",
          true
        ],
        [
          "Kandidat D",
          "Utvelgelse",
          "Sjekkes",
          false
        ]
      ],
      "caption": "En kortliste i rekrutteringsplattformen. Eksempeldata."
    },
    "problem": {
      "label": "Problemet",
      "heading": "De fleste CV-er blir aldri sjekket.",
      "text": "Det tar tid å sjekke opplysninger, så det skjer ofte sent eller ikke i det hele tatt. Da har du allerede brukt timer på intervjuer. [REAL DATA NEEDED: sourced figure on CV discrepancies in our markets, with citation]"
    },
    "overview": {
      "label": "Hva som er inkludert",
      "heading": "Alt du trenger for å ansette, på ett sted",
      "modules": [
        [
          "Stillinger og karriereside",
          "Publiser stillinger på din egen karriereside, via lenke, i en widget på nettstedet ditt og på Three Eyes' stillingsoversikt."
        ],
        [
          "Kandidatprofiler",
          "CV-er leses inn til strukturerte profiler. Teamet ditt sjekker og retter dem."
        ],
        [
          "360° due diligence",
          "En rapport om hver kandidat fra offentlige kilder: hvert utsagn i CV-en sjekket, en bredere offentlig profil og en lenke til hver kilde."
        ],
        [
          "Rekrutteringsløp",
          "Flytt kandidater fra søknad til ansettelse, med steg du kan tilpasse."
        ],
        [
          "Intervjuer",
          "Bookinglenker, intervjumaler og vurderingsskjemaer."
        ],
        [
          "Tilbud",
          "Tilbudsmaler, godkjenninger og e-signering."
        ],
        [
          "Talentbank",
          "Behold kandidater som samtykker, og få påminnelser før dataene deres må slettes."
        ]
      ]
    },
    "verification": {
      "label": "Verifisering i rekrutteringen",
      "heading": "Se hva som er bekreftet før du booker intervjuet.",
      "points": [
        "Hver kandidatprofil viser hvilke CV-linjer som er bekreftet på nett, og hvilke som må sees nærmere på.",
        "Kjør en 360° due diligence-rapport på hvilken som helst kandidat: karriere, selskaper og styreverv, publikasjoner, nyheter og tilstedeværelse på nett, hvert funn med lenker til kildene.",
        "Send et oppfølgingsspørsmål med ett klikk. Kandidaten svarer i kontoen sin.",
        "Kandidater med CV-segl viser rapporten sin rett i søknaden."
      ]
    },
    "ai": {
      "label": "KI du styrer",
      "heading": "Din KI-modell, dine regler. Eller ingen.",
      "text": "Koble til KI-leverandøren du allerede bruker, eller slå av KI. Hvert forslag kommer med en forklaring, og et menneske tar hver beslutning om en kandidat.",
      "points": [
        [
          "Bruk din egen modell",
          "Velg hvilken leverandør du vil. Vi varsler deg når en modell kjører utenfor EU."
        ],
        [
          "Forklaringer",
          "Se med enkle ord hvorfor en kandidat ble flagget eller rangert."
        ],
        [
          "Mennesker bestemmer",
          "KI avviser aldri en kandidat på egen hånd."
        ]
      ]
    },
    "pulsanalys": {
      "label": "PulsAnalys-profiler",
      "heading": "Hva rollen krever, ved siden av hvordan en kandidat jobber.",
      "text": "Bestill en PulsAnalys-rekrutteringsprofil for en stilling, og personprofiler for kandidatene på kortlisten. Det er et betalt tillegg, priset av PulsAnalys og vist før du bekrefter. Resultatene lagres som PDF i stillingen og i kandidatens mappe, ved siden av intervjunotatene.",
      "link": {
        "label": "Om PulsAnalys-profiler",
        "path": "/pulsanalys/"
      }
    },
    "compliance": {
      "label": "Sikkerhet og etterlevelse",
      "heading": "Bygget for reglene du ansetter under.",
      "rows": [
        [
          "Datalagring",
          "I EU"
        ],
        [
          "Sletting",
          "Slettedatoer per land, med påminnelser og automatisk sletting"
        ],
        [
          "Anonymisert utvelgelse",
          "Slått på som standard frem til intervjusteget"
        ],
        [
          "Lønnsåpenhet",
          "Lønnsfelt påkrevd der loven krever det"
        ],
        [
          "EUs KI-forordning",
          "Menneskelig tilsyn, logging og forklaringer for KI-funksjoner"
        ],
        [
          "Kandidatens samtykke",
          "Landets regler brukes, også Finlands godkjenningssteg"
        ]
      ]
    },
    "pricing": {
      "heading": "Gratis å bruke. Betal bare når du ansetter.",
      "text": "Ingen abonnement og ingen lisenser per bruker. Vi avtaler et honorar per ansettelse med deg, fast eller i prosent. Hvis personen slutter innen tre måneder, får du en kreditt.",
      "link": {
        "label": "Se priser",
        "path": "/pricing/"
      }
    },
    "start": {
      "heading": "Start den gratis prøveperioden",
      "text": "Registrer deg, publiser din første stilling og inviter teamet ditt. Vi tar kontakt i prøveperioden for å avtale honoraret ditt.",
      "button": {
        "label": "Opprett bedriftskonto",
        "path": "/login/?next=company-signup"
      }
    },
    "demo": {
      "heading": "Se den før du registrerer deg",
      "text": "En guidet omvisning i plattformen med et eksempelselskap, fra første stilling til ansettelse. Den spilles av av seg selv, eller du kan bla deg gjennom den.",
      "button": {
        "label": "Se demoen",
        "path": "/platform/demo/"
      }
    }
  },
  "platformDemo": {
    "title": "Omvisning i plattformen · Three Eyes",
    "description": "En guidet omvisning i rekrutteringsplattformen Three Eyes med eksempeldata: stillinger, CV-mottak, CV-banken, kandidatprofiler, verifisering, 360° due diligence-rapporter, rekrutteringsløpet, roller i teamet og innstillinger.",
    "label": "Omvisning i plattformen",
    "heading": "Se plattformen i bruk.",
    "lead": "Følg et eksempelselskap gjennom rekrutteringen, fra første stilling til ansettelse. Omvisningen spilles av av seg selv, eller du kan bla deg gjennom den i ditt eget tempo. Alle navn og tall er eksempeldata.",
    "controls": {
      "play": "Spill av",
      "pause": "Pause",
      "prev": "Tilbake",
      "next": "Neste",
      "restart": "Se igjen",
      "chapters": "Kapitler",
      "step": "Steg",
      "of": "av"
    },
    "sample": "Eksempeldata",
    "chapters": [
      {
        "title": "Arbeidsområdet ditt",
        "lines": [
          "Dette er arbeidsområdet til et eksempelselskap. Oversikten viser åpne stillinger og hvor kandidatene står.",
          "Hver stilling viser hvor mange som er i hvert steg, så du ser hvor rekrutteringen har stoppet opp."
        ]
      },
      {
        "title": "Skriv en annonse",
        "lines": [
          "En ny stilling starter som utkast. Skriv tittel, sted, lønnsspenn og selve annonsen.",
          "Publiser når annonsen er klar. Søknadene kommer da inn på stillingens side."
        ]
      },
      {
        "title": "CV-er kommer inn på tre måter",
        "lines": [
          "Søknader er én vei inn. Teamet ditt kan også laste opp CV-er samlet, eller videresende dem til en e-postadresse som lages for hver stilling.",
          "En administrator slår hver vei av eller på under Innstillinger. Hver CV venter på at et menneske sjekker den før den blir en kandidat."
        ]
      },
      {
        "title": "Last opp en bunke CV-er",
        "lines": [
          "Slipp inn en mappe med CV-er som PDF- eller DOCX-filer. Nettleseren leser hver fil og finner navn, e-postadresse og telefonnummer.",
          "Et menneske går gjennom listen og retter det som er lest feil.",
          "Når du bekrefter, legges kandidatene til, og hver person får beskjed om at vi har CV-en deres, slik GDPR krever."
        ]
      },
      {
        "title": "Søk i CV-banken",
        "lines": [
          "Alle CV-ene bedriften din har kan søkes i fulltekst, ikke bare etter tagger.",
          "Kombiner ord med AND, OR og NOT, sett fraser i anførselstegn og avgrens etter sted, kilde eller tagg.",
          "Resultatene rangeres etter hvor godt de treffer, og ordene som treffer vises."
        ]
      },
      {
        "title": "Åpne en kandidat",
        "lines": [
          "En profil viser CV-en delt opp i separate linjer: hver stilling, grad, språk og sertifisering.",
          "Teamet ditt legger til tagger, vurdering og notater, og legger kandidaten til en stilling."
        ]
      },
      {
        "title": "Verifisering gjort av mennesker",
        "lines": [
          "Hver CV-linje har en status. Verifikatorer i Three Eyes kontakter arbeidsgiverne, skolene og utstederne som nevnes i CV-en.",
          "Når en kilde svarer, viser linjen dato og hvordan den ble bekreftet.",
          "En linje merkes Verifisert først når en kilde har bekreftet den. Programvare merker aldri en linje Verifisert."
        ]
      },
      {
        "title": "360° due diligence",
        "lines": [
          "Kjør en 360°-sjekk fra kandidatens side. Deres egen KI søker i offentlige kilder etter hvert utsagn i CV-en og etter personens bredere offentlige profil.",
          "Hvert utsagn får et funn: støttet, delvis støttet, motsagt eller ingenting funnet. Hvert funn lenker til sidene det kommer fra, så du kan åpne dem selv.",
          "360°-profilen samler det som er offentlig om personen: karriere, selskaper og styreverv, publikasjoner, nyheter og tilstedeværelse på nett, hver med sine kilder.",
          "Teamet ditt godtar eller avviser hvert funn. Hele rapporten kan skrives ut eller lagres som PDF i kandidatens mappe."
        ]
      },
      {
        "title": "Gå videre i rekrutteringsløpet",
        "lines": [
          "Hver stilling har et løp: søkt, utvelgelse, intervju, tilbud og ansatt.",
          "Teamet ditt flytter en kandidat videre når det har bestemt seg. Ingen flyttes eller avvises automatisk.",
          "Når noen takker ja, markerer du ansettelsen. Det er da honoraret gjelder."
        ]
      },
      {
        "title": "Teamet ditt",
        "lines": [
          "Inviter kolleger som administratorer, HR, rekrutterere eller ansettende ledere.",
          "Ansettende ledere ser bare stillingene de er med på, og kan lese og kommentere uten å endre noe."
        ]
      },
      {
        "title": "Dine regler",
        "lines": [
          "Velg hvor lenge CV-er lagres. Plattformen viser hva som skal slettes, og sletter det når tiden er ute.",
          "KI er valgfritt. Koble til din egen nøkkel fra Mistral, OpenAI eller Anthropic, eller la KI være av. Med KI på leser den CV-er, sammenligner dem med stillingen og kjører 360°-sjekkene. Mennesker tar beslutningene."
        ]
      }
    ],
    "end": {
      "heading": "Det var plattformen.",
      "text": "Prøv med dine egne stillinger. De tre første månedene er gratis, uten kort, og etter det betaler du et honorar bare når du ansetter.",
      "primary": {
        "label": "Start gratis",
        "path": "/login/?next=company-signup"
      },
      "secondary": {
        "label": "Snakk med oss",
        "path": "/about/#contact"
      }
    },
    "noscript": "Omvisningen trenger JavaScript for å spilles av. Hvert kapittel er beskrevet i listen."
  },
  "agencies": {
    "title": "For bemannings- og rekrutteringsbyråer · Three Eyes",
    "label": "For byråer",
    "heading": "Send kunder kortlister de kan sjekke.",
    "lead": "Driv oppdrag, del verifiserte kortlister i en kundeportal og fakturer fra samme sted. Gratis å bruke, med et honorar per plassering.",
    "points": [
      [
        "Byråmodus",
        "Håndter kunder og oppdrag, hver med sitt eget løp."
      ],
      [
        "Honorarmodeller",
        "Retainer, suksesshonorar eller fastpris per oppdrag. Fakturalinjer opprettes ved hver milepæl."
      ],
      [
        "Kundeportal",
        "Kundene ser kortlisten, verifiseringsresultatene og notatene dine, og godkjenner intervjuer."
      ],
      [
        "Verifiserte kortlister",
        "Vis hvilke CV-linjer som er bekreftet før en kunde bruker tid på intervjuer."
      ],
      [
        "Volum",
        "Massehandlinger og maler for rekruttering i stort volum."
      ]
    ],
    "cta": {
      "label": "Snakk med oss",
      "path": "/about/#contact"
    },
    "pointsLabel": "Bygget for byråarbeid",
    "end": {
      "heading": "Fortell oss hvordan byrået ditt jobber",
      "text": "Vi setter opp prøveperioden rundt kundene dine, honorarmodellene dine og måten du presenterer kandidater på.",
      "button": {
        "label": "Snakk med oss",
        "path": "/about/#contact"
      }
    }
  },
  "pricing": {
    "end": {
      "heading": "Avtal honoraret i prøveperioden",
      "text": "Start gratis. I løpet av de tre månedene avtaler vi et honorar per ansettelse som passer hvor ofte du ansetter.",
      "button": {
        "label": "Start gratis",
        "path": "/platform/#start"
      },
      "secondary": {
        "label": "Snakk med oss",
        "path": "/about/#contact"
      }
    },
    "title": "Priser · Three Eyes",
    "label": "Priser",
    "heading": "Enkle priser, vist i sin helhet.",
    "platform": {
      "label": "Bedrifter",
      "heading": "Rekrutteringsplattform",
      "price": "Gratis",
      "sub": "Betal bare når du ansetter",
      "rows": [
        [
          "Gratis prøveperiode",
          "3 måneder, ikke noe kort"
        ],
        [
          "Honorar per ansettelse",
          "Avtalt med deg, fast eller i prosent"
        ],
        [
          "Når vi fakturerer",
          "Månedlig, etter den ansattes startdato"
        ],
        [
          "Den ansatte slutter innen 3 måneder",
          "Kreditt på neste faktura"
        ],
        [
          "Ansettelsen avbrytes før start",
          "Ingen honorar"
        ]
      ],
      "cta": {
        "label": "Start gratis",
        "path": "/platform/#start"
      },
      "secondary": {
        "label": "Snakk med oss",
        "path": "/about/#contact"
      }
    },
    "seal": {
      "label": "Jobbsøkere",
      "heading": "CV-segl",
      "price": "1 490 SEK",
      "sub": "Én betaling, inkl. mva.",
      "rows": [
        [
          "Gyldig i",
          "36 måneder"
        ],
        [
          "Rapport for en oppdatert CV",
          "690 SEK"
        ],
        [
          "Rapportspråk",
          "CV-ens språk og engelsk"
        ],
        [
          "Leveringstid",
          "10 virkedager etter svarene dine"
        ]
      ],
      "cta": {
        "label": "Verifiser CV-en min",
        "path": "/cv-seal/"
      }
    },
    "pulsanalys": {
      "label": "PulsAnalys-profiler",
      "text": "Prises per profil av PulsAnalys. Du ser prisen før du bestiller, i vår rekruttering eller på plattformen.",
      "link": {
        "label": "Om PulsAnalys-profiler",
        "path": "/pulsanalys/"
      }
    },
    "recruitment": {
      "label": "Rekruttering og headhunting",
      "text": "Retainer, suksesshonorar eller fastpris, avtalt per oppdrag.",
      "link": {
        "label": "Om rekrutteringstjenesten vår",
        "path": "/recruitment/"
      }
    },
    "hireDefinition": {
      "heading": "Hva som regnes som en ansettelse",
      "text": "En kandidat du markerer som Ansatt i plattformen, med en startdato. Ansettelser i prøveperioden er gratis."
    },
    "faq": [
      {
        "q": "Er prisene like i alle land?",
        "a": "Prisene kan variere mellom land. Du ser alltid prisen i din valuta før du betaler."
      },
      {
        "q": "Hva skjer når prøveperioden er over?",
        "a": "Hvis vi ikke har avtalt et honorar, blir kontoen din skrivebeskyttet. Ingenting slettes, og vi kan forlenge prøveperioden hvis du trenger mer tid."
      }
    ]
  },
  "recruitment": {
    "title": "Rekruttering og headhunting · Three Eyes",
    "description": "Rekruttering og headhunting i Norden, Baltikum og Polen. Rekrutterne våre søker, velger ut og intervjuer for deg, og hver CV på kortlisten din er sjekket.",
    "label": "Rekruttering og headhunting",
    "heading": "Vi finner menneskene. Vi sjekker det de forteller deg.",
    "lead": "Rekrutterne våre søker, velger ut og intervjuer for deg. Hver kandidat på kortlisten kommer med en CV som allerede er sjekket.",
    "process": {
      "label": "Slik jobber vi",
      "steps": [
        {
          "title": "Oppdragsbeskrivelse",
          "text": "Vi avtaler rollen, profilen og tidsplanen med deg."
        },
        {
          "title": "Rolleprofil",
          "text": "Hvis du ønsker det, beskriver teamet ditt rollen i en PulsAnalys-rekrutteringsprofil. Den blir bildet vi søker etter."
        },
        {
          "title": "Søk",
          "text": "Vi søker i nettverket vårt, i Three Eyes' talentbank og i markedet."
        },
        {
          "title": "Verifisert kortliste",
          "text": "Du får en kortliste der hver kandidats CV er sjekket, med PulsAnalys-profil hvis du ba om det."
        },
        {
          "title": "Intervjuer",
          "text": "Vi tar de første intervjuene og planlegger resten sammen med deg."
        },
        {
          "title": "Ansettelse",
          "text": "Vi støtter deg med tilbudet og holder kontakten de første månedene."
        }
      ]
    },
    "sectors": {
      "label": "Bransjer",
      "text": "[REAL DATA NEEDED: sectors and role types the recruitment team covers]"
    },
    "fees": {
      "label": "Honorarer",
      "rows": [
        [
          "Retainer",
          "En del av honoraret ved oppstart, resten ved milepæler"
        ],
        [
          "Suksesshonorar",
          "Honorar bare når du ansetter"
        ],
        [
          "Fastpris",
          "Én pris for oppdraget"
        ]
      ]
    },
    "contact": {
      "heading": "Fortell oss om rollen",
      "text": "Fortell oss om rollen, stedet og når personen må begynne.",
      "button": {
        "label": "Kontakt oss",
        "path": "/about/#contact"
      }
    }
  },
  "pulsanalys": {
    "title": "PulsAnalys-rekrutteringsprofiler · Three Eyes",
    "description": "Three Eyes tilbyr rekrutteringsprofiler fra PulsAnalys: teamet ditt beskriver rollen, kandidatene svarer på et DISC-basert spørreskjema, og de to sammenlignes. I vår rekruttering og på rekrutteringsplattformen vår.",
    "label": "PulsAnalys-profiler",
    "heading": "Hva rollen krever, og hvordan en kandidat jobber.",
    "lead": "Three Eyes tilbyr rekrutteringsprofilen fra PulsAnalys, et selskap i Stockholm som lager DISC-baserte atferdsprofiler. Vi bruker den i vår egen rekruttering, og bedrifter på rekrutteringsplattformen vår kan bestille den for hvilken som helst stilling.",
    "process": {
      "label": "Slik fungerer det",
      "steps": [
        {
          "title": "Teamet beskriver rollen",
          "text": "Hver person som skal jobbe med den nyansatte, svarer på hvordan de ser rollen."
        },
        {
          "title": "Én kravprofil",
          "text": "PulsAnalys setter sammen svarene til ett bilde av styrkene og drivkreftene rollen trenger. Teamet holder det opp mot målene sine før søket starter."
        },
        {
          "title": "Kandidatens personprofil",
          "text": "Kandidatene på kortlisten svarer på et spørreskjema. Profilen deres viser styrkene deres og hvordan de pleier å handle og tilpasse seg på jobben."
        },
        {
          "title": "Sammenlignet side om side",
          "text": "Kravprofilen og hver kandidats profil sammenlignes og viser styrker og utviklingsområder. Teamet ditt bruker den til å forberede intervjuene."
        }
      ]
    },
    "where": {
      "label": "Hvor du får den",
      "rows": [
        [
          "I vår rekruttering",
          "En del av oppdraget når du ber om det"
        ],
        [
          "På rekrutteringsplattformen",
          "Et betalt tillegg på hvilken som helst stilling eller kandidat"
        ],
        [
          "Pris",
          "Fastsatt av PulsAnalys, vist før du bestiller"
        ],
        [
          "Resultater",
          "En PDF i stillingen eller i kandidatens mappe"
        ],
        [
          "Språk i spørreskjemaet",
          "[REAL DATA NEEDED: languages from PulsAnalys]"
        ],
        [
          "Tid for kandidaten",
          "[REAL DATA NEEDED: from PulsAnalys]"
        ]
      ]
    },
    "use": {
      "label": "Slik bruker vi den",
      "text": "En profil beskriver atferd og preferanser. Vi bruker den til å forberede bedre spørsmål og samtaler, sammen med intervjuer, referanser og den sjekkede CV-en. Den er aldri den eneste grunnen til å velge eller velge bort en kandidat."
    },
    "about": {
      "label": "Om PulsAnalys",
      "text": "PulsAnalys AB holder til i Stockholm. I tillegg til rekrutteringsprofilen lager selskapet person-, team- og 360-profiler, og holder kurs i å jobbe med DISC.",
      "link": {
        "label": "pulsanalys.se",
        "path": "https://pulsanalys.se/"
      }
    },
    "contact": {
      "heading": "Legg til en rolleprofil i neste ansettelse",
      "text": "Fortell oss om rollen og hvem som skal jobbe med den nyansatte. Vi setter opp profilen med PulsAnalys.",
      "button": {
        "label": "Kontakt oss",
        "path": "/about/#contact"
      },
      "secondary": {
        "label": "Rekrutteringsplattformen",
        "path": "/platform/"
      }
    }
  },
  "verify": {
    "title": "Sjekk en rapportkode · Three Eyes",
    "label": "For arbeidsgivere",
    "heading": "Sjekk en kandidats rapport.",
    "lead": "Skriv inn koden fra kandidatens CV, eller skann QR-koden på rapporten. Du logger inn eller registrerer deg, og ser så rapporten.",
    "see": {
      "heading": "Dette ser du",
      "rows": [
        [
          "Hver linje i CV-en",
          "Verifisert eller Ikke verifisert"
        ],
        [
          "Hvordan den ble sjekket",
          "Metode, dato og verifikator"
        ],
        [
          "Dokumentasjon",
          "Vises med personopplysninger sladdet"
        ],
        [
          "Kontakter",
          "Etter rolle, med navn bare der kontakten har samtykket"
        ]
      ]
    },
    "rules": {
      "heading": "Regler for visning",
      "points": [
        "Du må registrere deg eller logge inn først.",
        "Rapporter kan leses, men ikke lastes ned. Hver side har et vannmerke.",
        "Kandidaten kan se at bedriften din har åpnet rapporten.",
        "Koder slutter å virke når kandidaten lager en ny, eller når rapporten utløper."
      ]
    }
  },
  "trust": {
    "end": {
      "heading": "Spør oss hvordan en sjekk fungerer",
      "text": "Vi forklarer hvilken som helst metode på denne siden, og hva vi har lagret om deg.",
      "button": {
        "label": "Kontakt oss",
        "path": "/about/#contact"
      }
    },
    "title": "Slik verifiserer vi · Three Eyes",
    "label": "Tillit",
    "heading": "Slik verifiserer vi, og hva det betyr.",
    "lead": "Vi er et verifiseringsselskap, så denne siden må være presis. Hvis noe her er uklart, skriv til oss.",
    "sections": [
      {
        "id": "verification",
        "title": "Slik foregår verifiseringen",
        "body": [
          "Programvare leser CV-en og lister hvert utsagn som en egen linje. Deretter søker den etter bekreftelse i offentlige kilder, som foretaksregistre og vitnemålsregistre.",
          "Vi ber kandidaten om dokumenter og kontakter vi ikke fant. En opplært verifikator kontakter så skoler, arbeidsgivere og utstedere direkte.",
          "Når en linje bare bekreftes gjennom en telefonsamtale, går en annen verifikator gjennom saken før linjen kan merkes Verifisert. Samtaler logges, men tas ikke opp."
        ]
      },
      {
        "id": "meaning",
        "title": "Hva Verifisert betyr",
        "body": [
          "Verifisert betyr at vi har sjekket linjen, bekreftet den med en kilde og lagrer dokumentasjonen. Ikke verifisert betyr at vi ikke kunne bekrefte den. Det betyr ikke at linjen er feil.",
          "En rapport med CV-segl viser hva vi fant. Den er ingen garanti om kandidaten, og Three Eyes tar ikke økonomisk ansvar for ansettelsesbeslutninger. [LAWYER: final wording for consumers and employers in each market]"
        ]
      },
      {
        "id": "evidence",
        "title": "Vår dokumentasjonsstandard",
        "body": [
          "[REAL DATA NEEDED: evidence standard per item type, approved by the head of verification]"
        ]
      },
      {
        "id": "ai",
        "title": "Slik bruker vi KI",
        "body": [
          "Vi bruker KI til å lese CV-er og foreslå hvilke linjer som må sjekkes. Et menneske går gjennom hvert forslag. KI merker aldri en linje Verifisert, og avviser aldri en kandidat.",
          "I rekrutteringsplattformen velger bedriftene sin egen KI-leverandør eller slår av KI. Vi viser hvilken modell som ble brukt og hvorfor den kom med hvert forslag."
        ]
      },
      {
        "id": "privacy",
        "title": "Personvern og dataene dine",
        "body": [
          "Databasene og fillagringen vår er i EU. Vi lagrer personopplysninger bare så lenge loven i hvert land tillater, og sletter dem automatisk etter det.",
          "Du kan se, laste ned og slette dataene dine fra kontoen din når som helst. [REAL DATA NEEDED: data protection contact]"
        ]
      },
      {
        "id": "security",
        "title": "Sikkerhet",
        "body": [
          "[REAL DATA NEEDED: security measures, certifications and audit status once in place]"
        ]
      },
      {
        "id": "accessibility",
        "title": "Tilgjengelighet",
        "body": [
          "Vi bygger etter WCAG 2.2 nivå AA. Hvis noe på nettstedet ikke fungerer for deg, si fra, så retter vi det eller gir deg en annen måte å gjøre det på.",
          "[REAL DATA NEEDED: accessibility statement with audit date and known issues]"
        ]
      },
      {
        "id": "subprocessors",
        "title": "Underdatabehandlere",
        "body": [
          "[REAL DATA NEEDED: list of sub-processors, purpose and data location]"
        ]
      }
    ]
  },
  "about": {
    "title": "Om oss · Three Eyes",
    "label": "Om Three Eyes",
    "heading": "Tre perspektiver. Én sannhet.",
    "lead": "Kandidaten kjenner sin historie. Arbeidsgiveren må kunne stole på den. Three Eyes står mellom dem som et uavhengig tredje blikk, gjennom CV-verifisering, en rekrutteringsplattform for HR-team og rekrutteringstjenester.",
    "story": {
      "heading": "Hvorfor vi startet",
      "text": "[REAL DATA NEEDED: founders' story in their own words]"
    },
    "founders": {
      "heading": "Gründere",
      "text": "[REAL DATA NEEDED: founder names, roles, photos and short bios]"
    },
    "partners": {
      "heading": "Partnere",
      "text": "Vi samarbeider med PulsAnalys AB i Stockholm. Rekrutteringsprofilen deres er vår fjerde tjeneste, i vår egen rekruttering og på rekrutteringsplattformen. [REAL DATA NEEDED: partner description approved by PulsAnalys]"
    },
    "values": {
      "heading": "Slik jobber vi",
      "items": [
        [
          "Vi skriver bare ned det vi kan bekrefte.",
          "Hvis vi ikke kunne bekrefte noe, sier vi det."
        ],
        [
          "Kandidater behandles med respekt.",
          "De ser funnene først og kan rette dem."
        ],
        [
          "Mennesker tar beslutningene.",
          "Programvaren hjelper. Den bestemmer ikke."
        ]
      ]
    },
    "contact": {
      "heading": "Kontakt",
      "rows": [
        [
          "Generelt",
          "[REAL DATA NEEDED: email]"
        ],
        [
          "Salg og demo",
          "[REAL DATA NEEDED: email]"
        ],
        [
          "Personvern",
          "[REAL DATA NEEDED: email]"
        ],
        [
          "Presse",
          "[REAL DATA NEEDED: email]"
        ],
        [
          "Kontor",
          "[REAL DATA NEEDED: address, Stockholm]"
        ]
      ]
    },
    "careers": {
      "heading": "Jobb hos oss",
      "text": "Vi ser etter verifikatorer med morsmål i alle våre ni markeder. [REAL DATA NEEDED: open roles]"
    }
  },
  "resources": {
    "title": "Ressurser · Three Eyes",
    "label": "Ressurser",
    "heading": "Veiledere for rekruttering i Norden, Baltikum og Polen",
    "lead": "Reglene for å ansette og sjekke kandidater varierer fra land til land. Vi skriver praktiske veiledere for hvert marked, med kilder.",
    "planned": [
      "Sjekk av søkere i Sverige: hva som er lov",
      "Finlands regler for innsamling av søkeropplysninger",
      "Lønnsåpenhet: hva som endres i hvert land",
      "Hvor lenge du kan lagre søkeropplysninger, per land"
    ],
    "plannedLabel": "Kommende veiledere",
    "note": "Hvert tall i veilederne våre har oppgitt kilde og dato."
  },
  "jobs": {
    "title": "Stillinger · Three Eyes",
    "label": "Stillinger",
    "heading": "Stillinger hos bedrifter som ansetter med Three Eyes",
    "lead": "Søk med én konto. CV-en og CV-seglet ditt følger med til hver søknad.",
    "search": "Søk etter stillinger",
    "searchPlaceholder": "Rolle, ferdighet eller bedrift",
    "filters": [
      "Land",
      "By",
      "Bransje",
      "Fjernarbeid",
      "Språk"
    ],
    "empty": "Ingen stillinger ennå. Stillingsoversikten åpner når de første bedriftene publiserer stillinger på Three Eyes.",
    "alerts": {
      "heading": "Få nye stillinger på e-post",
      "text": "Fortell oss hva du ser etter, så sender vi deg en e-post når en passende stilling publiseres.",
      "label": "E-post",
      "button": "Opprett stillingsvarsel",
      "note": "Stillingsoversikten og varslene åpner sammen med plattformen."
    }
  },
  "login": {
    "title": "Logg inn · Three Eyes",
    "heading": "Logg inn på Three Eyes",
    "lead": "Én konto for søknader, CV-seglet ditt og bedriftens arbeidsområde.",
    "email": "E-post",
    "button": "Send meg en innloggingslenke",
    "or": "Eller",
    "passkey": "Bruk en passnøkkel",
    "eid": "Bruk BankID",
    "note": "Innlogging åpner sammen med plattformen. Siden viser de planlagte innloggingsmåtene.",
    "roles": [
      [
        "Jobbsøkere og søkere",
        "Søknader, spørsmål, dokumenter og CV-seglet ditt"
      ],
      [
        "Bedrifter",
        "Stillinger, kandidater og teamet ditt"
      ],
      [
        "Arbeidsgivere som sjekker en rapport",
        "Rapporter kandidater har delt med deg"
      ]
    ]
  },
  "legal": {
    "privacy": {
      "title": "Personvernerklæring",
      "body": "[LAWYER: privacy notice for jobseekers, applicants, company users and employer verifiers]"
    },
    "terms": {
      "title": "Vilkår",
      "body": "[LAWYER: terms for jobseekers, customer companies and employer verifiers, including withdrawal and refund terms]"
    },
    "cookies": {
      "title": "Informasjonskapsler",
      "body": "Vi bruker bare informasjonskapslene som trengs for at nettstedet skal fungere. [LAWYER: cookie policy and list]"
    }
  },
  "notFound": {
    "title": "Fant ikke siden · Three Eyes",
    "heading": "Vi fant ikke den siden.",
    "text": "Den kan ha blitt flyttet, eller lenken kan være feil.",
    "home": "Gå til forsiden"
  },
  "meta": {
    "siteName": "Three Eyes",
    "defaultDescription": "Three Eyes verifiserer CV-er, gir HR-team en rekrutteringsplattform med innebygd verifisering, rekrutterer for bedrifter og tilbyr rekrutteringsprofiler fra PulsAnalys. For arbeidsgivere og jobbsøkere i Norden, Baltikum og Polen."
  },
  "common": {
    "skipToContent": "Hopp til innholdet",
    "language": "Språk",
    "chooseLanguage": "Velg språk",
    "menu": "Meny",
    "close": "Lukk",
    "logIn": "Logg inn",
    "verified": "Verifisert",
    "notVerified": "Ikke verifisert",
    "draftLanguageNotice": "Denne siden er ikke skrevet på ditt språk ennå. Du leser den engelske versjonen.",
    "sample": "Eksempel",
    "checking": "Sjekkes",
    "codeForm": {
      "label": "Rapportkode",
      "placeholder": "7KQ4 M2XD",
      "submit": "Åpne rapporten"
    },
    "inclVat": "inkl. mva."
  },
  "nav": {
    "jobseekers": "CV-segl",
    "jobs": "Stillinger",
    "platform": "Rekrutteringsplattform",
    "recruitment": "Rekruttering",
    "pricing": "Priser",
    "trust": "Slik verifiserer vi",
    "checkCode": "Sjekk en rapportkode",
    "menus": [
      {
        "label": "Jobbsøkere",
        "intro": {
          "title": "CV-segl",
          "text": "Hver linje i CV-en din sjekket. Én kode for alle arbeidsgivere.",
          "path": "/cv-seal/"
        },
        "links": [
          [
            "For fagfolk",
            "/cv-seal/professionals/",
            "La bakgrunnen din tale før intervjuet"
          ],
          [
            "For internasjonale talenter",
            "/cv-seal/international/",
            "Gjør erfaring fra utlandet lett å stole på"
          ],
          [
            "For nyutdannede",
            "/cv-seal/graduates/",
            "Graden og praksisen din, bekreftet"
          ],
          [
            "Stillinger",
            "/jobs/",
            "Søk med én konto"
          ]
        ]
      },
      {
        "label": "Bedrifter",
        "intro": {
          "title": "Rekrutteringsplattform",
          "text": "Gratis å bruke. Betal bare når du ansetter.",
          "path": "/platform/"
        },
        "links": [
          [
            "For byråer",
            "/platform/agencies/",
            "Verifiserte kortlister og en kundeportal"
          ],
          [
            "Rekruttering og headhunting",
            "/recruitment/",
            "Vi finner menneskene og sjekker CV-ene deres"
          ],
          [
            "PulsAnalys-profiler",
            "/pulsanalys/",
            "Hva rollen krever, og hvordan en kandidat jobber"
          ],
          [
            "Priser",
            "/pricing/",
            "Enkle priser, vist i sin helhet"
          ],
          [
            "Sjekk en rapportkode",
            "/verify/",
            "Se en rapport en kandidat har delt med deg"
          ]
        ]
      },
      {
        "label": "Tillit",
        "intro": {
          "title": "Slik verifiserer vi",
          "text": "Hva Verifisert betyr, og hva det ikke betyr.",
          "path": "/trust/"
        },
        "links": [
          [
            "Dokumentasjonsstandard",
            "/trust/#evidence",
            "Hva vi godtar som bevis"
          ],
          [
            "Slik bruker vi KI",
            "/trust/#ai",
            "Programvaren foreslår, mennesker bestemmer"
          ],
          [
            "Personvern og dataene dine",
            "/trust/#privacy",
            "Lagret i EU, slettet i tide"
          ],
          [
            "Tilgjengelighet",
            "/trust/#accessibility",
            "Bygget etter WCAG 2.2 AA"
          ]
        ]
      }
    ],
    "about": "Om oss"
  },
  "footer": {
    "tagline": "Verifiserte talenter. Rekruttering å stole på.",
    "groups": [
      {
        "title": "Jobbsøkere",
        "links": [
          [
            "CV-segl",
            "/cv-seal/"
          ],
          [
            "For fagfolk",
            "/cv-seal/professionals/"
          ],
          [
            "For internasjonale talenter",
            "/cv-seal/international/"
          ],
          [
            "For nyutdannede",
            "/cv-seal/graduates/"
          ],
          [
            "Stillinger",
            "/jobs/"
          ]
        ]
      },
      {
        "title": "Bedrifter",
        "links": [
          [
            "Rekrutteringsplattform",
            "/platform/"
          ],
          [
            "For byråer",
            "/platform/agencies/"
          ],
          [
            "Rekruttering og headhunting",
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
            "Sjekk en rapportkode",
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
            "Slik verifiserer vi",
            "/trust/"
          ],
          [
            "Ressurser",
            "/resources/"
          ],
          [
            "Kontakt",
            "/about/#contact"
          ]
        ]
      },
      {
        "title": "Juridisk",
        "links": [
          [
            "Personvernerklæring",
            "/legal/privacy/"
          ],
          [
            "Vilkår",
            "/legal/terms/"
          ],
          [
            "Informasjonskapsler",
            "/legal/cookies/"
          ],
          [
            "Tilgjengelighet",
            "/trust/#accessibility"
          ]
        ]
      }
    ],
    "company": "[REAL DATA NEEDED: registered company name, org. no., address]",
    "dataNote": "Dataene dine lagres i EU."
  },
  "home": {
    "title": "Three Eyes · CV-verifisering, rekrutteringsplattform og rekruttering",
    "hero": {
      "heading": "Rekruttering på verifiserte fakta.",
      "label": "Three Eyes · Norden, Baltikum og Polen",
      "lead": "Three Eyes er et uavhengig selskap av mennesker som jobber for arbeidsgivere og jobbsøkere. Vi verifiserer CV-er, leverer rekrutteringsprogramvare til HR-avdelinger, rekrutterer på vegne av bedrifter og tilbyr rekrutteringsprofiler fra PulsAnalys. Programvaren hjelper med lesingen. Mennesker tar hver beslutning.",
      "servicesLabel": "Tjenestene våre",
      "primary": "Verifiser CV-en min",
      "secondary": "Rekrutteringsplattform",
      "links": [
        [
          "CV-seglet, for jobbsøkere",
          "/cv-seal/"
        ],
        [
          "Rekrutteringsplattformen, for bedrifter",
          "/platform/"
        ]
      ]
    },
    "report": {
      "caption": "Utdrag fra en rapport med CV-segl, med verifikatorens notater. Eksempeldata.",
      "title": "Rapport med CV-segl",
      "candidate": "Eksempelkandidat",
      "code": "Report code 7KQ4 M2XD · valid until Oct 2029",
      "lines": [
        {
          "item": "Sivilingeniør, industriell økonomi",
          "sub": "2015–2017",
          "verified": true,
          "note": "Bekreftet med universitetets studieadministrasjon",
          "date": "12. okt. 2026"
        },
        {
          "item": "Logistikkanalytiker",
          "sub": "Example Logistics AB · 2019–2023",
          "verified": true,
          "note": "Bekreftet av tidligere arbeidsgivers HR. Gjennomgått av en annen verifikator.",
          "date": "13. okt. 2026"
        },
        {
          "item": "Svensk, profesjonelt nivå",
          "sub": "Språksertifikat",
          "verified": true,
          "note": "Sertifikatet sjekket med utstederen",
          "date": "13. okt. 2026"
        },
        {
          "item": "Prosjektleder, lagersystem",
          "sub": "2021–2022",
          "verified": false,
          "note": "Arbeidsgiveren svarte ikke innen fristen",
          "date": "14. okt. 2026"
        }
      ],
      "summary": "3 av 4 linjer verifisert",
      "signed": "Godkjent av verifikator"
    },
    "people": {
      "label": "Hvem som gjør jobben",
      "heading": "Bak hver sjekk står et navn.",
      "lead": "Three Eyes er et selskap av mennesker. Verifikatorene våre ringer registrene, skolene og de tidligere lederne. Rekrutterne våre velger ut og intervjuer menneskene de foreslår. Når en rapport utstedes, har en navngitt verifikator signert den.",
      "text": [
        "Vi bruker KI der den sparer timer uten å koste dømmekraft. Den deler en CV opp i separate linjer og peker på utsagnene som må sees nærmere på. Den merker aldri en linje Verifisert, og avviser aldri en kandidat. Disse beslutningene blir hos et menneske.",
        "En ansettelse avgjør hvor noen skal tilbringe arbeidsdagene sine. Det fortjener mennesker som lytter nøye og tar telefonen når et dokument ikke er nok. Det er arbeidet vi har valgt, og vi gjør det selv."
      ],
      "rows": [
        [
          "Hvem som bekrefter en linje",
          "En verifikator i Three Eyes, sammen med kilden"
        ],
        [
          "En linje bekreftet bare per telefon",
          "Gjennomgått av en annen verifikator"
        ],
        [
          "Hvem som setter sammen en kortliste",
          "En rekrutterer som har vurdert hver kandidat"
        ],
        [
          "Hva KI gjør",
          "Leser og sorterer. Et menneske bestemmer"
        ]
      ]
    },
    "statement": {
      "label": "Hva som binder dem sammen",
      "text": "Én standard bak hver tjeneste. Vi sjekker det en CV sier med menneskene som kan bekrefte det, og vi lagrer dokumentasjonen.",
      "marks": [
        "standard",
        "dokumentasjonen."
      ]
    },
    "pillars": {
      "label": "Tjenestene våre",
      "detailHeading": "Slik fungerer hver tjeneste",
      "caption": "Eksempeldata.",
      "items": [
        {
          "who": "For jobbsøkere",
          "name": "CV-verifisering",
          "short": "Vi bekrefter hver linje i en CV med kilden.",
          "text": "Hver linje i en CV bekreftet med kilden. Én rapportkode å dele med hvilken som helst arbeidsgiver.",
          "link": "Om CV-seglet",
          "path": "/cv-seal/",
          "doc": {
            "title": "Rapport med CV-segl",
            "rows": [
              [
                "Sivilingeniør, industriell økonomi",
                "Verifisert",
                true
              ],
              [
                "Logistikkanalytiker",
                "Verifisert",
                true
              ],
              [
                "Prosjektleder",
                "Ikke verifisert",
                false
              ]
            ]
          }
        },
        {
          "who": "For HR-team",
          "name": "Rekrutteringsplattform",
          "short": "Programvare for HR-avdelinger som driver sin egen rekruttering.",
          "text": "Stillinger, kandidater, intervjuer og tilbud i ett system, med sjekkene bygget inn. Ingen honorar før du ansetter.",
          "link": "Om rekrutteringsplattformen",
          "path": "/platform/",
          "doc": {
            "title": "Logistikkanalytiker · kortliste",
            "rows": [
              [
                "Kandidat A",
                "5 av 5 verifisert",
                true
              ],
              [
                "Kandidat B",
                "4 av 5 verifisert",
                false
              ],
              [
                "Kandidat C",
                "Sjekkes",
                false
              ]
            ]
          }
        },
        {
          "who": "For ansettende ledere",
          "name": "Rekruttering",
          "short": "Vi finner, vurderer og presenterer kandidater for deg.",
          "text": "Rekrutterne våre søker, velger ut og intervjuer for deg. Hver CV på kortlisten din kommer sjekket.",
          "link": "Om rekrutteringstjenesten vår",
          "path": "/recruitment/",
          "doc": {
            "title": "Søk · Logistikksjef",
            "rows": [
              [
                "Oppdrag og profil",
                "Avtalt",
                false
              ],
              [
                "Søk og intervjuer",
                "Ferdig",
                false
              ],
              [
                "Kortliste, CV-er sjekket",
                "Sendt",
                true
              ]
            ]
          }
        },
        {
          "who": "For rekrutteringsteam",
          "name": "PulsAnalys-profiler",
          "short": "Sammenlign hva rollen krever med hvordan en kandidat jobber.",
          "text": "Rekrutteringsprofiler fra partneren vår PulsAnalys, basert på DISC. Teamet ditt beskriver rollen, kandidatene svarer på et spørreskjema, og de to sammenlignes.",
          "link": "Om PulsAnalys-profiler",
          "path": "/pulsanalys/",
          "doc": {
            "title": "Anleggsleder · rolleprofil",
            "rows": [
              [
                "Svar fra teamet",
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
                "Sammenlignet",
                false
              ]
            ]
          }
        }
      ]
    },
    "apart": {
      "label": "Hva som skiller oss fra andre",
      "heading": "Hva CV-en sier, og hvordan personen jobber.",
      "lead": "De fleste rekrutteringer sammenligner CV-er. Vi legger to ting til foran dem som bestemmer: hvert utsagn sjekket med kilden, og en PulsAnalys-profil som sammenligner kandidaten med det teamet sier rollen krever.",
      "text": "PulsAnalys AB i Stockholm lager DISC-baserte profiler for personer, team og rekruttering. Rekrutteringsprofilen deres er en del av vår egen rekruttering, og bedrifter på rekrutteringsplattformen vår kan bestille den for hvilken som helst stilling.",
      "rows": [
        [
          "Hva CV-en sier",
          "Sjekket med kilden av en verifikator"
        ],
        [
          "Hva rollen krever",
          "En PulsAnalys-rekrutteringsprofil, ut fra teamets svar"
        ],
        [
          "Hvordan kandidaten jobber",
          "En PulsAnalys-personprofil"
        ],
        [
          "Hvem som bestemmer",
          "Ansettelsesteamet ditt, med alle tre foran seg"
        ]
      ],
      "link": "Om PulsAnalys-profiler"
    },
    "sees": {
      "heading": "Samme rapport, uansett hvor du møter kandidaten",
      "text": "En rapport lister hver linje i CV-en, statusen og verifikatorens notat. Jobbsøkere deler den med en kode, HR-team ser den i plattformen, og den følger med hver kortliste rekrutterne våre sender.",
      "link": "Slik verifiserer vi"
    },
    "recruitmentFacts": {
      "heading": "Rekruttering",
      "text": "For bedrifter som vil at vi skal finne menneskene og drive prosessen.",
      "rows": [
        [
          "Honorarmodeller",
          "Retainer, suksesshonorar eller fastpris"
        ],
        [
          "Kortliste",
          "Hver CV sjekket før du ser den"
        ],
        [
          "Markeder",
          "Norden, Baltikum og Polen"
        ]
      ],
      "link": "Om rekrutteringstjenesten vår"
    },
    "services": [
      {
        "who": "For jobbsøkere",
        "name": "CV-segl",
        "text": "Få CV-en din sjekket én gang, og del én rapportkode med hvilken som helst arbeidsgiver.",
        "path": "/cv-seal/"
      },
      {
        "who": "For arbeidsgivere",
        "name": "Rekrutteringsplattform",
        "text": "Publiser stillinger, gå gjennom kandidater og se hvilke utsagn som er bekreftet. Ingen honorar før du ansetter.",
        "path": "/platform/"
      },
      {
        "who": "For ansettende ledere",
        "name": "Rekruttering",
        "text": "Vi driver søket sammen med deg, og hver CV på kortlisten kommer sjekket.",
        "path": "/recruitment/"
      },
      {
        "who": "For rekrutteringsteam",
        "name": "PulsAnalys-profiler",
        "text": "Sammenlign hva rollen krever med hvordan hver kandidat jobber, i vår rekruttering eller på plattformen.",
        "path": "/pulsanalys/"
      }
    ],
    "routes": [
      {
        "title": "Jobbsøkere",
        "text": "Få CV-en din sjekket én gang, og del deretter rapporten med arbeidsgivere gjennom en personlig kode.",
        "link": [
          "Om CV-seglet",
          "/cv-seal/"
        ]
      },
      {
        "title": "Bedrifter",
        "text": "En rekrutteringsplattform med innebygd verifisering. Den er gratis å bruke. Du betaler et honorar når du ansetter.",
        "link": [
          "Om rekrutteringsplattformen",
          "/platform/"
        ]
      },
      {
        "title": "Arbeidsgivere med en kode",
        "text": "Skriv inn koden en kandidat har gitt deg for å åpne rapporten.",
        "inputLabel": "Rapportkode",
        "placeholder": "7KQ4 M2XD",
        "submit": "Åpne rapporten"
      }
    ],
    "how": {
      "heading": "Tre sjekker for hver linje",
      "intro": "En linje merkes Verifisert først når en kilde har bekreftet den og dokumentasjonen er lagret.",
      "steps": [
        {
          "title": "Offentlige registre",
          "text": "Vi lister hvert utsagn i CV-en og ser etter det i offentlige kilder, som foretaks- og vitnemålsregistre."
        },
        {
          "title": "Dokumenter fra kandidaten",
          "text": "Der registrene ikke strekker til, ber vi kandidaten om dokumenter eller en kontakt hos kilden."
        },
        {
          "title": "Bekreftelse fra en verifikator",
          "text": "En verifikator kontakter universitetet, arbeidsgiveren eller utstederen, noterer hva de bekreftet, og signerer rapporten."
        }
      ],
      "note": "En linje vi ikke kan bekrefte, merkes Ikke verifisert, med begrunnelse."
    },
    "meaning": {
      "heading": "Hva Verifisert betyr",
      "text": "Verifisert betyr at vi har bekreftet utsagnet med en kilde og lagrer dokumentasjonen. Det er ingen vurdering av personen, og ingen garanti.",
      "source": "Fra verifiseringsstandarden vår",
      "link": "Verifiseringsstandarden vår"
    },
    "seal": {
      "heading": "CV-verifisering",
      "text": "For jobbsøkere som vil at arbeidsgivere skal se en sjekket bakgrunn.",
      "rows": [
        [
          "Pris",
          "1 490 SEK inkl. mva."
        ],
        [
          "Gyldig i",
          "36 måneder"
        ],
        [
          "Klar",
          "10 virkedager etter ditt siste svar"
        ],
        [
          "Rapport for en oppdatert CV",
          "690 SEK"
        ],
        [
          "Rapportspråk",
          "CV-ens språk og engelsk"
        ]
      ],
      "link": "Om CV-seglet"
    },
    "pulsFacts": {
      "heading": "PulsAnalys-profiler",
      "text": "For rekrutteringsteam som vil sammenligne rollen med kandidaten.",
      "rows": [
        [
          "Basert på",
          "DISC, fra PulsAnalys AB, Stockholm"
        ],
        [
          "Bestilles",
          "I vår rekruttering eller på plattformen"
        ],
        [
          "Pris",
          "Fastsatt av PulsAnalys, vist før du bestiller"
        ]
      ],
      "link": "Om PulsAnalys-profiler"
    },
    "companies": {
      "heading": "Rekrutteringsplattform",
      "text": "For HR-team som driver sin egen rekruttering, med verifisering i hvert steg.",
      "rows": [
        [
          "Kostnad",
          "Ingen honorar før du ansetter"
        ],
        [
          "Gratis prøveperiode",
          "Tre måneder, ikke noe kort"
        ],
        [
          "Data",
          "Lagret i EU"
        ],
        [
          "KI",
          "Din egen modell, eller ingen"
        ]
      ],
      "link": "Om rekrutteringsplattformen"
    }
  }
};
