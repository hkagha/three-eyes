import type { Copy } from "./en";

/**
 * da copy, written from the English on 2026-12-04.
 * Waiting for a native copywriter's review before launch (decision log, Q37 revised).
 * Generated from the English structure: paths, ids and links stay as in en.ts.
 */
export const da: Copy = {
  "cvSeal": {
    "toc": {
      "label": "På denne side",
      "links": [
        [
          "Hvem det er til",
          "#for"
        ],
        [
          "Hvad vi tjekker",
          "#checked"
        ],
        [
          "Sådan fungerer det",
          "#process"
        ],
        [
          "Pris",
          "#price"
        ],
        [
          "Din kontrol",
          "#control"
        ],
        [
          "Hvis en linje ikke kan bekræftes",
          "#not-confirmed"
        ],
        [
          "Spørgsmål",
          "#faq"
        ]
      ]
    },
    "tabs": [
      {
        "label": "Uddannelse",
        "example": "Cand.polyt., produktion og ledelse, 2017",
        "method": "Bekræftet hos universitetets studieadministration",
        "evidence": "Udskrift fra eksamensregistret gemt",
        "time": "Som regel den hurtigste linje at bekræfte"
      },
      {
        "label": "Job",
        "example": "Logistikanalytiker, 2019–2023",
        "method": "Bekræftet hos tidligere arbejdsgivers HR",
        "evidence": "Opkaldslog, gennemgået af en anden verifikator",
        "time": "Afhænger af, hvor hurtigt arbejdsgiveren svarer"
      },
      {
        "label": "Sprog",
        "example": "Svensk, professionelt niveau",
        "method": "Certifikatet tjekket hos udstederen",
        "evidence": "Kopi af certifikatet gemt",
        "time": "Går hurtigt, når du uploader certifikatet"
      },
      {
        "label": "Certificeringer",
        "example": "PRINCE2 Practitioner",
        "method": "Tjekket i udstederens offentlige register",
        "evidence": "Registeropslag gemt",
        "time": "Bekræftes som regel online"
      }
    ],
    "tabsLabels": {
      "item": "På dit CV",
      "method": "Sådan tjekker vi det",
      "evidence": "Dokumentation, vi gemmer",
      "time": "Tid"
    },
    "illustration": "Illustration. En rigtig anonymiseret rapport erstatter den før lancering.",
    "activity": {
      "title": "Hvem der har åbnet din rapport",
      "rows": [
        [
          "Virksomhed A",
          "Åbnet i dag kl. 9.42"
        ],
        [
          "Virksomhed B",
          "Åbnet mandag kl. 14.10"
        ]
      ],
      "regenerate": "Ny kode"
    },
    "message": {
      "from": "Three Eyes",
      "text": "Vi har ikke kunnet bekræfte det her endnu. Det her har vi brug for fra dig.",
      "line": "Projektleder, lagersystem",
      "actions": [
        "Tilføj en kontakt",
        "Upload et dokument",
        "Fjern linjen"
      ]
    },
    "title": "CV-segl · Three Eyes",
    "description": "Få hver linje i dit CV tjekket af Three Eyes, og del resultatet med arbejdsgivere gennem én kode. 1.490 SEK inkl. moms, gyldigt i 36 måneder.",
    "hero": {
      "label": "Til jobsøgende",
      "heading": "CV-segl",
      "lead": "Vi bekræfter din uddannelse, dine job, sprog og certificeringer med de mennesker og registre, der står bag dem. Arbejdsgivere indtaster din kode og ser, hvad der blev bekræftet, hvordan og hvornår.",
      "cta": {
        "label": "Verificér mit CV",
        "path": "/login/?next=seal"
      },
      "secondary": {
        "label": "Se en eksempelrapport",
        "path": "/cv-seal/#sample"
      }
    },
    "statement": {
      "label": "Hvad seglet er",
      "text": "Dit CV, tjekket linje for linje med de skoler, arbejdsgivere og udstedere, der står bag det. Med én kode kan en arbejdsgiver se, hvad der blev bekræftet.",
      "marks": [
        "tjekket",
        "kode"
      ]
    },
    "audiences": {
      "label": "Hvem det er til",
      "items": [
        {
          "title": "Erfarne fagfolk",
          "text": "Til seniorroller og tillidsposter, hvor arbejdsgivere tjekker referencer grundigt.",
          "path": "/cv-seal/professionals/"
        },
        {
          "title": "Internationale talenter",
          "text": "Til dig, hvis uddannelse eller arbejdsgivere ligger uden for det land, hvor du søger job.",
          "path": "/cv-seal/international/"
        },
        {
          "title": "Nyuddannede",
          "text": "Til dit første job, med uddannelse, praktik og sprog bekræftet.",
          "path": "/cv-seal/graduates/"
        }
      ]
    },
    "checked": {
      "label": "Hvad vi tjekker",
      "heading": "Hvad vi tjekker",
      "intro": "Hver linje i din rapport markeres Verificeret eller Ikke verificeret. Der er ingen mellemting, og for hver verificeret linje er dokumentationen gemt.",
      "rows": [
        [
          "Uddannelser og eksamensbeviser",
          "Bekræftes hos uddannelsesstedet eller i det nationale register"
        ],
        [
          "Job og datoer",
          "Bekræftes hos arbejdsgiveren eller med løn- eller kontraktdokumenter, du sender"
        ],
        [
          "Titler og ansvarsområder",
          "Bekræftes hos en tidligere leder eller HR-kontakt, du oplyser"
        ],
        [
          "Sprog",
          "Certifikat gemt eller et testresultat fra en anerkendt udbyder"
        ],
        [
          "Certificeringer og licenser",
          "Bekræftes hos udstederen eller i det offentlige register"
        ],
        [
          "Offentlige profiler og tilstedeværelse online",
          "Sammenholdt med det, der står i dit CV"
        ]
      ],
      "note": "Vi tjekker ikke straffeattest. Hvis et sådant dokument bliver uploadet, sletter vi det."
    },
    "sample": {
      "label": "Eksempelrapport",
      "heading": "Det ser arbejdsgiveren",
      "text": "En forside med din kode og QR-kode, et resumé og derefter hver linje i dit CV med status, hvordan den blev tjekket, og dato. Rapporten er på dit CV's sprog, med en gratis engelsk version.",
      "placeholder": "[REAL DATA NEEDED: anonymised sample report from a real case, approved by the candidate]"
    },
    "process": {
      "label": "Sådan fungerer det",
      "heading": "Sådan fungerer det",
      "steps": [
        {
          "title": "Opret en konto og upload dit CV",
          "text": "PDF, Word eller et foto. Du tjekker det, vi har læst, og retter det, vi har fået forkert."
        },
        {
          "title": "Betal én gang",
          "text": "Kort eller din lokale betalingsmetode. Tjekket starter med det samme."
        },
        {
          "title": "Svar på vores spørgsmål",
          "text": "Vi beder om dokumenter og kontakter, vi ikke selv kan finde. Du svarer på din konto."
        },
        {
          "title": "Få din rapport og kode",
          "text": "Inden for 10 arbejdsdage efter dit sidste svar. Del koden med de arbejdsgivere, du vælger."
        }
      ]
    },
    "price": {
      "label": "Pris",
      "amount": "1.490 SEK",
      "note": "Én betaling, inkl. moms. Priser i din valuta vises ved betalingen.",
      "rows": [
        [
          "Gyldig i",
          "36 måneder"
        ],
        [
          "Rapport for et opdateret CV",
          "690 SEK"
        ],
        [
          "Ny kode, så gamle links holder op med at virke",
          "Højst én gang om måneden"
        ],
        [
          "Tjek med MitID",
          "Valgfrit"
        ]
      ]
    },
    "control": {
      "label": "Din kontrol",
      "heading": "Din kontrol",
      "points": [
        "Arbejdsgivere skal bruge din kode og logge ind for at åbne rapporten.",
        "Du kan se, hvilke virksomheder der har åbnet den, og hvornår.",
        "Arbejdsgivere kan se rapporten, men ikke downloade den.",
        "Lav en ny kode, når du vil, én gang om måneden.",
        "Slet din konto og dine data, når du vil."
      ]
    },
    "notConfirmed": {
      "label": "Hvis en linje ikke kan bekræftes",
      "heading": "Hvis en linje ikke kan bekræftes",
      "text": "Hvis en kilde ikke svarer eller siger noget andet end dit CV, spørger vi dig, før noget bliver offentliggjort. Du kan rette linjen eller fjerne den fra rapporten. Linjer, vi ikke kunne bekræfte, markeres Ikke verificeret og skjules aldrig."
    },
    "faq": {
      "heading": "Spørgsmål",
      "items": [
        {
          "q": "Kan jeg få pengene tilbage?",
          "a": "Tjekket starter, så snart du har betalt, og det accepterer du ved betalingen. [LAWYER: final wording on withdrawal and refunds under Directive 2011/83/EU art. 14(3)]"
        },
        {
          "q": "Hvad betyder Verificeret?",
          "a": "Det betyder, at vi har bekræftet linjen hos en kilde og gemmer dokumentationen. Det er ingen garanti for dig som person eller som medarbejder. Læs mere på vores side om, hvordan vi verificerer."
        },
        {
          "q": "Hvem kan se mine data?",
          "a": "Vores verifikatorer, mens de arbejder med din sag, og de arbejdsgivere, du giver din kode. Dine data opbevares i EU."
        },
        {
          "q": "Skal jeg bruge MitID?",
          "a": "Nej. Login med MitID er valgfrit. Hvis du bruger det, viser rapporten, at din identitet er bekræftet."
        },
        {
          "q": "Hvad hvis min tidligere arbejdsgiver er lukket?",
          "a": "Vi leder efter anden dokumentation, som offentlige virksomhedsoplysninger, kontrakter eller lønsedler, du sender. Hvis vi ikke kan bekræfte linjen, markeres den Ikke verificeret, og vi forklarer hvorfor."
        }
      ]
    },
    "cta": {
      "heading": "Start med dit CV",
      "text": "Opret en konto, upload dit CV og betal. Tjekket starter med det samme.",
      "button": {
        "label": "Verificér mit CV",
        "path": "/login/?next=seal"
      }
    }
  },
  "sealAudiences": {
    "professionals": {
      "title": "CV-segl til fagfolk · Three Eyes",
      "label": "CV-segl til erfarne fagfolk",
      "heading": "Lad din baggrund tale før samtalen.",
      "lead": "Seniorroller og tillidsposter betyder ofte ugers referencetjek. Med et CV-segl kan arbejdsgiveren se din bekræftede baggrund samme dag, som du søger.",
      "points": [
        [
          "Hver arbejdsgiver og dato bekræftet",
          "Også virksomheder, der siden er fusioneret eller lukket, hvor oplysningerne findes."
        ],
        [
          "Ansvar, ikke kun titler",
          "Vi bekræfter, hvad du lavede, hos en tidligere leder eller HR-kontakt, du oplyser."
        ],
        [
          "Brug det i 36 måneder",
          "Én rapport til hver ansøgning. Opdatér den for 690 SEK, når dit CV ændrer sig."
        ]
      ],
      "faq": [
        {
          "q": "Bliver min nuværende arbejdsgiver kontaktet?",
          "a": "Kun hvis du oplyser dem som kontakt og giver lov. Du bestemmer, hvilke kontakter vi bruger."
        },
        {
          "q": "Hvor lang tid tager det?",
          "a": "10 arbejdsdage efter dit sidste svar."
        }
      ]
    },
    "international": {
      "title": "CV-segl til internationale talenter · Three Eyes",
      "label": "CV-segl til internationale talenter",
      "heading": "Gør din erfaring fra udlandet nem at stole på.",
      "lead": "Arbejdsgivere i Norden, Baltikum og Polen kan ofte ikke vurdere en uddannelse eller en arbejdsgiver fra et andet land. Vi bekræfter dem hos kilden og viser dokumentationen.",
      "points": [
        [
          "Udenlandske uddannelser",
          "Bekræftes hos universitetet eller i det nationale register i det land, hvor du studerede."
        ],
        [
          "Arbejdsgivere i udlandet",
          "Kontaktet på deres eget sprog, hvor vi kan, med datoer og rolle bekræftet."
        ],
        [
          "Rapport på dit CV's sprog og på engelsk",
          "Så arbejdsgivere på alle vores ni markeder kan læse den."
        ]
      ],
      "faq": [
        {
          "q": "Hvilke lande kan I tjekke?",
          "a": "[REAL DATA NEEDED: list of countries and source types the verification team can cover at launch, with typical turnaround]"
        },
        {
          "q": "Tager det længere tid?",
          "a": "Det kan det, fordi nogle kilder svarer langsomt. Vi fortæller dig, hvilke linjer der stadig venter, og hvorfor."
        }
      ]
    },
    "graduates": {
      "title": "CV-segl til nyuddannede · Three Eyes",
      "label": "CV-segl til nyuddannede",
      "heading": "Dit første job, med uddannelsen allerede bekræftet.",
      "lead": "Når dit CV er kort, tæller hver linje. Vi bekræfter din uddannelse, praktik, dine studiejob og sprog, så arbejdsgivere kan tage dem for gode varer.",
      "points": [
        [
          "Uddannelse og karakterer",
          "Bekræftes hos dit uddannelsessted eller i det nationale register."
        ],
        [
          "Praktik og studiejob",
          "Bekræftes hos arbejdsgiveren eller en vejleder, du oplyser."
        ],
        [
          "Sprog",
          "Ud fra dine certifikater eller en anerkendt test."
        ]
      ],
      "faq": [
        {
          "q": "Er der en studiepris?",
          "a": "[REAL DATA NEEDED: decision on student pricing]"
        },
        {
          "q": "Kan jeg tilføje mit speciale eller projekter?",
          "a": "Ja, så længe der er en kilde, vi kan tjekke, som uddannelsesstedets publikationsregister."
        }
      ]
    },
    "shared": {
      "back": "Alt om CV-seglet",
      "pointsLabel": "Det gør seglet for dig",
      "cta": {
        "label": "Verificér mit CV",
        "path": "/login/?next=seal"
      },
      "priceLine": "1.490 SEK inkl. moms · gyldigt i 36 måneder"
    }
  },
  "platform": {
    "title": "Rekrutteringsplatform · Three Eyes",
    "description": "En gratis rekrutteringsplatform med CV-verificering indbygget. Slå job op, driv din karriereside og ansæt på bekræftede fakta. Betal kun, når du ansætter.",
    "hero": {
      "label": "Rekrutteringsplatform",
      "heading": "Ansæt på fakta, du kan tjekke.",
      "lead": "Job, karriereside, kandidater, samtaler og tilbud ét sted, med verificering bygget ind i hvert trin. Gratis at bruge. Du betaler kun, når du ansætter.",
      "cta": {
        "label": "Start gratis",
        "path": "/platform/#start"
      },
      "secondary": {
        "label": "Se demoen",
        "path": "/platform/demo/"
      },
      "note": "Tre måneder gratis. Intet kort."
    },
    "sample": {
      "role": "Logistikanalytiker",
      "meta": "Göteborg · 4 på kortlisten · frist 30. nov.",
      "columns": [
        "Kandidat",
        "Trin",
        "Verificerede linjer"
      ],
      "rows": [
        [
          "Kandidat A",
          "Samtale",
          "5 af 5",
          true
        ],
        [
          "Kandidat B",
          "Samtale",
          "4 af 5",
          false
        ],
        [
          "Kandidat C",
          "Screening",
          "6 af 6",
          true
        ],
        [
          "Kandidat D",
          "Screening",
          "Tjekkes",
          false
        ]
      ],
      "caption": "En kortliste i rekrutteringsplatformen. Eksempeldata."
    },
    "problem": {
      "label": "Problemet",
      "heading": "De fleste CV'er bliver aldrig tjekket.",
      "text": "Det tager tid at tjekke oplysninger, så det sker ofte sent eller slet ikke. Til den tid har du brugt timer på samtaler. [REAL DATA NEEDED: sourced figure on CV discrepancies in our markets, with citation]"
    },
    "overview": {
      "label": "Det får du",
      "heading": "Alt, hvad du skal bruge for at ansætte, ét sted",
      "modules": [
        [
          "Job og karriereside",
          "Slå job op på din egen karriereside, via link, i en widget på dit website og på Three Eyes' jobportal."
        ],
        [
          "Kandidatprofiler",
          "CV'er læses ind i strukturerede profiler. Dit team tjekker og retter dem."
        ],
        [
          "360° due diligence",
          "En rapport om hver kandidat fra offentlige kilder: hvert udsagn i CV'et tjekket, en bredere offentlig profil og et link til hver kilde."
        ],
        [
          "Pipeline",
          "Flyt kandidater fra ansøgning til ansættelse, med trin du kan tilpasse."
        ],
        [
          "Samtaler",
          "Bookinglinks, samtaleguides og vurderingsskemaer."
        ],
        [
          "Tilbud",
          "Skabeloner til tilbud, godkendelser og e-signatur."
        ],
        [
          "Talentpulje",
          "Behold kandidater, der giver lov til det, og få påmindelser, før deres data skal slettes."
        ]
      ]
    },
    "verification": {
      "label": "Verificering i rekrutteringen",
      "heading": "Se, hvad der er bekræftet, før du booker samtalen.",
      "points": [
        "Hver kandidatprofil viser, hvilke CV-linjer der er bekræftet online, og hvilke der skal ses nærmere på.",
        "Kør en 360° due diligence-rapport på enhver kandidat: karriere, virksomheder og bestyrelsesposter, publikationer, nyheder og tilstedeværelse online, hvert fund med links til kilderne.",
        "Send et opklarende spørgsmål med ét klik. Kandidaten svarer på sin konto.",
        "Kandidater med CV-segl viser deres rapport direkte i ansøgningen."
      ]
    },
    "ai": {
      "label": "AI, du styrer",
      "heading": "Din AI-model, dine regler. Eller ingen.",
      "text": "Forbind den AI-udbyder, du allerede bruger, eller slå AI fra. Hvert forslag kommer med en forklaring, og et menneske træffer hver beslutning om en kandidat.",
      "points": [
        [
          "Brug din egen model",
          "Vælg en hvilken som helst udbyder. Vi advarer dig, når en model kører uden for EU."
        ],
        [
          "Forklaringer",
          "Se med almindelige ord, hvorfor en kandidat blev markeret eller rangeret."
        ],
        [
          "Mennesker beslutter",
          "AI afviser aldrig en kandidat på egen hånd."
        ]
      ]
    },
    "pulsanalys": {
      "label": "PulsAnalys-profiler",
      "heading": "Hvad rollen kræver, ved siden af hvordan en kandidat arbejder.",
      "text": "Bestil en PulsAnalys-rekrutteringsprofil til et job og personprofiler til kandidaterne på din kortliste. Det er en betalt tilvalgsydelse, prissat af PulsAnalys og vist, før du bekræfter. Resultaterne gemmes som PDF i jobbet og i kandidatens sag, ved siden af samtalenoterne.",
      "link": {
        "label": "Om PulsAnalys-profiler",
        "path": "/pulsanalys/"
      }
    },
    "compliance": {
      "label": "Sikkerhed og compliance",
      "heading": "Bygget til de regler, du ansætter under.",
      "rows": [
        [
          "Datalagring",
          "I EU"
        ],
        [
          "Opbevaring",
          "Slettedatoer pr. land, med påmindelser og automatisk sletning"
        ],
        [
          "Anonymiseret screening",
          "Slået til som standard indtil samtaletrinnet"
        ],
        [
          "Løngennemsigtighed",
          "Lønfelt påkrævet, hvor loven kræver det"
        ],
        [
          "EU's AI-forordning",
          "Menneskeligt tilsyn, logning og forklaringer for AI-funktioner"
        ],
        [
          "Kandidatens samtykke",
          "Landets regler anvendes, også Finlands godkendelsestrin"
        ]
      ]
    },
    "pricing": {
      "heading": "Gratis at bruge. Betal kun, når du ansætter.",
      "text": "Intet abonnement og ingen brugerlicenser. Vi aftaler et honorar pr. ansættelse med dig, fast eller i procent. Hvis personen stopper inden for tre måneder, får du en kreditering.",
      "link": {
        "label": "Se priser",
        "path": "/pricing/"
      }
    },
    "start": {
      "heading": "Start din gratis prøveperiode",
      "text": "Tilmeld dig, slå dit første job op og inviter dit team. Vi kontakter dig i prøveperioden for at aftale dit honorar.",
      "button": {
        "label": "Opret virksomhedskonto",
        "path": "/login/?next=company-signup"
      }
    },
    "demo": {
      "heading": "Se den, før du tilmelder dig",
      "text": "En guidet rundvisning på platformen med en eksempelvirksomhed, fra det første job til ansættelsen. Den kører af sig selv, eller du kan gå den igennem trin for trin.",
      "button": {
        "label": "Se demoen",
        "path": "/platform/demo/"
      }
    }
  },
  "platformDemo": {
    "title": "Rundvisning på platformen · Three Eyes",
    "description": "En guidet rundvisning på Three Eyes' rekrutteringsplatform med eksempeldata: job, CV-modtagelse, CV-banken, kandidatprofiler, verificering, 360° due diligence-rapporter, pipelinen, roller i teamet og indstillinger.",
    "label": "Rundvisning på platformen",
    "heading": "Se platformen i brug.",
    "lead": "Følg en eksempelvirksomhed gennem rekrutteringen, fra det første job til ansættelsen. Rundvisningen kører af sig selv, eller du kan gå den igennem i dit eget tempo. Alle navne og tal er eksempeldata.",
    "controls": {
      "play": "Afspil",
      "pause": "Pause",
      "prev": "Tilbage",
      "next": "Næste",
      "restart": "Se igen",
      "chapters": "Kapitler",
      "step": "Trin",
      "of": "af"
    },
    "sample": "Eksempeldata",
    "chapters": [
      {
        "title": "Dit arbejdsområde",
        "lines": [
          "Det her er arbejdsområdet for en eksempelvirksomhed. Oversigten viser åbne job, og hvor kandidaterne står.",
          "Hvert job viser, hvor mange der er på hvert trin, så du kan se, hvor rekrutteringen er gået i stå."
        ]
      },
      {
        "title": "Skriv et jobopslag",
        "lines": [
          "Et nyt job starter som kladde. Skriv titel, sted, lønspænd og selve opslaget.",
          "Slå det op, når opslaget er klar. Ansøgningerne kommer derefter ind på jobbets side."
        ]
      },
      {
        "title": "CV'er kommer ind på tre måder",
        "lines": [
          "Ansøgninger er én vej ind. Dit team kan også uploade CV'er samlet eller videresende dem til en e-mailadresse, der oprettes til hvert job.",
          "En administrator slår hver vej til eller fra under Indstillinger. Hvert CV venter på, at et menneske tjekker det, før det bliver en kandidat."
        ]
      },
      {
        "title": "Upload en bunke CV'er",
        "lines": [
          "Slip en mappe med CV'er ind som PDF- eller DOCX-filer. Browseren læser hver fil og finder navn, e-mailadresse og telefonnummer.",
          "Et menneske gennemgår listen og retter det, der er læst forkert.",
          "Når du bekræfter, tilføjes kandidaterne, og hver person får besked om, at vi har deres CV, som GDPR kræver."
        ]
      },
      {
        "title": "Søg i CV-banken",
        "lines": [
          "Alle CV'er, din virksomhed har, kan søges i fuld tekst, ikke kun på tags.",
          "Kombinér ord med AND, OR og NOT, sæt fraser i anførselstegn, og afgræns efter sted, kilde eller tag.",
          "Resultaterne rangeres efter, hvor godt de matcher, og de matchende ord vises."
        ]
      },
      {
        "title": "Åbn en kandidat",
        "lines": [
          "En profil viser CV'et delt op i separate linjer: hvert job, hver uddannelse, hvert sprog og hver certificering.",
          "Dit team tilføjer tags, vurdering og noter og tilføjer kandidaten til et job."
        ]
      },
      {
        "title": "Verificering foretaget af mennesker",
        "lines": [
          "Hver CV-linje har en status. Three Eyes' verifikatorer kontakter de arbejdsgivere, skoler og udstedere, der nævnes i CV'et.",
          "Når en kilde svarer, viser linjen datoen, og hvordan den blev bekræftet.",
          "En linje markeres først Verificeret, når en kilde har bekræftet den. Software markerer aldrig en linje Verificeret."
        ]
      },
      {
        "title": "360° due diligence",
        "lines": [
          "Kør et 360°-tjek fra kandidatens side. Jeres egen AI søger i offentlige kilder efter hvert udsagn i CV'et og efter personens bredere offentlige profil.",
          "Hvert udsagn får et fund: understøttet, delvist understøttet, modsagt eller intet fundet. Hvert fund linker til de sider, det kommer fra, så du selv kan åbne dem.",
          "360°-profilen samler det, der er offentligt om personen: karriere, virksomheder og bestyrelsesposter, publikationer, nyheder og tilstedeværelse online, hver med sine kilder.",
          "Dit team godkender eller afviser hvert fund. Hele rapporten kan udskrives eller gemmes som PDF i kandidatens sag."
        ]
      },
      {
        "title": "Gå videre i pipelinen",
        "lines": [
          "Hvert job har en pipeline: ansøgt, screening, samtale, tilbud og ansat.",
          "Dit team flytter en kandidat videre, når det har besluttet sig. Ingen flyttes eller afvises automatisk.",
          "Når nogen siger ja, markerer du ansættelsen. Det er her, honoraret gælder."
        ]
      },
      {
        "title": "Dit team",
        "lines": [
          "Inviter kolleger som administratorer, HR, rekrutterere eller ansættende ledere.",
          "Ansættende ledere ser kun de job, de er med på, og kan læse og kommentere uden at ændre noget."
        ]
      },
      {
        "title": "Dine regler",
        "lines": [
          "Vælg, hvor længe CV'er gemmes. Platformen viser, hvad der skal slettes, og sletter det, når tiden er gået.",
          "AI er valgfrit. Forbind din egen nøgle fra Mistral, OpenAI eller Anthropic, eller lad AI være slået fra. Med AI slået til læser den CV'er, sammenligner dem med jobbet og kører 360°-tjekkene. Mennesker træffer beslutningerne."
        ]
      }
    ],
    "end": {
      "heading": "Det var platformen.",
      "text": "Prøv den med dine egne job. De første tre måneder er gratis, uden kort, og derefter betaler du kun et honorar, når du ansætter.",
      "primary": {
        "label": "Start gratis",
        "path": "/login/?next=company-signup"
      },
      "secondary": {
        "label": "Tal med os",
        "path": "/about/#contact"
      }
    },
    "noscript": "Rundvisningen kræver JavaScript for at køre. Hvert kapitel er beskrevet i listen."
  },
  "agencies": {
    "title": "Til vikar- og rekrutteringsbureauer · Three Eyes",
    "label": "Til bureauer",
    "heading": "Send kunder kortlister, de kan tjekke.",
    "lead": "Kør opgaver, del verificerede kortlister i en kundeportal, og fakturér fra samme sted. Gratis at bruge, med et honorar pr. placering.",
    "points": [
      [
        "Bureautilstand",
        "Styr kunder og opgaver, hver med sin egen pipeline."
      ],
      [
        "Honorarmodeller",
        "Retainer, no cure no pay eller fast pris pr. opgave. Fakturalinjer oprettes ved hver milepæl."
      ],
      [
        "Kundeportal",
        "Kunderne ser kortlisten, verificeringsresultaterne og dine noter og godkender samtaler."
      ],
      [
        "Verificerede kortlister",
        "Vis, hvilke CV-linjer der er bekræftet, før en kunde bruger tid på samtaler."
      ],
      [
        "Volumen",
        "Massehandlinger og skabeloner til rekruttering i stort omfang."
      ]
    ],
    "cta": {
      "label": "Tal med os",
      "path": "/about/#contact"
    },
    "pointsLabel": "Bygget til bureauarbejde",
    "end": {
      "heading": "Fortæl os, hvordan dit bureau arbejder",
      "text": "Vi sætter prøveperioden op efter dine kunder, dine honorarmodeller og den måde, du præsenterer kandidater på.",
      "button": {
        "label": "Tal med os",
        "path": "/about/#contact"
      }
    }
  },
  "pricing": {
    "end": {
      "heading": "Aftal dit honorar i prøveperioden",
      "text": "Start gratis. I løbet af dine tre måneder aftaler vi et honorar pr. ansættelse, der passer til, hvor ofte du ansætter.",
      "button": {
        "label": "Start gratis",
        "path": "/platform/#start"
      },
      "secondary": {
        "label": "Tal med os",
        "path": "/about/#contact"
      }
    },
    "title": "Priser · Three Eyes",
    "label": "Priser",
    "heading": "Enkle priser, vist i fuldt omfang.",
    "platform": {
      "label": "Virksomheder",
      "heading": "Rekrutteringsplatform",
      "price": "Gratis",
      "sub": "Betal kun, når du ansætter",
      "rows": [
        [
          "Gratis prøveperiode",
          "3 måneder, intet kort"
        ],
        [
          "Honorar pr. ansættelse",
          "Aftalt med dig, fast eller i procent"
        ],
        [
          "Hvornår vi fakturerer",
          "Månedligt, efter den ansattes startdato"
        ],
        [
          "Den ansatte stopper inden for 3 måneder",
          "Kreditering på næste faktura"
        ],
        [
          "Ansættelsen annulleres før start",
          "Intet honorar"
        ]
      ],
      "cta": {
        "label": "Start gratis",
        "path": "/platform/#start"
      },
      "secondary": {
        "label": "Tal med os",
        "path": "/about/#contact"
      }
    },
    "seal": {
      "label": "Jobsøgende",
      "heading": "CV-segl",
      "price": "1.490 SEK",
      "sub": "Én betaling, inkl. moms",
      "rows": [
        [
          "Gyldig i",
          "36 måneder"
        ],
        [
          "Rapport for et opdateret CV",
          "690 SEK"
        ],
        [
          "Rapportens sprog",
          "Dit CV's sprog og engelsk"
        ],
        [
          "Leveringstid",
          "10 arbejdsdage efter dine svar"
        ]
      ],
      "cta": {
        "label": "Verificér mit CV",
        "path": "/cv-seal/"
      }
    },
    "pulsanalys": {
      "label": "PulsAnalys-profiler",
      "text": "Prissat pr. profil af PulsAnalys. Du ser prisen, før du bestiller, i vores rekruttering eller på platformen.",
      "link": {
        "label": "Om PulsAnalys-profiler",
        "path": "/pulsanalys/"
      }
    },
    "recruitment": {
      "label": "Rekruttering og headhunting",
      "text": "Retainer, no cure no pay eller fast pris, aftalt pr. opgave.",
      "link": {
        "label": "Om vores rekrutteringsydelse",
        "path": "/recruitment/"
      }
    },
    "hireDefinition": {
      "heading": "Hvad der tæller som en ansættelse",
      "text": "En kandidat, du markerer som Ansat i platformen, med en startdato. Ansættelser i din gratis prøveperiode er gratis."
    },
    "faq": [
      {
        "q": "Er priserne de samme i alle lande?",
        "a": "Priserne kan variere fra land til land. Du ser altid prisen i din valuta, før du betaler."
      },
      {
        "q": "Hvad sker der, når prøveperioden slutter?",
        "a": "Hvis vi ikke har aftalt et honorar, bliver din konto skrivebeskyttet. Intet slettes, og vi kan forlænge prøveperioden, hvis du har brug for mere tid."
      }
    ]
  },
  "recruitment": {
    "title": "Rekruttering og headhunting · Three Eyes",
    "description": "Rekruttering og headhunting i Norden, Baltikum og Polen. Vores rekrutterere søger, screener og holder samtaler for dig, og hvert CV på din kortliste er tjekket.",
    "label": "Rekruttering og headhunting",
    "heading": "Vi finder menneskene. Vi tjekker, hvad de fortæller dig.",
    "lead": "Vores rekrutterere søger, screener og holder samtaler for dig. Hver kandidat på din kortliste kommer med et CV, der allerede er tjekket.",
    "process": {
      "label": "Sådan arbejder vi",
      "steps": [
        {
          "title": "Opgavebeskrivelse",
          "text": "Vi aftaler rollen, profilen og tidsplanen med dig."
        },
        {
          "title": "Rolleprofil",
          "text": "Hvis du ønsker det, beskriver dit team rollen i en PulsAnalys-rekrutteringsprofil. Den bliver det billede, vi søger efter."
        },
        {
          "title": "Søgning",
          "text": "Vi søger i vores netværk, i Three Eyes' talentpulje og på markedet."
        },
        {
          "title": "Verificeret kortliste",
          "text": "Du får en kortliste, hvor hver kandidats CV er tjekket, med PulsAnalys-profil, hvis du bad om en."
        },
        {
          "title": "Samtaler",
          "text": "Vi holder de første samtaler og planlægger resten sammen med dig."
        },
        {
          "title": "Ansættelse",
          "text": "Vi støtter dig med tilbuddet og holder kontakten de første måneder."
        }
      ]
    },
    "sectors": {
      "label": "Brancher",
      "text": "[REAL DATA NEEDED: sectors and role types the recruitment team covers]"
    },
    "fees": {
      "label": "Honorarer",
      "rows": [
        [
          "Retainer",
          "En del af honoraret ved start, resten ved milepæle"
        ],
        [
          "No cure no pay",
          "Honorar kun, når du ansætter"
        ],
        [
          "Fast pris",
          "Én pris for opgaven"
        ]
      ]
    },
    "contact": {
      "heading": "Fortæl os om rollen",
      "text": "Fortæl os om rollen, stedet, og hvornår personen skal starte.",
      "button": {
        "label": "Kontakt os",
        "path": "/about/#contact"
      }
    }
  },
  "pulsanalys": {
    "title": "PulsAnalys-rekrutteringsprofiler · Three Eyes",
    "description": "Three Eyes tilbyder rekrutteringsprofiler fra PulsAnalys: dit team beskriver rollen, kandidaterne besvarer et DISC-baseret spørgeskema, og de to sammenlignes. I vores rekruttering og på vores rekrutteringsplatform.",
    "label": "PulsAnalys-profiler",
    "heading": "Hvad rollen kræver, og hvordan en kandidat arbejder.",
    "lead": "Three Eyes tilbyder rekrutteringsprofilen fra PulsAnalys, en virksomhed i Stockholm bag DISC-baserede adfærdsprofiler. Vi bruger den i vores egen rekruttering, og virksomheder på vores rekrutteringsplatform kan bestille den til ethvert job.",
    "process": {
      "label": "Sådan fungerer det",
      "steps": [
        {
          "title": "Teamet beskriver rollen",
          "text": "Hver person, der skal arbejde med den nyansatte, svarer på, hvordan de ser rollen."
        },
        {
          "title": "Én kravprofil",
          "text": "PulsAnalys samler svarene i ét billede af de styrker og drivkræfter, rollen kræver. Teamet holder det op mod sine mål, før søgningen starter."
        },
        {
          "title": "Kandidatens personprofil",
          "text": "Kandidaterne på kortlisten besvarer et spørgeskema. Deres profil viser deres styrker, og hvordan de plejer at handle og tilpasse sig på arbejdet."
        },
        {
          "title": "Sammenlignet side om side",
          "text": "Kravprofilen og hver kandidats profil sammenlignes og viser styrker og udviklingsområder. Dit team bruger den til at forberede samtalerne."
        }
      ]
    },
    "where": {
      "label": "Hvor du får den",
      "rows": [
        [
          "I vores rekruttering",
          "En del af opgaven, når du beder om det"
        ],
        [
          "På rekrutteringsplatformen",
          "En betalt tilvalgsydelse på ethvert job eller enhver kandidat"
        ],
        [
          "Pris",
          "Fastsat af PulsAnalys, vist før du bestiller"
        ],
        [
          "Resultater",
          "En PDF i jobbet eller i kandidatens sag"
        ],
        [
          "Spørgeskemaets sprog",
          "[REAL DATA NEEDED: languages from PulsAnalys]"
        ],
        [
          "Tid for kandidaten",
          "[REAL DATA NEEDED: from PulsAnalys]"
        ]
      ]
    },
    "use": {
      "label": "Sådan bruger vi den",
      "text": "En profil beskriver adfærd og præferencer. Vi bruger den til at forberede bedre spørgsmål og samtaler, sammen med samtaler, referencer og det tjekkede CV. Den er aldrig den eneste grund til at vælge eller fravælge en kandidat."
    },
    "about": {
      "label": "Om PulsAnalys",
      "text": "PulsAnalys AB ligger i Stockholm. Ud over rekrutteringsprofilen laver virksomheden person-, team- og 360-profiler og holder kurser i at arbejde med DISC.",
      "link": {
        "label": "pulsanalys.se",
        "path": "https://pulsanalys.se/"
      }
    },
    "contact": {
      "heading": "Tilføj en rolleprofil til din næste ansættelse",
      "text": "Fortæl os om rollen, og hvem der skal arbejde med den nyansatte. Vi sætter profilen op sammen med PulsAnalys.",
      "button": {
        "label": "Kontakt os",
        "path": "/about/#contact"
      },
      "secondary": {
        "label": "Rekrutteringsplatformen",
        "path": "/platform/"
      }
    }
  },
  "verify": {
    "title": "Tjek en rapportkode · Three Eyes",
    "label": "Til arbejdsgivere",
    "heading": "Tjek en kandidats rapport.",
    "lead": "Indtast koden fra kandidatens CV, eller scan QR-koden på rapporten. Du logger ind eller opretter dig og ser derefter rapporten.",
    "see": {
      "heading": "Det ser du",
      "rows": [
        [
          "Hver linje i CV'et",
          "Verificeret eller Ikke verificeret"
        ],
        [
          "Hvordan den blev tjekket",
          "Metode, dato og verifikator"
        ],
        [
          "Dokumentation",
          "Vises med personoplysninger skjult"
        ],
        [
          "Kontakter",
          "Efter rolle, med navne kun hvor kontakten har givet lov"
        ]
      ]
    },
    "rules": {
      "heading": "Regler for visning",
      "points": [
        "Du skal oprette dig eller logge ind først.",
        "Rapporter kan ses, men ikke downloades. Hver side har et vandmærke.",
        "Kandidaten kan se, at din virksomhed har åbnet rapporten.",
        "Koder holder op med at virke, når kandidaten laver en ny, eller rapporten udløber."
      ]
    }
  },
  "trust": {
    "end": {
      "heading": "Spørg os, hvordan et tjek foregår",
      "text": "Vi forklarer alle metoder på denne side, og hvad vi har registreret om dig.",
      "button": {
        "label": "Kontakt os",
        "path": "/about/#contact"
      }
    },
    "title": "Sådan verificerer vi · Three Eyes",
    "label": "Tillid",
    "heading": "Sådan verificerer vi, og hvad det betyder.",
    "lead": "Vi er en verificeringsvirksomhed, så denne side skal være præcis. Hvis noget her er uklart, så skriv til os.",
    "sections": [
      {
        "id": "verification",
        "title": "Sådan foregår verificeringen",
        "body": [
          "Software læser CV'et og opstiller hvert udsagn som en separat linje. Derefter søger den efter bekræftelse i offentlige kilder, som virksomhedsregistre og eksamensregistre.",
          "Vi beder kandidaten om dokumenter og kontakter, vi ikke kunne finde. En uddannet verifikator kontakter derefter skoler, arbejdsgivere og udstedere direkte.",
          "Når en linje kun bekræftes ved et telefonopkald, gennemgår en anden verifikator sagen, før linjen kan markeres Verificeret. Opkald logges, men optages ikke."
        ]
      },
      {
        "id": "meaning",
        "title": "Hvad Verificeret betyder",
        "body": [
          "Verificeret betyder, at vi har tjekket linjen, bekræftet den hos en kilde og gemmer dokumentationen. Ikke verificeret betyder, at vi ikke kunne bekræfte den. Det betyder ikke, at linjen er forkert.",
          "En rapport med CV-segl viser, hvad vi fandt. Den er ingen garanti for kandidaten, og Three Eyes påtager sig intet økonomisk ansvar for ansættelsesbeslutninger. [LAWYER: final wording for consumers and employers in each market]"
        ]
      },
      {
        "id": "evidence",
        "title": "Vores dokumentationsstandard",
        "body": [
          "[REAL DATA NEEDED: evidence standard per item type, approved by the head of verification]"
        ]
      },
      {
        "id": "ai",
        "title": "Sådan bruger vi AI",
        "body": [
          "Vi bruger AI til at læse CV'er og foreslå, hvilke linjer der skal tjekkes. Et menneske gennemgår hvert forslag. AI markerer aldrig en linje Verificeret og afviser aldrig en kandidat.",
          "I rekrutteringsplatformen vælger virksomhederne deres egen AI-udbyder eller slår AI fra. Vi viser, hvilken model der blev brugt, og hvorfor den kom med hvert forslag."
        ]
      },
      {
        "id": "privacy",
        "title": "Privatliv og dine data",
        "body": [
          "Vores databaser og fillagring ligger i EU. Vi opbevarer kun personoplysninger, så længe loven i hvert land tillader det, og sletter dem automatisk derefter.",
          "Du kan se, downloade og slette dine data fra din konto når som helst. [REAL DATA NEEDED: data protection contact]"
        ]
      },
      {
        "id": "security",
        "title": "Sikkerhed",
        "body": [
          "[REAL DATA NEEDED: security measures, certifications and audit status once in place]"
        ]
      },
      {
        "id": "accessibility",
        "title": "Tilgængelighed",
        "body": [
          "Vi bygger efter WCAG 2.2 niveau AA. Hvis noget på sitet ikke virker for dig, så sig til, så retter vi det eller giver dig en anden måde at gøre det på.",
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
    "title": "Om os · Three Eyes",
    "label": "Om Three Eyes",
    "heading": "Tre perspektiver. Én sandhed.",
    "lead": "Kandidaten kender sin historie. Arbejdsgiveren skal kunne stole på den. Three Eyes står imellem dem som et uafhængigt tredje blik, gennem CV-verificering, en rekrutteringsplatform til HR-teams og rekrutteringsydelser.",
    "story": {
      "heading": "Hvorfor vi startede",
      "text": "[REAL DATA NEEDED: founders' story in their own words]"
    },
    "founders": {
      "heading": "Stiftere",
      "text": "[REAL DATA NEEDED: founder names, roles, photos and short bios]"
    },
    "partners": {
      "heading": "Partnere",
      "text": "Vi samarbejder med PulsAnalys AB i Stockholm. Deres rekrutteringsprofil er vores fjerde ydelse, i vores egen rekruttering og på rekrutteringsplatformen. [REAL DATA NEEDED: partner description approved by PulsAnalys]"
    },
    "values": {
      "heading": "Sådan arbejder vi",
      "items": [
        [
          "Vi skriver kun det ned, vi kan bekræfte.",
          "Hvis vi ikke kunne bekræfte noget, siger vi det."
        ],
        [
          "Kandidater behandles med respekt.",
          "De ser fundene først og kan rette dem."
        ],
        [
          "Mennesker træffer beslutningerne.",
          "Software hjælper. Den bestemmer ikke."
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
          "Databeskyttelse",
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
      "heading": "Arbejd hos os",
      "text": "Vi søger verifikatorer med modersmål på alle vores ni markeder. [REAL DATA NEEDED: open roles]"
    }
  },
  "resources": {
    "title": "Ressourcer · Three Eyes",
    "label": "Ressourcer",
    "heading": "Guides til rekruttering i Norden, Baltikum og Polen",
    "lead": "Reglerne for at ansætte og tjekke kandidater er forskellige fra land til land. Vi skriver praktiske guides til hvert marked, med kilder.",
    "planned": [
      "Tjek af ansøgere i Sverige: hvad der er tilladt",
      "Finlands regler for indsamling af ansøgeroplysninger",
      "Løngennemsigtighed: hvad der ændrer sig i hvert land",
      "Hvor længe du må opbevare ansøgeroplysninger, pr. land"
    ],
    "plannedLabel": "Kommende guides",
    "note": "Hvert tal i vores guides har en angivet kilde og en dato."
  },
  "jobs": {
    "title": "Job · Three Eyes",
    "label": "Job",
    "heading": "Job i virksomheder, der ansætter med Three Eyes",
    "lead": "Søg med én konto. Dit CV og dit CV-segl følger med til hver ansøgning.",
    "search": "Søg job",
    "searchPlaceholder": "Rolle, kompetence eller virksomhed",
    "filters": [
      "Land",
      "By",
      "Branche",
      "Fjernarbejde",
      "Sprog"
    ],
    "empty": "Ingen job endnu. Jobportalen åbner, når de første virksomheder slår job op på Three Eyes.",
    "alerts": {
      "heading": "Få nye job på e-mail",
      "text": "Fortæl os, hvad du leder efter, så sender vi dig en e-mail, når et passende job bliver slået op.",
      "label": "E-mail",
      "button": "Opret jobagent",
      "note": "Jobportalen og jobagenterne åbner sammen med platformen."
    }
  },
  "login": {
    "title": "Log ind · Three Eyes",
    "heading": "Log ind på Three Eyes",
    "lead": "Én konto til ansøgninger, dit CV-segl og din virksomheds arbejdsområde.",
    "email": "E-mail",
    "button": "Send mig et login-link",
    "or": "Eller",
    "passkey": "Brug en adgangsnøgle",
    "eid": "Brug MitID",
    "note": "Login åbner sammen med platformen. Siden viser de planlagte loginmuligheder.",
    "roles": [
      [
        "Jobsøgende og ansøgere",
        "Ansøgninger, spørgsmål, dokumenter og dit CV-segl"
      ],
      [
        "Virksomheder",
        "Job, kandidater og dit team"
      ],
      [
        "Arbejdsgivere, der tjekker en rapport",
        "Rapporter, som kandidater har delt med dig"
      ]
    ]
  },
  "legal": {
    "privacy": {
      "title": "Privatlivspolitik",
      "body": "[LAWYER: privacy notice for jobseekers, applicants, company users and employer verifiers]"
    },
    "terms": {
      "title": "Vilkår",
      "body": "[LAWYER: terms for jobseekers, customer companies and employer verifiers, including withdrawal and refund terms]"
    },
    "cookies": {
      "title": "Cookies",
      "body": "Vi bruger kun de cookies, der er nødvendige for, at sitet virker. [LAWYER: cookie policy and list]"
    }
  },
  "notFound": {
    "title": "Siden blev ikke fundet · Three Eyes",
    "heading": "Vi kunne ikke finde den side.",
    "text": "Den kan være flyttet, eller linket kan være forkert.",
    "home": "Gå til forsiden"
  },
  "meta": {
    "siteName": "Three Eyes",
    "defaultDescription": "Three Eyes verificerer CV'er, giver HR-teams en rekrutteringsplatform med indbygget verificering, rekrutterer for virksomheder og tilbyder rekrutteringsprofiler fra PulsAnalys. Til arbejdsgivere og jobsøgende i Norden, Baltikum og Polen."
  },
  "common": {
    "skipToContent": "Spring til indholdet",
    "language": "Sprog",
    "chooseLanguage": "Vælg sprog",
    "menu": "Menu",
    "close": "Luk",
    "logIn": "Log ind",
    "verified": "Verificeret",
    "notVerified": "Ikke verificeret",
    "draftLanguageNotice": "Denne side findes endnu ikke på dit sprog. Du læser den engelske version.",
    "sample": "Eksempel",
    "checking": "Tjekkes",
    "codeForm": {
      "label": "Rapportkode",
      "placeholder": "7KQ4 M2XD",
      "submit": "Åbn rapporten"
    },
    "inclVat": "inkl. moms"
  },
  "nav": {
    "jobseekers": "CV-segl",
    "jobs": "Job",
    "platform": "Rekrutteringsplatform",
    "recruitment": "Rekruttering",
    "pricing": "Priser",
    "trust": "Sådan verificerer vi",
    "checkCode": "Tjek en rapportkode",
    "menus": [
      {
        "label": "Jobsøgende",
        "intro": {
          "title": "CV-segl",
          "text": "Hver linje i dit CV tjekket. Én kode til alle arbejdsgivere.",
          "path": "/cv-seal/"
        },
        "links": [
          [
            "Til fagfolk",
            "/cv-seal/professionals/",
            "Lad din baggrund tale før samtalen"
          ],
          [
            "Til internationale talenter",
            "/cv-seal/international/",
            "Gør erfaring fra udlandet nem at stole på"
          ],
          [
            "Til nyuddannede",
            "/cv-seal/graduates/",
            "Din uddannelse og praktik, bekræftet"
          ],
          [
            "Job",
            "/jobs/",
            "Søg med én konto"
          ]
        ]
      },
      {
        "label": "Virksomheder",
        "intro": {
          "title": "Rekrutteringsplatform",
          "text": "Gratis at bruge. Betal kun, når du ansætter.",
          "path": "/platform/"
        },
        "links": [
          [
            "Til bureauer",
            "/platform/agencies/",
            "Verificerede kortlister og en kundeportal"
          ],
          [
            "Rekruttering og headhunting",
            "/recruitment/",
            "Vi finder menneskene og tjekker deres CV'er"
          ],
          [
            "PulsAnalys-profiler",
            "/pulsanalys/",
            "Hvad rollen kræver, og hvordan en kandidat arbejder"
          ],
          [
            "Priser",
            "/pricing/",
            "Enkle priser, vist i fuldt omfang"
          ],
          [
            "Tjek en rapportkode",
            "/verify/",
            "Se en rapport, som en kandidat har delt med dig"
          ]
        ]
      },
      {
        "label": "Tillid",
        "intro": {
          "title": "Sådan verificerer vi",
          "text": "Hvad Verificeret betyder, og hvad det ikke betyder.",
          "path": "/trust/"
        },
        "links": [
          [
            "Dokumentationsstandard",
            "/trust/#evidence",
            "Hvad vi accepterer som bevis"
          ],
          [
            "Sådan bruger vi AI",
            "/trust/#ai",
            "Software foreslår, mennesker beslutter"
          ],
          [
            "Privatliv og dine data",
            "/trust/#privacy",
            "Opbevaret i EU, slettet til tiden"
          ],
          [
            "Tilgængelighed",
            "/trust/#accessibility",
            "Bygget efter WCAG 2.2 AA"
          ]
        ]
      }
    ],
    "about": "Om os"
  },
  "footer": {
    "tagline": "Verificerede talenter. Rekruttering, man kan stole på.",
    "groups": [
      {
        "title": "Jobsøgende",
        "links": [
          [
            "CV-segl",
            "/cv-seal/"
          ],
          [
            "Til fagfolk",
            "/cv-seal/professionals/"
          ],
          [
            "Til internationale talenter",
            "/cv-seal/international/"
          ],
          [
            "Til nyuddannede",
            "/cv-seal/graduates/"
          ],
          [
            "Job",
            "/jobs/"
          ]
        ]
      },
      {
        "title": "Virksomheder",
        "links": [
          [
            "Rekrutteringsplatform",
            "/platform/"
          ],
          [
            "Til bureauer",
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
            "Tjek en rapportkode",
            "/verify/"
          ]
        ]
      },
      {
        "title": "Three Eyes",
        "links": [
          [
            "Om os",
            "/about/"
          ],
          [
            "Sådan verificerer vi",
            "/trust/"
          ],
          [
            "Ressourcer",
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
            "Privatlivspolitik",
            "/legal/privacy/"
          ],
          [
            "Vilkår",
            "/legal/terms/"
          ],
          [
            "Cookies",
            "/legal/cookies/"
          ],
          [
            "Tilgængelighed",
            "/trust/#accessibility"
          ]
        ]
      }
    ],
    "company": "[REAL DATA NEEDED: registered company name, org. no., address]",
    "dataNote": "Dine data opbevares i EU."
  },
  "home": {
    "title": "Three Eyes · CV-verificering, rekrutteringsplatform og rekruttering",
    "hero": {
      "heading": "Rekruttering på verificerede fakta.",
      "label": "Three Eyes · Norden, Baltikum og Polen",
      "lead": "Three Eyes er en uafhængig virksomhed af mennesker, der arbejder for arbejdsgivere og jobsøgende. Vi verificerer CV'er, leverer rekrutteringssoftware til HR-afdelinger, rekrutterer på vegne af virksomheder og tilbyder rekrutteringsprofiler fra PulsAnalys. Software hjælper med læsningen. Mennesker træffer hver beslutning.",
      "servicesLabel": "Vores ydelser",
      "primary": "Verificér mit CV",
      "secondary": "Rekrutteringsplatform",
      "links": [
        [
          "CV-seglet, til jobsøgende",
          "/cv-seal/"
        ],
        [
          "Rekrutteringsplatformen, til virksomheder",
          "/platform/"
        ]
      ]
    },
    "report": {
      "caption": "Uddrag af en rapport med CV-segl, med verifikatorens noter. Eksempeldata.",
      "title": "Rapport med CV-segl",
      "candidate": "Eksempelkandidat",
      "code": "Report code 7KQ4 M2XD · valid until Oct 2029",
      "lines": [
        {
          "item": "Cand.polyt., produktion og ledelse",
          "sub": "2015–2017",
          "verified": true,
          "note": "Bekræftet hos universitetets studieadministration",
          "date": "12. okt. 2026"
        },
        {
          "item": "Logistikanalytiker",
          "sub": "Example Logistics AB · 2019–2023",
          "verified": true,
          "note": "Bekræftet af tidligere arbejdsgivers HR. Gennemgået af en anden verifikator.",
          "date": "13. okt. 2026"
        },
        {
          "item": "Svensk, professionelt niveau",
          "sub": "Sprogcertifikat",
          "verified": true,
          "note": "Certifikatet tjekket hos udstederen",
          "date": "13. okt. 2026"
        },
        {
          "item": "Projektleder, lagersystem",
          "sub": "2021–2022",
          "verified": false,
          "note": "Arbejdsgiveren svarede ikke inden fristen",
          "date": "14. okt. 2026"
        }
      ],
      "summary": "3 af 4 linjer verificeret",
      "signed": "Godkendt af verifikator"
    },
    "people": {
      "label": "Hvem der udfører arbejdet",
      "heading": "Bag hvert tjek står et navn.",
      "lead": "Three Eyes er en virksomhed af mennesker. Vores verifikatorer ringer til registrene, skolerne og de tidligere ledere. Vores rekrutterere screener og holder samtaler med de mennesker, de foreslår. Når en rapport udstedes, har en navngiven verifikator underskrevet den.",
      "text": [
        "Vi bruger AI, hvor den sparer timer uden at gå på kompromis med dømmekraften. Den deler et CV op i separate linjer og peger på de udsagn, der skal ses nærmere på. Den markerer aldrig en linje Verificeret og afviser aldrig en kandidat. De beslutninger bliver hos et menneske.",
        "En ansættelse afgør, hvor nogen skal tilbringe sine arbejdsdage. Det fortjener mennesker, der lytter grundigt og tager telefonen, når et dokument ikke er nok. Det er det arbejde, vi har valgt, og vi gør det selv."
      ],
      "rows": [
        [
          "Hvem der bekræfter en linje",
          "En verifikator fra Three Eyes, sammen med kilden"
        ],
        [
          "En linje, der kun er bekræftet telefonisk",
          "Gennemgået af en anden verifikator"
        ],
        [
          "Hvem der sammensætter en kortliste",
          "En rekrutterer, der har vurderet hver kandidat"
        ],
        [
          "Hvad AI gør",
          "Læser og sorterer. Et menneske beslutter"
        ]
      ]
    },
    "statement": {
      "label": "Hvad der binder dem sammen",
      "text": "Én standard bag hver ydelse. Vi tjekker, hvad et CV siger, med de mennesker, der kan bekræfte det, og vi gemmer dokumentationen.",
      "marks": [
        "standard",
        "dokumentationen."
      ]
    },
    "pillars": {
      "label": "Vores ydelser",
      "detailHeading": "Sådan fungerer hver ydelse",
      "caption": "Eksempeldata.",
      "items": [
        {
          "who": "Til jobsøgende",
          "name": "CV-verificering",
          "short": "Vi bekræfter hver linje i et CV hos kilden.",
          "text": "Hver linje i et CV bekræftet hos kilden. Én rapportkode, du kan dele med enhver arbejdsgiver.",
          "link": "Om CV-seglet",
          "path": "/cv-seal/",
          "doc": {
            "title": "Rapport med CV-segl",
            "rows": [
              [
                "Cand.polyt., produktion og ledelse",
                "Verificeret",
                true
              ],
              [
                "Logistikanalytiker",
                "Verificeret",
                true
              ],
              [
                "Projektleder",
                "Ikke verificeret",
                false
              ]
            ]
          }
        },
        {
          "who": "Til HR-teams",
          "name": "Rekrutteringsplatform",
          "short": "Software til HR-afdelinger, der selv står for deres rekruttering.",
          "text": "Job, kandidater, samtaler og tilbud i ét system, med tjekkene indbygget. Intet honorar, før du ansætter.",
          "link": "Om rekrutteringsplatformen",
          "path": "/platform/",
          "doc": {
            "title": "Logistikanalytiker · kortliste",
            "rows": [
              [
                "Kandidat A",
                "5 af 5 verificeret",
                true
              ],
              [
                "Kandidat B",
                "4 af 5 verificeret",
                false
              ],
              [
                "Kandidat C",
                "Tjekkes",
                false
              ]
            ]
          }
        },
        {
          "who": "Til ansættende ledere",
          "name": "Rekruttering",
          "short": "Vi finder, vurderer og præsenterer kandidater for dig.",
          "text": "Vores rekrutterere søger, screener og holder samtaler for dig. Hvert CV på din kortliste kommer tjekket.",
          "link": "Om vores rekrutteringsydelse",
          "path": "/recruitment/",
          "doc": {
            "title": "Søgning · Logistikchef",
            "rows": [
              [
                "Opgave og profil",
                "Aftalt",
                false
              ],
              [
                "Søgning og samtaler",
                "Færdig",
                false
              ],
              [
                "Kortliste, CV'er tjekket",
                "Sendt",
                true
              ]
            ]
          }
        },
        {
          "who": "Til rekrutteringsteams",
          "name": "PulsAnalys-profiler",
          "short": "Sammenlign, hvad rollen kræver, med hvordan en kandidat arbejder.",
          "text": "Rekrutteringsprofiler fra vores partner PulsAnalys, baseret på DISC. Dit team beskriver rollen, kandidaterne besvarer et spørgeskema, og de to sammenlignes.",
          "link": "Om PulsAnalys-profiler",
          "path": "/pulsanalys/",
          "doc": {
            "title": "Byggeleder · rolleprofil",
            "rows": [
              [
                "Svar fra teamet",
                "6 af 6",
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
      "label": "Hvad der adskiller os",
      "heading": "Hvad CV'et siger, og hvordan personen arbejder.",
      "lead": "De fleste rekrutteringer sammenligner CV'er. Vi lægger to ting mere frem for dem, der beslutter: hvert udsagn tjekket hos kilden og en PulsAnalys-profil, der sammenligner kandidaten med det, teamet siger, rollen kræver.",
      "text": "PulsAnalys AB i Stockholm laver DISC-baserede profiler til personer, teams og rekruttering. Deres rekrutteringsprofil er en del af vores egen rekruttering, og virksomheder på vores rekrutteringsplatform kan bestille den til ethvert job.",
      "rows": [
        [
          "Hvad CV'et siger",
          "Tjekket hos kilden af en verifikator"
        ],
        [
          "Hvad rollen kræver",
          "En PulsAnalys-rekrutteringsprofil, ud fra teamets svar"
        ],
        [
          "Hvordan kandidaten arbejder",
          "En PulsAnalys-personprofil"
        ],
        [
          "Hvem der beslutter",
          "Dit ansættelsesteam, med alle tre foran sig"
        ]
      ],
      "link": "Om PulsAnalys-profiler"
    },
    "sees": {
      "heading": "Den samme rapport, uanset hvor du møder kandidaten",
      "text": "En rapport opstiller hver linje i CV'et, dens status og verifikatorens note. Jobsøgende deler den med en kode, HR-teams ser den i platformen, og den følger med hver kortliste, vores rekrutterere sender.",
      "link": "Sådan verificerer vi"
    },
    "recruitmentFacts": {
      "heading": "Rekruttering",
      "text": "Til virksomheder, der vil have os til at finde menneskene og køre processen.",
      "rows": [
        [
          "Honorarmodeller",
          "Retainer, no cure no pay eller fast pris"
        ],
        [
          "Kortliste",
          "Hvert CV tjekket, før du ser det"
        ],
        [
          "Markeder",
          "Norden, Baltikum og Polen"
        ]
      ],
      "link": "Om vores rekrutteringsydelse"
    },
    "services": [
      {
        "who": "Til jobsøgende",
        "name": "CV-segl",
        "text": "Få dit CV tjekket én gang, og del én rapportkode med enhver arbejdsgiver.",
        "path": "/cv-seal/"
      },
      {
        "who": "Til arbejdsgivere",
        "name": "Rekrutteringsplatform",
        "text": "Slå stillinger op, gennemgå kandidater, og se, hvilke udsagn der er bekræftet. Intet honorar, før du ansætter.",
        "path": "/platform/"
      },
      {
        "who": "Til ansættende ledere",
        "name": "Rekruttering",
        "text": "Vi kører søgningen sammen med dig, og hvert CV på kortlisten kommer tjekket.",
        "path": "/recruitment/"
      },
      {
        "who": "Til rekrutteringsteams",
        "name": "PulsAnalys-profiler",
        "text": "Sammenlign, hvad rollen kræver, med hvordan hver kandidat arbejder, i vores rekruttering eller på platformen.",
        "path": "/pulsanalys/"
      }
    ],
    "routes": [
      {
        "title": "Jobsøgende",
        "text": "Få dit CV tjekket én gang, og del derefter rapporten med arbejdsgivere gennem en personlig kode.",
        "link": [
          "Om CV-seglet",
          "/cv-seal/"
        ]
      },
      {
        "title": "Virksomheder",
        "text": "En rekrutteringsplatform med indbygget verificering. Den er gratis at bruge. Du betaler et honorar, når du ansætter.",
        "link": [
          "Om rekrutteringsplatformen",
          "/platform/"
        ]
      },
      {
        "title": "Arbejdsgivere med en kode",
        "text": "Indtast den kode, en kandidat har givet dig, for at åbne rapporten.",
        "inputLabel": "Rapportkode",
        "placeholder": "7KQ4 M2XD",
        "submit": "Åbn rapporten"
      }
    ],
    "how": {
      "heading": "Tre tjek for hver linje",
      "intro": "En linje markeres først Verificeret, når en kilde har bekræftet den, og dokumentationen er gemt.",
      "steps": [
        {
          "title": "Offentlige registre",
          "text": "Vi opstiller hvert udsagn i CV'et og leder efter det i offentlige kilder, som virksomheds- og eksamensregistre."
        },
        {
          "title": "Dokumenter fra kandidaten",
          "text": "Hvor registrene ikke rækker, beder vi kandidaten om dokumenter eller en kontakt hos kilden."
        },
        {
          "title": "Bekræftelse fra en verifikator",
          "text": "En verifikator kontakter universitetet, arbejdsgiveren eller udstederen, noterer, hvad de bekræftede, og underskriver rapporten."
        }
      ],
      "note": "En linje, vi ikke kan bekræfte, markeres Ikke verificeret, med begrundelsen."
    },
    "meaning": {
      "heading": "Hvad Verificeret betyder",
      "text": "Verificeret betyder, at vi har bekræftet udsagnet hos en kilde og gemmer dokumentationen. Det er ikke en vurdering af personen, og det er ikke en garanti.",
      "source": "Fra vores verificeringsstandard",
      "link": "Vores verificeringsstandard"
    },
    "seal": {
      "heading": "CV-verificering",
      "text": "Til jobsøgende, der vil have arbejdsgivere til at se en tjekket baggrund.",
      "rows": [
        [
          "Pris",
          "1.490 SEK inkl. moms"
        ],
        [
          "Gyldig i",
          "36 måneder"
        ],
        [
          "Klar",
          "10 arbejdsdage efter dit sidste svar"
        ],
        [
          "Rapport for et opdateret CV",
          "690 SEK"
        ],
        [
          "Rapportens sprog",
          "Dit CV's sprog og engelsk"
        ]
      ],
      "link": "Om CV-seglet"
    },
    "pulsFacts": {
      "heading": "PulsAnalys-profiler",
      "text": "Til rekrutteringsteams, der vil sammenligne rollen med kandidaten.",
      "rows": [
        [
          "Baseret på",
          "DISC, fra PulsAnalys AB, Stockholm"
        ],
        [
          "Bestilles",
          "I vores rekruttering eller på platformen"
        ],
        [
          "Pris",
          "Fastsat af PulsAnalys, vist før du bestiller"
        ]
      ],
      "link": "Om PulsAnalys-profiler"
    },
    "companies": {
      "heading": "Rekrutteringsplatform",
      "text": "Til HR-teams, der selv står for deres rekruttering, med verificering i hvert trin.",
      "rows": [
        [
          "Pris",
          "Intet honorar, før du ansætter"
        ],
        [
          "Gratis prøveperiode",
          "Tre måneder, intet kort"
        ],
        [
          "Data",
          "Opbevaret i EU"
        ],
        [
          "AI",
          "Din egen model, eller ingen"
        ]
      ],
      "link": "Om rekrutteringsplatformen"
    }
  }
};
