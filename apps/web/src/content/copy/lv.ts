import type { Copy } from "./en";

/**
 * lv copy, written from the English on 2026-12-04.
 * Waiting for a native copywriter's review before launch (decision log, Q37 revised).
 * Generated from the English structure: paths, ids and links stay as in en.ts.
 */
export const lv: Copy = {
  "cvSeal": {
    "toc": {
      "label": "Šajā lapā",
      "links": [
        [
          "Kam tas paredzēts",
          "#for"
        ],
        [
          "Ko mēs pārbaudām",
          "#checked"
        ],
        [
          "Kā tas darbojas",
          "#process"
        ],
        [
          "Cena",
          "#price"
        ],
        [
          "Tava kontrole",
          "#control"
        ],
        [
          "Ja rindu nevar apstiprināt",
          "#not-confirmed"
        ],
        [
          "Jautājumi",
          "#faq"
        ]
      ]
    },
    "tabs": [
      {
        "label": "Izglītība",
        "example": "MSc rūpnieciskajā inženierijā, 2017",
        "method": "Apstiprināts universitātes studiju daļā",
        "evidence": "Izraksts no diplomu reģistra saglabāts",
        "time": "Parasti visātrāk apstiprināmā rinda"
      },
      {
        "label": "Darbavietas",
        "example": "Loģistikas analītiķis, 2019–2023",
        "method": "Apstiprināts bijušā darba devēja personāla daļā",
        "evidence": "Zvanu žurnāls, otrā pārbaudītāja pārskats",
        "time": "Atkarīgs no tā, cik ātri atbild darba devējs"
      },
      {
        "label": "Valodas",
        "example": "Zviedru valoda, profesionālā līmenī",
        "method": "Sertifikāts pārbaudīts pie izdevēja",
        "evidence": "Sertifikāta kopija saglabāta",
        "time": "Ātri, ja augšupielādē sertifikātu"
      },
      {
        "label": "Sertifikāti",
        "example": "PRINCE2 Practitioner",
        "method": "Pārbaudīts izdevēja publiskajā reģistrā",
        "evidence": "Reģistra ieraksts saglabāts",
        "time": "Parasti apstiprina tiešsaistē"
      }
    ],
    "tabsLabels": {
      "item": "Tavā CV",
      "method": "Kā mēs to pārbaudām",
      "evidence": "Pierādījumi, ko glabājam",
      "time": "Laiks"
    },
    "illustration": "Ilustrācija. Pirms palaišanas to aizstās īsts anonimizēts pārskats.",
    "activity": {
      "title": "Kas atvēra tavu pārskatu",
      "rows": [
        [
          "Uzņēmums A",
          "Atvērts šodien plkst. 9.42"
        ],
        [
          "Uzņēmums B",
          "Atvērts pirmdien plkst. 14.10"
        ]
      ],
      "regenerate": "Jauns kods"
    },
    "message": {
      "from": "Three Eyes",
      "text": "Šo mēs vēl neesam varējuši apstiprināt. Lūk, kas mums no tevis vajadzīgs.",
      "line": "Projekta vadītājs, noliktavas sistēma",
      "actions": [
        "Pievienot kontaktpersonu",
        "Augšupielādēt dokumentu",
        "Noņemt rindu"
      ]
    },
    "title": "CV zīmogs · Three Eyes",
    "description": "Ļauj Three Eyes pārbaudīt katru tava CV rindu un dalies ar rezultātu ar darba devējiem, izmantojot vienu kodu. 1490 SEK ar PVN, derīgs 36 mēnešus.",
    "hero": {
      "label": "Darba meklētājiem",
      "heading": "CV zīmogs",
      "lead": "Mēs apstiprinām tavu izglītību, darbavietas, valodas un sertifikātus pie cilvēkiem un reģistriem, kas aiz tiem stāv. Darba devēji ievada tavu kodu un redz, kas tika apstiprināts, kā un kad.",
      "cta": {
        "label": "Pārbaudīt manu CV",
        "path": "/login/?next=seal"
      },
      "secondary": {
        "label": "Skatīt parauga pārskatu",
        "path": "/cv-seal/#sample"
      }
    },
    "statement": {
      "label": "Kas ir zīmogs",
      "text": "Tavs CV, rindu pa rindai pārbaudīts pie skolām, darba devējiem un izdevējiem, kas aiz tā stāv. Ar vienu kodu darba devējs redz, kas tika apstiprināts.",
      "marks": [
        "pārbaudīts",
        "kodu"
      ]
    },
    "audiences": {
      "label": "Kam tas paredzēts",
      "items": [
        {
          "title": "Pieredzējuši profesionāļi",
          "text": "Vadošiem un uzticības amatiem, kur darba devēji rūpīgi pārbauda atsauksmes.",
          "path": "/cv-seal/professionals/"
        },
        {
          "title": "Starptautiski talanti",
          "text": "Tiem, kuru grāds vai darba devēji ir citā valstī, nevis tajā, kur viņi piesakās darbam.",
          "path": "/cv-seal/international/"
        },
        {
          "title": "Absolventi",
          "text": "Pirmajam darbam, ar apstiprinātu grādu, praksēm un valodām.",
          "path": "/cv-seal/graduates/"
        }
      ]
    },
    "checked": {
      "label": "Ko mēs pārbaudām",
      "heading": "Ko mēs pārbaudām",
      "intro": "Katra rinda tavā pārskatā ir atzīmēta kā Apstiprināts vai Nav apstiprināts. Starpstāvokļa nav, un katrai apstiprinātai rindai pierādījumi ir saglabāti.",
      "rows": [
        [
          "Grādi un diplomi",
          "Apstiprina skola vai valsts reģistrs"
        ],
        [
          "Darbavietas un datumi",
          "Apstiprina darba devējs vai tevis iesniegti algas vai līguma dokumenti"
        ],
        [
          "Amatu nosaukumi un pienākumi",
          "Apstiprina tevis norādīts bijušais vadītājs vai personāla speciālists"
        ],
        [
          "Valodas",
          "Sertifikāts saglabāts vai atzīta testa nodrošinātāja rezultāts"
        ],
        [
          "Sertifikāti un licences",
          "Apstiprina izdevējs vai publiskais reģistrs"
        ],
        [
          "Publiskie profili un klātbūtne tiešsaistē",
          "Salīdzināts ar to, kas rakstīts tavā CV"
        ]
      ],
      "note": "Mēs nepārbaudām sodu reģistru. Ja šāds dokuments tiek augšupielādēts, mēs to dzēšam."
    },
    "sample": {
      "label": "Parauga pārskats",
      "heading": "Ko redz darba devējs",
      "text": "Titullapa ar tavu kodu un QR kodu, kopsavilkums un pēc tam katra tava CV rinda ar statusu, pārbaudes veidu un datumu. Pārskats ir tava CV valodā, un angļu valodas versija ir bez maksas.",
      "placeholder": "[REAL DATA NEEDED: anonymised sample report from a real case, approved by the candidate]"
    },
    "process": {
      "label": "Kā tas darbojas",
      "heading": "Kā tas darbojas",
      "steps": [
        {
          "title": "Izveido kontu un augšupielādē savu CV",
          "text": "PDF, Word vai fotoattēls. Tu pārbaudi, ko mēs nolasījām, un izlabo, ja kaut kas ir nepareizi."
        },
        {
          "title": "Samaksā vienreiz",
          "text": "Ar karti vai vietējo maksājuma veidu. Pārbaude sākas uzreiz."
        },
        {
          "title": "Atbildi uz mūsu jautājumiem",
          "text": "Mēs lūdzam dokumentus un kontaktus, ko paši nevaram atrast. Tu atbildi savā kontā."
        },
        {
          "title": "Saņem pārskatu un kodu",
          "text": "10 darba dienu laikā pēc tavas pēdējās atbildes. Dalies ar kodu ar jebkuru darba devēju, kuru izvēlies."
        }
      ]
    },
    "price": {
      "label": "Cena",
      "amount": "1490 SEK",
      "note": "Viens maksājums, ar PVN. Cenas tavā valūtā redzamas, veicot maksājumu.",
      "rows": [
        [
          "Derīgs",
          "36 mēneši"
        ],
        [
          "Pārskats par atjauninātu CV",
          "690 SEK"
        ],
        [
          "Jauns kods, tāpēc vecās saites vairs nedarbojas",
          "Ne biežāk kā reizi mēnesī"
        ],
        [
          "Pārbaude ar eID",
          "Pēc izvēles"
        ]
      ]
    },
    "control": {
      "label": "Tava kontrole",
      "heading": "Tava kontrole",
      "points": [
        "Darba devējiem vajag tavu kodu, un viņiem jāpieslēdzas, lai atvērtu pārskatu.",
        "Tu redzi, kuri uzņēmumi to atvēra un kad.",
        "Darba devēji var skatīt pārskatu, bet nevar to lejupielādēt.",
        "Izveido jaunu kodu jebkurā laikā, reizi mēnesī.",
        "Dzēs savu kontu un datus, kad vien vēlies."
      ]
    },
    "notConfirmed": {
      "label": "Ja rindu nevar apstiprināt",
      "heading": "Ja rindu nevar apstiprināt",
      "text": "Ja avots neatbild vai saka ko citu, nekā rakstīts tavā CV, mēs jautājam tev, pirms kaut kas tiek publicēts. Tu vari rindu izlabot vai izņemt no pārskata. Rindas, ko nevarējām apstiprināt, tiek atzīmētas kā Nav apstiprināts un nekad netiek slēptas."
    },
    "faq": {
      "heading": "Jautājumi",
      "items": [
        {
          "q": "Vai varu saņemt naudu atpakaļ?",
          "a": "Pārbaude sākas, tiklīdz tu samaksā, un tu tam piekrīti maksājot. [LAWYER: final wording on withdrawal and refunds under Directive 2011/83/EU art. 14(3)]"
        },
        {
          "q": "Ko nozīmē Apstiprināts?",
          "a": "Tas nozīmē, ka mēs apstiprinājām rindu pie avota un glabājam pierādījumus. Tā nav garantija par tevi kā cilvēku vai darbinieku. Vairāk lasi mūsu lapā par to, kā mēs pārbaudām."
        },
        {
          "q": "Kas var redzēt manus datus?",
          "a": "Mūsu pārbaudītāji, kamēr strādā ar tavu lietu, un darba devēji, kuriem tu dod savu kodu. Tavi dati tiek glabāti ES."
        },
        {
          "q": "Vai man vajadzīgs eID?",
          "a": "Nē. Pieslēgšanās ar eID nav obligāta. Ja to izmanto, pārskatā redzams, ka tava identitāte ir apstiprināta."
        },
        {
          "q": "Ko darīt, ja mans bijušais darba devējs ir beidzis darbību?",
          "a": "Mēs meklējam citus pierādījumus, piemēram, publiskus uzņēmumu datus vai tevis iesniegtus līgumus un algas lapiņas. Ja rindu nevaram apstiprināt, tā tiek atzīmēta kā Nav apstiprināts, un mēs paskaidrojam iemeslu."
        }
      ]
    },
    "cta": {
      "heading": "Sāc ar savu CV",
      "text": "Izveido kontu, augšupielādē CV un samaksā. Pārbaude sākas uzreiz.",
      "button": {
        "label": "Pārbaudīt manu CV",
        "path": "/login/?next=seal"
      }
    }
  },
  "sealAudiences": {
    "professionals": {
      "title": "CV zīmogs profesionāļiem · Three Eyes",
      "label": "CV zīmogs pieredzējušiem profesionāļiem",
      "heading": "Ļauj savai pieredzei runāt jau pirms intervijas.",
      "lead": "Vadošie un uzticības amati bieži nozīmē nedēļām ilgu atsauksmju pārbaudi. Ar CV zīmogu darba devējs redz tavu apstiprināto pieredzi jau tajā dienā, kad piesakies.",
      "points": [
        [
          "Katrs darba devējs un datums apstiprināts",
          "Arī uzņēmumi, kas kopš tā laika apvienojušies vai slēgti, ja dati to ļauj."
        ],
        [
          "Pienākumi, ne tikai amatu nosaukumi",
          "Mēs apstiprinām, ko tu darīji, pie tevis norādīta bijušā vadītāja vai personāla speciālista."
        ],
        [
          "Izmanto to 36 mēnešus",
          "Viens pārskats katram pieteikumam. Atjaunini to par 690 SEK, kad tavs CV mainās."
        ]
      ],
      "faq": [
        {
          "q": "Vai sazināsies ar manu pašreizējo darba devēju?",
          "a": "Tikai tad, ja norādi viņu kā kontaktu un tam piekrīti. Tu izlem, kurus kontaktus mēs izmantojam."
        },
        {
          "q": "Cik ilgi tas aizņem?",
          "a": "10 darba dienas pēc tavas pēdējās atbildes."
        }
      ]
    },
    "international": {
      "title": "CV zīmogs starptautiskiem talantiem · Three Eyes",
      "label": "CV zīmogs starptautiskiem talantiem",
      "heading": "Padari ārzemēs iegūto pieredzi viegli uzticamu.",
      "lead": "Darba devēji Ziemeļvalstīs, Baltijā un Polijā bieži nevar novērtēt citas valsts grādu vai darba devēju. Mēs tos apstiprinām pie avota un parādām pierādījumus.",
      "points": [
        [
          "Ārvalstu grādi",
          "Apstiprina universitāte vai valsts reģistrs valstī, kur tu studēji."
        ],
        [
          "Darba devēji ārzemēs",
          "Sazināmies viņu valodā, kur iespējams, un apstiprinām datumus un amatu."
        ],
        [
          "Pārskats tava CV valodā un angliski",
          "Lai to varētu izlasīt darba devēji visos mūsu deviņos tirgos."
        ]
      ],
      "faq": [
        {
          "q": "Kuras valstis jūs varat pārbaudīt?",
          "a": "[REAL DATA NEEDED: list of countries and source types the verification team can cover at launch, with typical turnaround]"
        },
        {
          "q": "Vai tas aizņem ilgāku laiku?",
          "a": "Var aizņemt, jo daži avoti atbild lēni. Mēs pastāstām, kuras rindas vēl gaida un kāpēc."
        }
      ]
    },
    "graduates": {
      "title": "CV zīmogs absolventiem · Three Eyes",
      "label": "CV zīmogs absolventiem",
      "heading": "Tavs pirmais darbs, grāds jau apstiprināts.",
      "lead": "Kad CV ir īss, katra rinda ir svarīga. Mēs apstiprinām tavu grādu, prakses, nepilna laika darbus un valodas, lai darba devēji tiem varētu uzticēties tādiem, kādi tie ir.",
      "points": [
        [
          "Grāds un atzīmes",
          "Apstiprina tava skola vai valsts reģistrs."
        ],
        [
          "Prakses un nepilna laika darbi",
          "Apstiprina darba devējs vai tevis norādīts vadītājs."
        ],
        [
          "Valodas",
          "Pēc taviem sertifikātiem vai atzīta testa."
        ]
      ],
      "faq": [
        {
          "q": "Vai ir cena studentiem?",
          "a": "[REAL DATA NEEDED: decision on student pricing]"
        },
        {
          "q": "Vai varu pievienot savu noslēguma darbu vai projektus?",
          "a": "Jā, ja ir avots, ko varam pārbaudīt, piemēram, skolas publikāciju reģistrs."
        }
      ]
    },
    "shared": {
      "back": "Viss par CV zīmogu",
      "pointsLabel": "Ko zīmogs dara tavā labā",
      "cta": {
        "label": "Pārbaudīt manu CV",
        "path": "/login/?next=seal"
      },
      "priceLine": "1490 SEK ar PVN · derīgs 36 mēnešus"
    }
  },
  "platform": {
    "title": "Atlases platforma · Three Eyes",
    "description": "Bezmaksas atlases platforma ar iebūvētu CV pārbaudi. Publicē vakances, uztur savu karjeras lapu un pieņem darbā, balstoties uz apstiprinātiem faktiem. Maksā tikai tad, kad pieņem darbā.",
    "hero": {
      "label": "Atlases platforma",
      "heading": "Pieņem darbā, balstoties uz faktiem, ko vari pārbaudīt.",
      "lead": "Vakances, karjeras lapa, kandidāti, intervijas un piedāvājumi vienuviet, ar pārbaudi katrā solī. Bez maksas. Tu maksā tikai tad, kad pieņem darbā.",
      "cta": {
        "label": "Sākt bez maksas",
        "path": "/platform/#start"
      },
      "secondary": {
        "label": "Skatīt demonstrāciju",
        "path": "/platform/demo/"
      },
      "note": "Trīs mēneši bez maksas. Karte nav vajadzīga."
    },
    "sample": {
      "role": "Loģistikas analītiķis",
      "meta": "Gēteborga · 4 īsajā sarakstā · termiņš 30. nov.",
      "columns": [
        "Kandidāts",
        "Posms",
        "Apstiprinātās rindas"
      ],
      "rows": [
        [
          "Kandidāts A",
          "Intervija",
          "5 no 5",
          true
        ],
        [
          "Kandidāts B",
          "Intervija",
          "4 no 5",
          false
        ],
        [
          "Kandidāts C",
          "Atlase",
          "6 no 6",
          true
        ],
        [
          "Kandidāts D",
          "Atlase",
          "Pārbauda",
          false
        ]
      ],
      "caption": "Īsais saraksts atlases platformā. Parauga dati."
    },
    "problem": {
      "label": "Problēma",
      "heading": "Lielāko daļu CV nekad nepārbauda.",
      "text": "Datu pārbaude prasa laiku, tāpēc to bieži dara vēlu vai nedara vispār. Līdz tam intervijām jau ir veltītas stundas. [REAL DATA NEEDED: sourced figure on CV discrepancies in our markets, with citation]"
    },
    "overview": {
      "label": "Kas ir iekšā",
      "heading": "Viss, kas vajadzīgs darbinieku pieņemšanai, vienuviet",
      "modules": [
        [
          "Vakances un karjeras lapa",
          "Publicē vakances savā karjeras lapā, ar saiti, logrīkā savā tīmekļa vietnē un Three Eyes vakanču lapā."
        ],
        [
          "Kandidātu profili",
          "CV tiek nolasīti strukturētos profilos. Tava komanda tos pārbauda un izlabo."
        ],
        [
          "360° due diligence",
          "Pārskats par katru kandidātu no publiskiem avotiem: katrs CV apgalvojums pārbaudīts, plašāks publiskais profils un saite uz katru avotu."
        ],
        [
          "Atlases process",
          "Virzi kandidātus no pieteikuma līdz pieņemšanai darbā, ar posmiem, ko vari pielāgot."
        ],
        [
          "Intervijas",
          "Rezervācijas saites, interviju ceļveži un vērtēšanas lapas."
        ],
        [
          "Piedāvājumi",
          "Piedāvājumu veidnes, apstiprinājumi un e-paraksts."
        ],
        [
          "Talantu krātuve",
          "Paturi kandidātus, kuri tam piekrīt, un saņem atgādinājumus, pirms viņu dati jādzēš."
        ]
      ]
    },
    "verification": {
      "label": "Pārbaude atlases procesā",
      "heading": "Redzi, kas ir apstiprināts, pirms rezervē interviju.",
      "points": [
        "Katrā kandidāta profilā redzams, kuras CV rindas apstiprinātas tiešsaistē un kurām vajag rūpīgāku pārbaudi.",
        "Izveido 360° due diligence pārskatu par jebkuru kandidātu: karjera, uzņēmumi un valdes amati, publikācijas, ziņas un klātbūtne tiešsaistē, katrs atradums ar saitēm uz avotiem.",
        "Nosūti precizējošu jautājumu ar vienu klikšķi. Kandidāts atbild savā kontā.",
        "Kandidātiem ar CV zīmogu pārskats redzams tieši pieteikumā."
      ]
    },
    "ai": {
      "label": "MI, ko tu vadi",
      "heading": "Tavs MI modelis, tavi noteikumi. Vai bez tā.",
      "text": "Pieslēdz MI pakalpojumu sniedzēju, ko jau izmanto, vai izslēdz MI. Katram ieteikumam ir skaidrojums, un katru lēmumu par kandidātu pieņem cilvēks.",
      "points": [
        [
          "Izmanto savu modeli",
          "Izvēlies jebkuru pakalpojumu sniedzēju. Mēs brīdinām, ja modelis darbojas ārpus ES."
        ],
        [
          "Skaidrojumi",
          "Redzi vienkāršos vārdos, kāpēc kandidāts tika atzīmēts vai sarindots."
        ],
        [
          "Lemj cilvēki",
          "MI nekad pats neatraida kandidātu."
        ]
      ]
    },
    "pulsanalys": {
      "label": "PulsAnalys profili",
      "heading": "Ko prasa amats, blakus tam, kā strādā kandidāts.",
      "text": "Pasūti PulsAnalys atlases profilu vakancei un personības profilus īsā saraksta kandidātiem. Tā ir maksas papildiespēja, cenu nosaka PulsAnalys, un tā tiek parādīta pirms apstiprināšanas. Rezultāti tiek saglabāti PDF formātā pie vakances un kandidāta lietā blakus interviju piezīmēm.",
      "link": {
        "label": "Par PulsAnalys profiliem",
        "path": "/pulsanalys/"
      }
    },
    "compliance": {
      "label": "Drošība un atbilstība",
      "heading": "Veidots atbilstoši noteikumiem, pēc kuriem tu pieņem darbā.",
      "rows": [
        [
          "Datu glabāšana",
          "ES"
        ],
        [
          "Glabāšanas termiņi",
          "Dzēšanas datumi pa valstīm, ar atgādinājumiem un automātisku dzēšanu"
        ],
        [
          "Anonimizēta atlase",
          "Pēc noklusējuma ieslēgta līdz intervijas posmam"
        ],
        [
          "Atalgojuma pārredzamība",
          "Algas lauks obligāts, kur to prasa likums"
        ],
        [
          "ES MI akts",
          "Cilvēka uzraudzība, reģistrēšana un skaidrojumi MI funkcijām"
        ],
        [
          "Kandidāta piekrišana",
          "Valsts noteikumi piemēroti, ieskaitot Somijas apstiprināšanas soli"
        ]
      ]
    },
    "pricing": {
      "heading": "Bez maksas. Maksā tikai tad, kad pieņem darbā.",
      "text": "Nav abonēšanas maksas un lietotāju licenču. Mēs ar tevi vienojamies par maksu par katru pieņemto darbinieku, fiksētu vai procentos. Ja cilvēks aiziet trīs mēnešu laikā, tu saņem kredītu.",
      "link": {
        "label": "Skatīt cenas",
        "path": "/pricing/"
      }
    },
    "start": {
      "heading": "Sāc bezmaksas izmēģinājumu",
      "text": "Reģistrējies, publicē savu pirmo vakanci un uzaicini komandu. Izmēģinājuma laikā sazināsimies, lai vienotos par tavu maksu.",
      "button": {
        "label": "Izveidot uzņēmuma kontu",
        "path": "/login/?next=company-signup"
      }
    },
    "demo": {
      "heading": "Apskati pirms reģistrēšanās",
      "text": "Vadīta platformas tūre ar parauga uzņēmumu, no pirmās vakances līdz pieņemšanai darbā. Tā atskaņojas pati, vai vari to pārlūkot soli pa solim.",
      "button": {
        "label": "Skatīt demonstrāciju",
        "path": "/platform/demo/"
      }
    }
  },
  "platformDemo": {
    "title": "Platformas tūre · Three Eyes",
    "description": "Vadīta Three Eyes atlases platformas tūre ar parauga datiem: vakances, CV saņemšana, CV banka, kandidātu profili, pārbaude, 360° due diligence pārskati, atlases process, komandas lomas un iestatījumi.",
    "label": "Platformas tūre",
    "heading": "Redzi platformu darbībā.",
    "lead": "Seko parauga uzņēmumam cauri atlasei, no pirmās vakances līdz pieņemšanai darbā. Tūre atskaņojas pati, vai vari to pārlūkot savā tempā. Visi vārdi un skaitļi ir parauga dati.",
    "controls": {
      "play": "Atskaņot",
      "pause": "Pauze",
      "prev": "Atpakaļ",
      "next": "Tālāk",
      "restart": "Skatīt vēlreiz",
      "chapters": "Nodaļas",
      "step": "Solis",
      "of": "no"
    },
    "sample": "Parauga dati",
    "chapters": [
      {
        "title": "Tava darba vieta",
        "lines": [
          "Šī ir parauga uzņēmuma darba vieta. Pārskatā redzamas atvērtās vakances un kandidātu stāvoklis.",
          "Katrai vakancei redzams, cik cilvēku ir katrā posmā, tāpēc redzi, kur atlase ir palēninājusies."
        ]
      },
      {
        "title": "Uzraksti sludinājumu",
        "lines": [
          "Jauna vakance sākas kā melnraksts. Uzraksti amata nosaukumu, vietu, algas diapazonu un pašu sludinājumu.",
          "Publicē, kad sludinājums ir gatavs. Pieteikumi pēc tam ienāk vakances lapā."
        ]
      },
      {
        "title": "CV ienāk trīs veidos",
        "lines": [
          "Pieteikumi ir viens ceļš. Tava komanda var arī augšupielādēt CV vairumā vai pārsūtīt tos uz e-pasta adresi, kas izveidota katrai vakancei.",
          "Administrators katru ceļu ieslēdz vai izslēdz iestatījumos. Katrs CV gaida cilvēka pārbaudi, pirms tas kļūst par kandidātu."
        ]
      },
      {
        "title": "Augšupielādē CV kaudzi",
        "lines": [
          "Ievelc mapi ar CV PDF vai DOCX failos. Pārlūks nolasa katru failu un atrod vārdu, e-pasta adresi un tālruņa numuru.",
          "Cilvēks pārskata sarakstu un izlabo nepareizi nolasīto.",
          "Apstiprinot kandidāti tiek pievienoti, un katrs saņem paziņojumu, ka viņa CV ir pie mums, kā to prasa VDAR."
        ]
      },
      {
        "title": "Meklē CV bankā",
        "lines": [
          "Visos tava uzņēmuma CV var meklēt pēc pilna teksta, ne tikai pēc birkām.",
          "Apvieno vārdus ar AND, OR un NOT, liec frāzes pēdiņās un sašaurini pēc vietas, avota vai birkas.",
          "Rezultāti sakārtoti pēc atbilstības, un atbilstošie vārdi ir izcelti."
        ]
      },
      {
        "title": "Atver kandidātu",
        "lines": [
          "Profils parāda CV, sadalītu atsevišķās rindās: katra darbavieta, grāds, valoda un sertifikāts.",
          "Tava komanda pievieno birkas, vērtējumu un piezīmes un pievieno kandidātu vakancei."
        ]
      },
      {
        "title": "Cilvēku veikta pārbaude",
        "lines": [
          "Katrai CV rindai ir statuss. Three Eyes pārbaudītāji sazinās ar CV minētajiem darba devējiem, skolām un izdevējiem.",
          "Kad avots atbild, rindā redzams datums un apstiprināšanas veids.",
          "Rinda tiek atzīmēta kā Apstiprināts tikai tad, kad avots to ir apstiprinājis. Programmatūra nekad neatzīmē rindu kā apstiprinātu."
        ]
      },
      {
        "title": "360° due diligence",
        "lines": [
          "Palaid 360° pārbaudi no kandidāta lapas. Jūsu pašu MI meklē publiskos avotos katru CV apgalvojumu un cilvēka plašāko publisko profilu.",
          "Katrs apgalvojums saņem atradumu: apstiprināts, daļēji apstiprināts, pretrunā vai nekas netika atrasts. Katrs atradums ved uz lapām, no kurām tas nāk, lai tu tās varētu atvērt pats.",
          "360° profils apkopo to, kas par cilvēku ir publisks: karjera, uzņēmumi un valdes amati, publikācijas, ziņas un klātbūtne tiešsaistē, katrs ar saviem avotiem.",
          "Tava komanda katru atradumu pieņem vai noraida. Visu pārskatu var izdrukāt vai saglabāt kā PDF kandidāta lietā."
        ]
      },
      {
        "title": "Virzies pa atlases procesu",
        "lines": [
          "Katrai vakancei ir process: pieteicies, atlase, intervija, piedāvājums un pieņemts darbā.",
          "Tava komanda virza kandidātu tālāk, kad ir pieņēmusi lēmumu. Neviens netiek pārvietots vai atraidīts automātiski.",
          "Kad kāds piekrīt, atzīmē pieņemšanu darbā. Tieši tad sāk darboties maksa."
        ]
      },
      {
        "title": "Tava komanda",
        "lines": [
          "Uzaicini kolēģus kā administratorus, personāla speciālistus, atlases speciālistus vai pieņemošos vadītājus.",
          "Pieņemošie vadītāji redz tikai tās vakances, kurās piedalās, un var lasīt un komentēt, neko nemainot."
        ]
      },
      {
        "title": "Tavi noteikumi",
        "lines": [
          "Izvēlies, cik ilgi glabāt CV. Platforma parāda, kas jādzēš, un izdzēš to, kad laiks ir pagājis.",
          "MI nav obligāts. Pieslēdz savu atslēgu no Mistral, OpenAI vai Anthropic vai atstāj MI izslēgtu. Ja MI ir ieslēgts, tas nolasa CV, salīdzina tos ar vakanci un veic 360° pārbaudes. Lēmumus pieņem cilvēki."
        ]
      }
    ],
    "end": {
      "heading": "Tā bija platforma.",
      "text": "Izmēģini ar savām vakancēm. Pirmie trīs mēneši ir bez maksas un bez kartes, un pēc tam tu maksā tikai tad, kad pieņem darbā.",
      "primary": {
        "label": "Sākt bez maksas",
        "path": "/login/?next=company-signup"
      },
      "secondary": {
        "label": "Sazinies ar mums",
        "path": "/about/#contact"
      }
    },
    "noscript": "Tūres atskaņošanai vajadzīgs JavaScript. Katra nodaļa ir aprakstīta sarakstā."
  },
  "agencies": {
    "title": "Personāla nomas un atlases aģentūrām · Three Eyes",
    "label": "Aģentūrām",
    "heading": "Sūti klientiem īsos sarakstus, ko viņi var pārbaudīt.",
    "lead": "Vadi pasūtījumus, dalies ar pārbaudītiem īsajiem sarakstiem klientu portālā un izraksti rēķinus no tās pašas vietas. Bez maksas, ar maksu par katru aizpildīto vakanci.",
    "points": [
      [
        "Aģentūras režīms",
        "Pārvaldi klientus un pasūtījumus, katram savs process."
      ],
      [
        "Maksas modeļi",
        "Avanss, maksa par rezultātu vai fiksēta cena par pasūtījumu. Rēķina rindas tiek izveidotas pie katra starpposma."
      ],
      [
        "Klientu portāls",
        "Klienti redz īso sarakstu, pārbaudes rezultātus un tavas piezīmes un apstiprina intervijas."
      ],
      [
        "Pārbaudīti īsie saraksti",
        "Parādi, kuras CV rindas ir apstiprinātas, pirms klients velta laiku intervijām."
      ],
      [
        "Apjoms",
        "Lielapjoma darbības un veidnes masveida atlasei."
      ]
    ],
    "cta": {
      "label": "Sazinies ar mums",
      "path": "/about/#contact"
    },
    "pointsLabel": "Veidots aģentūru darbam",
    "end": {
      "heading": "Pastāsti, kā strādā tava aģentūra",
      "text": "Mēs izveidosim izmēģinājumu atbilstoši taviem klientiem, maksas modeļiem un tam, kā tu prezentē kandidātus.",
      "button": {
        "label": "Sazinies ar mums",
        "path": "/about/#contact"
      }
    }
  },
  "pricing": {
    "end": {
      "heading": "Vienojies par maksu izmēģinājuma laikā",
      "text": "Sāc bez maksas. Tavu trīs mēnešu laikā mēs vienosimies par maksu par pieņemto darbinieku, kas atbilst tam, cik bieži tu pieņem darbā.",
      "button": {
        "label": "Sākt bez maksas",
        "path": "/platform/#start"
      },
      "secondary": {
        "label": "Sazinies ar mums",
        "path": "/about/#contact"
      }
    },
    "title": "Cenas · Three Eyes",
    "label": "Cenas",
    "heading": "Vienkāršas cenas, parādītas pilnībā.",
    "platform": {
      "label": "Uzņēmumi",
      "heading": "Atlases platforma",
      "price": "Bez maksas",
      "sub": "Maksā tikai tad, kad pieņem darbā",
      "rows": [
        [
          "Bezmaksas izmēģinājums",
          "3 mēneši, bez kartes"
        ],
        [
          "Maksa par pieņemto darbinieku",
          "Vienojamies ar tevi, fiksēta vai procentos"
        ],
        [
          "Kad izrakstām rēķinu",
          "Reizi mēnesī, pēc darbinieka darba sākuma datuma"
        ],
        [
          "Darbinieks aiziet 3 mēnešu laikā",
          "Kredīts nākamajā rēķinā"
        ],
        [
          "Pieņemšana atcelta pirms darba sākuma",
          "Bez maksas"
        ]
      ],
      "cta": {
        "label": "Sākt bez maksas",
        "path": "/platform/#start"
      },
      "secondary": {
        "label": "Sazinies ar mums",
        "path": "/about/#contact"
      }
    },
    "seal": {
      "label": "Darba meklētāji",
      "heading": "CV zīmogs",
      "price": "1490 SEK",
      "sub": "Viens maksājums, ar PVN",
      "rows": [
        [
          "Derīgs",
          "36 mēneši"
        ],
        [
          "Pārskats par atjauninātu CV",
          "690 SEK"
        ],
        [
          "Pārskata valodas",
          "Tava CV valoda un angļu valoda"
        ],
        [
          "Izpildes laiks",
          "10 darba dienas pēc tavām atbildēm"
        ]
      ],
      "cta": {
        "label": "Pārbaudīt manu CV",
        "path": "/cv-seal/"
      }
    },
    "pulsanalys": {
      "label": "PulsAnalys profili",
      "text": "Cenu par katru profilu nosaka PulsAnalys. Tu redzi cenu pirms pasūtīšanas, mūsu atlasē vai platformā.",
      "link": {
        "label": "Par PulsAnalys profiliem",
        "path": "/pulsanalys/"
      }
    },
    "recruitment": {
      "label": "Personāla atlase un galvu medības",
      "text": "Avanss, maksa par rezultātu vai fiksēta cena, vienojoties par katru pasūtījumu.",
      "link": {
        "label": "Par mūsu atlases pakalpojumu",
        "path": "/recruitment/"
      }
    },
    "hireDefinition": {
      "heading": "Kas tiek uzskatīts par pieņemšanu darbā",
      "text": "Kandidāts, kuru platformā atzīmē kā pieņemtu darbā, ar darba sākuma datumu. Pieņemšana darbā bezmaksas izmēģinājuma laikā ir bez maksas."
    },
    "faq": [
      {
        "q": "Vai cenas visās valstīs ir vienādas?",
        "a": "Cenas dažādās valstīs var atšķirties. Tu vienmēr redzi cenu savā valūtā pirms maksāšanas."
      },
      {
        "q": "Kas notiek, kad izmēģinājums beidzas?",
        "a": "Ja neesam vienojušies par maksu, tavs konts kļūst tikai lasāms. Nekas netiek dzēsts, un mēs varam izmēģinājumu pagarināt, ja tev vajag vairāk laika."
      }
    ]
  },
  "recruitment": {
    "title": "Personāla atlase un galvu medības · Three Eyes",
    "description": "Personāla atlase un galvu medības Ziemeļvalstīs, Baltijā un Polijā. Mūsu atlases speciālisti meklē, atlasa un intervē tavā vietā, un katrs CV tavā īsajā sarakstā ir pārbaudīts.",
    "label": "Personāla atlase un galvu medības",
    "heading": "Mēs atrodam cilvēkus. Mēs pārbaudām, ko viņi tev stāsta.",
    "lead": "Mūsu atlases speciālisti meklē, atlasa un intervē tavā vietā. Katrs kandidāts tavā īsajā sarakstā nāk ar jau pārbaudītu CV.",
    "process": {
      "label": "Kā mēs strādājam",
      "steps": [
        {
          "title": "Uzdevums",
          "text": "Mēs ar tevi vienojamies par amatu, profilu un laika grafiku."
        },
        {
          "title": "Amata profils",
          "text": "Ja vēlies, tava komanda apraksta amatu PulsAnalys atlases profilā. Tas kļūst par attēlu, pēc kura mēs meklējam."
        },
        {
          "title": "Meklēšana",
          "text": "Mēs meklējam savā tīklā, Three Eyes talantu krātuvē un tirgū."
        },
        {
          "title": "Pārbaudīts īsais saraksts",
          "text": "Tu saņem īso sarakstu, kurā katra kandidāta CV ir pārbaudīts, ar PulsAnalys profilu, ja to lūdzi."
        },
        {
          "title": "Intervijas",
          "text": "Mēs vadām pirmās intervijas un kopā ar tevi plānojam pārējās."
        },
        {
          "title": "Pieņemšana darbā",
          "text": "Mēs atbalstām piedāvājuma posmā un uzturam saziņu pirmajos mēnešos."
        }
      ]
    },
    "sectors": {
      "label": "Nozares",
      "text": "[REAL DATA NEEDED: sectors and role types the recruitment team covers]"
    },
    "fees": {
      "label": "Maksas",
      "rows": [
        [
          "Avanss",
          "Daļa maksas sākumā, pārējais pēc starpposmiem"
        ],
        [
          "Maksa par rezultātu",
          "Maksa tikai tad, kad pieņem darbā"
        ],
        [
          "Fiksēta cena",
          "Viena cena par pasūtījumu"
        ]
      ]
    },
    "contact": {
      "heading": "Pastāsti par amatu",
      "text": "Pastāsti par amatu, vietu un to, kad cilvēkam jāsāk strādāt.",
      "button": {
        "label": "Sazinies ar mums",
        "path": "/about/#contact"
      }
    }
  },
  "pulsanalys": {
    "title": "PulsAnalys atlases profili · Three Eyes",
    "description": "Three Eyes piedāvā PulsAnalys atlases profilus: tava komanda apraksta amatu, kandidāti atbild uz DISC balstītu anketu, un abus salīdzina. Mūsu atlasē un mūsu atlases platformā.",
    "label": "PulsAnalys profili",
    "heading": "Ko prasa amats un kā strādā kandidāts.",
    "lead": "Three Eyes piedāvā atlases profilu no PulsAnalys, Stokholmas uzņēmuma, kas veido DISC balstītus uzvedības profilus. Mēs to izmantojam savā atlasē, un uzņēmumi mūsu atlases platformā var to pasūtīt jebkurai vakancei.",
    "process": {
      "label": "Kā tas darbojas",
      "steps": [
        {
          "title": "Komanda apraksta amatu",
          "text": "Katrs, kurš strādās kopā ar jauno darbinieku, atbild, kā redz šo amatu."
        },
        {
          "title": "Viens prasību profils",
          "text": "PulsAnalys apvieno atbildes vienā attēlā par stiprajām pusēm un motivāciju, kas amatam vajadzīga. Komanda to salīdzina ar saviem mērķiem pirms meklēšanas sākuma."
        },
        {
          "title": "Kandidāta personības profils",
          "text": "Īsā saraksta kandidāti atbild uz anketu. Viņu profils parāda stiprās puses un to, kā viņi parasti rīkojas un pielāgojas darbā."
        },
        {
          "title": "Salīdzināti blakus",
          "text": "Prasību profils un katra kandidāta profils tiek salīdzināti, parādot stiprās puses un attīstības jomas. Tava komanda to izmanto, lai sagatavotos intervijām."
        }
      ]
    },
    "where": {
      "label": "Kur to iegūt",
      "rows": [
        [
          "Mūsu atlasē",
          "Daļa no pasūtījuma, ja to lūdz"
        ],
        [
          "Atlases platformā",
          "Maksas papildiespēja jebkurai vakancei vai kandidātam"
        ],
        [
          "Cena",
          "Nosaka PulsAnalys, parāda pirms pasūtīšanas"
        ],
        [
          "Rezultāti",
          "PDF pie vakances vai kandidāta lietā"
        ],
        [
          "Anketas valodas",
          "[REAL DATA NEEDED: languages from PulsAnalys]"
        ],
        [
          "Kandidāta laiks",
          "[REAL DATA NEEDED: from PulsAnalys]"
        ]
      ]
    },
    "use": {
      "label": "Kā mēs to izmantojam",
      "text": "Profils apraksta uzvedību un vēlmes. Mēs to izmantojam, lai sagatavotu labākus jautājumus un sarunas, kopā ar intervijām, atsauksmēm un pārbaudīto CV. Tas nekad nav vienīgais iemesls kandidāta izvēlei vai atraidīšanai."
    },
    "about": {
      "label": "Par PulsAnalys",
      "text": "PulsAnalys AB atrodas Stokholmā. Bez atlases profila tas veido personības, komandas un 360 profilus un rīko kursus par darbu ar DISC.",
      "link": {
        "label": "pulsanalys.se",
        "path": "https://pulsanalys.se/"
      }
    },
    "contact": {
      "heading": "Pievieno amata profilu nākamajai pieņemšanai darbā",
      "text": "Pastāsti par amatu un to, kas strādās kopā ar jauno darbinieku. Mēs sagatavosim profilu kopā ar PulsAnalys.",
      "button": {
        "label": "Sazinies ar mums",
        "path": "/about/#contact"
      },
      "secondary": {
        "label": "Atlases platforma",
        "path": "/platform/"
      }
    }
  },
  "verify": {
    "title": "Pārbaudīt pārskata kodu · Three Eyes",
    "label": "Darba devējiem",
    "heading": "Pārbaudi kandidāta pārskatu.",
    "lead": "Ievadi kodu no kandidāta CV vai noskenē QR kodu pārskatā. Tu pieslēdzies vai reģistrējies un pēc tam redzi pārskatu.",
    "see": {
      "heading": "Ko tu redzēsi",
      "rows": [
        [
          "Katra CV rinda",
          "Apstiprināts vai Nav apstiprināts"
        ],
        [
          "Kā tā tika pārbaudīta",
          "Metode, datums un pārbaudītājs"
        ],
        [
          "Pierādījumi",
          "Parādīti ar aizklātiem personas datiem"
        ],
        [
          "Kontakti",
          "Pēc lomas, ar vārdiem tikai tur, kur kontaktpersona piekrita"
        ]
      ]
    },
    "rules": {
      "heading": "Skatīšanas noteikumi",
      "points": [
        "Vispirms jāreģistrējas vai jāpieslēdzas.",
        "Pārskatus var skatīt, bet nevar lejupielādēt. Katrā lapā ir ūdenszīme.",
        "Kandidāts redz, ka tavs uzņēmums atvēra pārskatu.",
        "Kodi pārstāj darboties, kad kandidāts izveido jaunu vai pārskata derīgums beidzas."
      ]
    }
  },
  "trust": {
    "end": {
      "heading": "Pajautā mums, kā notiek pārbaude",
      "text": "Mēs izskaidrosim jebkuru šajā lapā minēto metodi un to, kādi dati par tevi mums ir.",
      "button": {
        "label": "Sazinies ar mums",
        "path": "/about/#contact"
      }
    },
    "title": "Kā mēs pārbaudām · Three Eyes",
    "label": "Uzticēšanās",
    "heading": "Kā mēs pārbaudām un ko tas nozīmē.",
    "lead": "Mēs esam pārbaudes uzņēmums, tāpēc šai lapai jābūt precīzai. Ja kaut kas šeit nav skaidrs, raksti mums.",
    "sections": [
      {
        "id": "verification",
        "title": "Kā notiek pārbaude",
        "body": [
          "Programmatūra nolasa CV un uzskaita katru apgalvojumu atsevišķā rindā. Pēc tam tā meklē apstiprinājumu publiskos avotos, piemēram, uzņēmumu reģistros un diplomu reģistros.",
          "Mēs lūdzam kandidātam dokumentus un kontaktus, ko neatradām. Pēc tam apmācīts pārbaudītājs tieši sazinās ar skolām, darba devējiem un izdevējiem.",
          "Ja rinda apstiprināta tikai ar tālruņa zvanu, otrs pārbaudītājs pārskata lietu, pirms rindu var atzīmēt kā apstiprinātu. Zvani tiek reģistrēti, bet netiek ierakstīti."
        ]
      },
      {
        "id": "meaning",
        "title": "Ko nozīmē Apstiprināts",
        "body": [
          "Apstiprināts nozīmē, ka mēs pārbaudījām rindu, apstiprinājām to pie avota un glabājam pierādījumus. Nav apstiprināts nozīmē, ka mēs to nevarējām apstiprināt. Tas nenozīmē, ka rinda ir nepatiesa.",
          "CV zīmoga pārskats parāda, ko mēs atradām. Tā nav garantija par kandidātu, un Three Eyes neuzņemas finansiālu atbildību par pieņemšanas lēmumiem. [LAWYER: final wording for consumers and employers in each market]"
        ]
      },
      {
        "id": "evidence",
        "title": "Mūsu pierādījumu standarts",
        "body": [
          "[REAL DATA NEEDED: evidence standard per item type, approved by the head of verification]"
        ]
      },
      {
        "id": "ai",
        "title": "Kā mēs izmantojam MI",
        "body": [
          "Mēs izmantojam MI, lai nolasītu CV un ieteiktu, kuras rindas jāpārbauda. Cilvēks pārskata katru ieteikumu. MI nekad neatzīmē rindu kā apstiprinātu un nekad neatraida kandidātu.",
          "Atlases platformā uzņēmumi izvēlas savu MI pakalpojumu sniedzēju vai izslēdz MI. Mēs parādām, kurš modelis tika izmantots un kāpēc tas sniedza katru ieteikumu."
        ]
      },
      {
        "id": "privacy",
        "title": "Privātums un tavi dati",
        "body": [
          "Mūsu datubāzes un failu krātuve atrodas ES. Mēs glabājam personas datus tikai tik ilgi, cik atļauj katras valsts likums, un pēc tam tos automātiski dzēšam.",
          "Tu vari jebkurā laikā savā kontā skatīt, lejupielādēt un dzēst savus datus. [REAL DATA NEEDED: data protection contact]"
        ]
      },
      {
        "id": "security",
        "title": "Drošība",
        "body": [
          "[REAL DATA NEEDED: security measures, certifications and audit status once in place]"
        ]
      },
      {
        "id": "accessibility",
        "title": "Piekļūstamība",
        "body": [
          "Mēs veidojam atbilstoši WCAG 2.2 AA līmenim. Ja kaut kas šajā vietnē tev nedarbojas, pastāsti mums, un mēs to izlabosim vai piedāvāsim citu veidu.",
          "[REAL DATA NEEDED: accessibility statement with audit date and known issues]"
        ]
      },
      {
        "id": "subprocessors",
        "title": "Apakšapstrādātāji",
        "body": [
          "[REAL DATA NEEDED: list of sub-processors, purpose and data location]"
        ]
      }
    ]
  },
  "about": {
    "title": "Par mums · Three Eyes",
    "label": "Par Three Eyes",
    "heading": "Trīs skatpunkti. Viena patiesība.",
    "lead": "Kandidāts zina savu stāstu. Darba devējam tam jāspēj uzticēties. Three Eyes stāv starp viņiem kā neatkarīgs trešais skatpunkts: CV pārbaude, atlases platforma personāla komandām un atlases pakalpojumi.",
    "story": {
      "heading": "Kāpēc mēs sākām",
      "text": "[REAL DATA NEEDED: founders' story in their own words]"
    },
    "founders": {
      "heading": "Dibinātāji",
      "text": "[REAL DATA NEEDED: founder names, roles, photos and short bios]"
    },
    "partners": {
      "heading": "Partneri",
      "text": "Mēs sadarbojamies ar PulsAnalys AB Stokholmā. Tā atlases profils ir mūsu ceturtais pakalpojums, mūsu pašu atlasē un atlases platformā. [REAL DATA NEEDED: partner description approved by PulsAnalys]"
    },
    "values": {
      "heading": "Kā mēs strādājam",
      "items": [
        [
          "Mēs pierakstām tikai to, ko varam apstiprināt.",
          "Ja kaut ko nevarējām apstiprināt, mēs to pasakām."
        ],
        [
          "Pret kandidātiem izturas ar cieņu.",
          "Viņi redz atradumus pirmie un var tos izlabot."
        ],
        [
          "Lēmumus pieņem cilvēki.",
          "Programmatūra palīdz. Tā nelemj."
        ]
      ]
    },
    "contact": {
      "heading": "Kontakti",
      "rows": [
        [
          "Vispārīgi",
          "[REAL DATA NEEDED: email]"
        ],
        [
          "Pārdošana un demonstrācijas",
          "[REAL DATA NEEDED: email]"
        ],
        [
          "Datu aizsardzība",
          "[REAL DATA NEEDED: email]"
        ],
        [
          "Prese",
          "[REAL DATA NEEDED: email]"
        ],
        [
          "Birojs",
          "[REAL DATA NEEDED: address, Stockholm]"
        ]
      ]
    },
    "careers": {
      "heading": "Strādā pie mums",
      "text": "Mēs meklējam pārbaudītājus, kuriem valoda ir dzimtā, visos mūsu deviņos tirgos. [REAL DATA NEEDED: open roles]"
    }
  },
  "resources": {
    "title": "Resursi · Three Eyes",
    "label": "Resursi",
    "heading": "Ceļveži darbinieku atlasei Ziemeļvalstīs, Baltijā un Polijā",
    "lead": "Noteikumi darbinieku pieņemšanai un kandidātu pārbaudei atšķiras pa valstīm. Mēs rakstām praktiskus ceļvežus katram tirgum, ar avotiem.",
    "planned": [
      "Kandidātu pārbaude Zviedrijā: kas ir atļauts",
      "Somijas noteikumi par kandidātu datu vākšanu",
      "Atalgojuma pārredzamība: kas mainās katrā valstī",
      "Cik ilgi drīkst glabāt kandidātu datus, pa valstīm"
    ],
    "plannedLabel": "Gaidāmie ceļveži",
    "note": "Katram skaitlim mūsu ceļvežos ir norādīts avots un datums."
  },
  "jobs": {
    "title": "Vakances · Three Eyes",
    "label": "Vakances",
    "heading": "Vakances uzņēmumos, kas pieņem darbā ar Three Eyes",
    "lead": "Piesakies ar vienu kontu. Tavs CV un CV zīmogs nāk līdzi katram pieteikumam.",
    "search": "Meklēt vakances",
    "searchPlaceholder": "Amats, prasme vai uzņēmums",
    "filters": [
      "Valsts",
      "Pilsēta",
      "Nozare",
      "Attālināti",
      "Valoda"
    ],
    "empty": "Vakanču vēl nav. Vakanču lapa atvērsies, kad pirmie uzņēmumi publicēs vakances Three Eyes.",
    "alerts": {
      "heading": "Saņem jaunas vakances e-pastā",
      "text": "Pastāsti, ko meklē, un mēs tev nosūtīsim e-pastu, kad tiks publicēta atbilstoša vakance.",
      "label": "E-pasts",
      "button": "Izveidot vakanču paziņojumu",
      "note": "Vakanču lapa un paziņojumi sāks darboties kopā ar platformu."
    }
  },
  "login": {
    "title": "Pieslēgties · Three Eyes",
    "heading": "Pieslēgties Three Eyes",
    "lead": "Viens konts pieteikumiem, tavam CV zīmogam un tava uzņēmuma darba vietai.",
    "email": "E-pasts",
    "button": "Nosūtīt man pieslēgšanās saiti",
    "or": "Vai",
    "passkey": "Izmantot piekļuves atslēgu",
    "eid": "Izmantot eID",
    "note": "Pieslēgšanās sāks darboties kopā ar platformu. Šajā lapā redzami plānotie pieslēgšanās veidi.",
    "roles": [
      [
        "Darba meklētāji un kandidāti",
        "Pieteikumi, jautājumi, dokumenti un tavs CV zīmogs"
      ],
      [
        "Uzņēmumi",
        "Vakances, kandidāti un tava komanda"
      ],
      [
        "Darba devēji, kas pārbauda pārskatu",
        "Pārskati, ar kuriem kandidāti ir dalījušies ar tevi"
      ]
    ]
  },
  "legal": {
    "privacy": {
      "title": "Privātuma paziņojums",
      "body": "[LAWYER: privacy notice for jobseekers, applicants, company users and employer verifiers]"
    },
    "terms": {
      "title": "Noteikumi",
      "body": "[LAWYER: terms for jobseekers, customer companies and employer verifiers, including withdrawal and refund terms]"
    },
    "cookies": {
      "title": "Sīkdatnes",
      "body": "Mēs izmantojam tikai tās sīkdatnes, kas vajadzīgas vietnes darbībai. [LAWYER: cookie policy and list]"
    }
  },
  "notFound": {
    "title": "Lapa nav atrasta · Three Eyes",
    "heading": "Mēs nevarējām atrast šo lapu.",
    "text": "Tā varētu būt pārvietota, vai saite ir nepareiza.",
    "home": "Uz sākumlapu"
  },
  "meta": {
    "siteName": "Three Eyes",
    "defaultDescription": "Three Eyes pārbauda CV, nodrošina personāla komandām atlases platformu ar iebūvētu pārbaudi, veic atlasi uzņēmumiem un piedāvā PulsAnalys atlases profilus. Darba devējiem un darba meklētājiem Ziemeļvalstīs, Baltijā un Polijā."
  },
  "common": {
    "skipToContent": "Pāriet uz saturu",
    "language": "Valoda",
    "chooseLanguage": "Izvēlēties valodu",
    "menu": "Izvēlne",
    "close": "Aizvērt",
    "logIn": "Pieslēgties",
    "verified": "Apstiprināts",
    "notVerified": "Nav apstiprināts",
    "draftLanguageNotice": "Šī lapa vēl nav uzrakstīta tavā valodā. Tu lasi angļu versiju.",
    "sample": "Paraugs",
    "checking": "Pārbauda",
    "codeForm": {
      "label": "Pārskata kods",
      "placeholder": "7KQ4 M2XD",
      "submit": "Atvērt pārskatu"
    },
    "inclVat": "ar PVN"
  },
  "nav": {
    "jobseekers": "CV zīmogs",
    "jobs": "Vakances",
    "platform": "Atlases platforma",
    "recruitment": "Atlase",
    "pricing": "Cenas",
    "trust": "Kā mēs pārbaudām",
    "checkCode": "Pārbaudīt pārskata kodu",
    "menus": [
      {
        "label": "Darba meklētāji",
        "intro": {
          "title": "CV zīmogs",
          "text": "Katra tava CV rinda pārbaudīta. Viens kods visiem darba devējiem.",
          "path": "/cv-seal/"
        },
        "links": [
          [
            "Profesionāļiem",
            "/cv-seal/professionals/",
            "Ļauj savai pieredzei runāt pirms intervijas"
          ],
          [
            "Starptautiskiem talantiem",
            "/cv-seal/international/",
            "Padari ārzemēs iegūto pieredzi viegli uzticamu"
          ],
          [
            "Absolventiem",
            "/cv-seal/graduates/",
            "Tavs grāds un prakses, apstiprināti"
          ],
          [
            "Vakances",
            "/jobs/",
            "Piesakies ar vienu kontu"
          ]
        ]
      },
      {
        "label": "Uzņēmumi",
        "intro": {
          "title": "Atlases platforma",
          "text": "Bez maksas. Maksā tikai tad, kad pieņem darbā.",
          "path": "/platform/"
        },
        "links": [
          [
            "Aģentūrām",
            "/platform/agencies/",
            "Pārbaudīti īsie saraksti un klientu portāls"
          ],
          [
            "Personāla atlase un galvu medības",
            "/recruitment/",
            "Mēs atrodam cilvēkus un pārbaudām viņu CV"
          ],
          [
            "PulsAnalys profili",
            "/pulsanalys/",
            "Ko prasa amats un kā strādā kandidāts"
          ],
          [
            "Cenas",
            "/pricing/",
            "Vienkāršas cenas, parādītas pilnībā"
          ],
          [
            "Pārbaudīt pārskata kodu",
            "/verify/",
            "Skati pārskatu, ar kuru kandidāts ir dalījies ar tevi"
          ]
        ]
      },
      {
        "label": "Uzticēšanās",
        "intro": {
          "title": "Kā mēs pārbaudām",
          "text": "Ko nozīmē Apstiprināts un ko ne.",
          "path": "/trust/"
        },
        "links": [
          [
            "Pierādījumu standarts",
            "/trust/#evidence",
            "Ko mēs pieņemam kā pierādījumu"
          ],
          [
            "Kā mēs izmantojam MI",
            "/trust/#ai",
            "Programmatūra iesaka, cilvēki lemj"
          ],
          [
            "Privātums un tavi dati",
            "/trust/#privacy",
            "Glabāti ES, dzēsti laikā"
          ],
          [
            "Piekļūstamība",
            "/trust/#accessibility",
            "Veidots atbilstoši WCAG 2.2 AA"
          ]
        ]
      }
    ],
    "about": "Par mums"
  },
  "footer": {
    "tagline": "Apstiprināti talanti. Uzticama atlase.",
    "groups": [
      {
        "title": "Darba meklētāji",
        "links": [
          [
            "CV zīmogs",
            "/cv-seal/"
          ],
          [
            "Profesionāļiem",
            "/cv-seal/professionals/"
          ],
          [
            "Starptautiskiem talantiem",
            "/cv-seal/international/"
          ],
          [
            "Absolventiem",
            "/cv-seal/graduates/"
          ],
          [
            "Vakances",
            "/jobs/"
          ]
        ]
      },
      {
        "title": "Uzņēmumi",
        "links": [
          [
            "Atlases platforma",
            "/platform/"
          ],
          [
            "Aģentūrām",
            "/platform/agencies/"
          ],
          [
            "Personāla atlase un galvu medības",
            "/recruitment/"
          ],
          [
            "PulsAnalys profili",
            "/pulsanalys/"
          ],
          [
            "Cenas",
            "/pricing/"
          ],
          [
            "Pārbaudīt pārskata kodu",
            "/verify/"
          ]
        ]
      },
      {
        "title": "Three Eyes",
        "links": [
          [
            "Par mums",
            "/about/"
          ],
          [
            "Kā mēs pārbaudām",
            "/trust/"
          ],
          [
            "Resursi",
            "/resources/"
          ],
          [
            "Kontakti",
            "/about/#contact"
          ]
        ]
      },
      {
        "title": "Juridiskā informācija",
        "links": [
          [
            "Privātuma paziņojums",
            "/legal/privacy/"
          ],
          [
            "Noteikumi",
            "/legal/terms/"
          ],
          [
            "Sīkdatnes",
            "/legal/cookies/"
          ],
          [
            "Piekļūstamība",
            "/trust/#accessibility"
          ]
        ]
      }
    ],
    "company": "[REAL DATA NEEDED: registered company name, org. no., address]",
    "dataNote": "Tavi dati tiek glabāti ES."
  },
  "home": {
    "title": "Three Eyes · CV pārbaude, atlases platforma un personāla atlase",
    "hero": {
      "heading": "Darbinieku atlase uz apstiprinātiem faktiem.",
      "label": "Three Eyes · Ziemeļvalstis, Baltija un Polija",
      "lead": "Three Eyes ir neatkarīgs cilvēku uzņēmums, kas strādā darba devēju un darba meklētāju labā. Mēs pārbaudām CV, nodrošinām atlases programmatūru personāla daļām, veicam atlasi uzņēmumu vārdā un piedāvājam PulsAnalys atlases profilus. Programmatūra palīdz lasīt. Katru lēmumu pieņem cilvēki.",
      "servicesLabel": "Mūsu pakalpojumi",
      "primary": "Pārbaudīt manu CV",
      "secondary": "Atlases platforma",
      "links": [
        [
          "CV zīmogs darba meklētājiem",
          "/cv-seal/"
        ],
        [
          "Atlases platforma uzņēmumiem",
          "/platform/"
        ]
      ]
    },
    "report": {
      "caption": "Izvilkums no CV zīmoga pārskata ar pārbaudītāja piezīmēm. Parauga dati.",
      "title": "CV zīmoga pārskats",
      "candidate": "Parauga kandidāts",
      "code": "Report code 7KQ4 M2XD · valid until Oct 2029",
      "lines": [
        {
          "item": "MSc rūpnieciskajā inženierijā",
          "sub": "2015–2017",
          "verified": true,
          "note": "Apstiprināts universitātes studiju daļā",
          "date": "12.10.2026."
        },
        {
          "item": "Loģistikas analītiķis",
          "sub": "Example Logistics AB · 2019–2023",
          "verified": true,
          "note": "Apstiprināja bijušā darba devēja personāla daļa. Otrā pārbaudītāja pārskats.",
          "date": "13.10.2026."
        },
        {
          "item": "Zviedru valoda, profesionālā līmenī",
          "sub": "Valodas sertifikāts",
          "verified": true,
          "note": "Sertifikāts pārbaudīts pie izdevēja",
          "date": "13.10.2026."
        },
        {
          "item": "Projekta vadītājs, noliktavas sistēma",
          "sub": "2021–2022",
          "verified": false,
          "note": "Darba devējs neatbildēja noteiktajā termiņā",
          "date": "14.10.2026."
        }
      ],
      "summary": "3 no 4 rindām apstiprinātas",
      "signed": "Pārbaudītāja apstiprināts"
    },
    "people": {
      "label": "Kas veic darbu",
      "heading": "Aiz katras pārbaudes ir vārds.",
      "lead": "Three Eyes ir cilvēku uzņēmums. Mūsu pārbaudītāji zvana reģistriem, skolām un bijušajiem vadītājiem. Mūsu atlases speciālisti atlasa un intervē cilvēkus, kurus izvirza. Kad pārskats tiek izsniegts, to ir parakstījis konkrēts pārbaudītājs.",
      "text": [
        "Mēs izmantojam MI tur, kur tas ietaupa stundas, nezaudējot spriestspēju. Tas sadala CV atsevišķās rindās un norāda uz apgalvojumiem, kam vajag rūpīgāku pārbaudi. Tas nekad neatzīmē rindu kā apstiprinātu un nekad neatraida kandidātu. Šie lēmumi paliek cilvēka ziņā.",
        "Pieņemšana darbā nosaka, kur kāds pavadīs savas darba dienas. Tas ir pelnījis cilvēkus, kas uzmanīgi klausās un paceļ klausuli, kad ar dokumentu nepietiek. Šo darbu mēs esam izvēlējušies, un mēs to darām paši."
      ],
      "rows": [
        [
          "Kas apstiprina rindu",
          "Three Eyes pārbaudītājs kopā ar avotu"
        ],
        [
          "Rinda, kas apstiprināta tikai pa tālruni",
          "Pārskata otrs pārbaudītājs"
        ],
        [
          "Kas sastāda īso sarakstu",
          "Atlases speciālists, kas izvērtējis katru kandidātu"
        ],
        [
          "Ko dara MI",
          "Nolasa un sakārto. Lemj cilvēks"
        ]
      ]
    },
    "statement": {
      "label": "Kas tos vieno",
      "text": "Viens standarts aiz katra pakalpojuma. Mēs pārbaudām CV rakstīto pie cilvēkiem, kas to var apstiprināt, un glabājam pierādījumus.",
      "marks": [
        "standarts",
        "pierādījumus."
      ]
    },
    "pillars": {
      "label": "Mūsu pakalpojumi",
      "detailHeading": "Kā darbojas katrs pakalpojums",
      "caption": "Parauga dati.",
      "items": [
        {
          "who": "Darba meklētājiem",
          "name": "CV pārbaude",
          "short": "Mēs apstiprinām katru CV rindu pie tās avota.",
          "text": "Katra CV rinda apstiprināta pie avota. Viens pārskata kods, ar ko dalīties ar jebkuru darba devēju.",
          "link": "Par CV zīmogu",
          "path": "/cv-seal/",
          "doc": {
            "title": "CV zīmoga pārskats",
            "rows": [
              [
                "MSc rūpnieciskajā inženierijā",
                "Apstiprināts",
                true
              ],
              [
                "Loģistikas analītiķis",
                "Apstiprināts",
                true
              ],
              [
                "Projekta vadītājs",
                "Nav apstiprināts",
                false
              ]
            ]
          }
        },
        {
          "who": "Personāla komandām",
          "name": "Atlases platforma",
          "short": "Programmatūra personāla daļām, kas pašas veic atlasi.",
          "text": "Vakances, kandidāti, intervijas un piedāvājumi vienā sistēmā, ar iebūvētām pārbaudēm. Bez maksas, līdz pieņem darbā.",
          "link": "Par atlases platformu",
          "path": "/platform/",
          "doc": {
            "title": "Loģistikas analītiķis · īsais saraksts",
            "rows": [
              [
                "Kandidāts A",
                "5 no 5 apstiprinātas",
                true
              ],
              [
                "Kandidāts B",
                "4 no 5 apstiprinātas",
                false
              ],
              [
                "Kandidāts C",
                "Pārbauda",
                false
              ]
            ]
          }
        },
        {
          "who": "Pieņemošajiem vadītājiem",
          "name": "Personāla atlase",
          "short": "Mēs atrodam, izvērtējam un prezentējam kandidātus tavā vietā.",
          "text": "Mūsu atlases speciālisti meklē, atlasa un intervē tavā vietā. Katrs CV tavā īsajā sarakstā nonāk pārbaudīts.",
          "link": "Par mūsu atlases pakalpojumu",
          "path": "/recruitment/",
          "doc": {
            "title": "Meklēšana · Loģistikas vadītājs",
            "rows": [
              [
                "Uzdevums un profils",
                "Saskaņots",
                false
              ],
              [
                "Meklēšana un intervijas",
                "Pabeigts",
                false
              ],
              [
                "Īsais saraksts, CV pārbaudīti",
                "Nosūtīts",
                true
              ]
            ]
          }
        },
        {
          "who": "Atlases komandām",
          "name": "PulsAnalys profili",
          "short": "Salīdzini, ko prasa amats, ar to, kā strādā kandidāts.",
          "text": "Atlases profili no mūsu partnera PulsAnalys, balstīti uz DISC. Tava komanda apraksta amatu, kandidāti atbild uz anketu, un abus salīdzina.",
          "link": "Par PulsAnalys profiliem",
          "path": "/pulsanalys/",
          "doc": {
            "title": "Objekta vadītājs · amata profils",
            "rows": [
              [
                "Komandas atbildes",
                "6 no 6",
                true
              ],
              [
                "Prasību profils",
                "Gatavs",
                true
              ],
              [
                "Kandidāts A, personības profils",
                "Salīdzināts",
                false
              ]
            ]
          }
        }
      ]
    },
    "apart": {
      "label": "Kas mūs atšķir",
      "heading": "Ko saka CV un kā strādā cilvēks.",
      "lead": "Lielākajā daļā atlases salīdzina CV. Mēs lēmējiem priekšā noliekam vēl divas lietas: katru apgalvojumu, pārbaudītu pie avota, un PulsAnalys profilu, kas salīdzina kandidātu ar to, ko komanda saka par amata prasībām.",
      "text": "PulsAnalys AB Stokholmā veido DISC balstītus profilus cilvēkiem, komandām un atlasei. Tā atlases profils ir daļa no mūsu pašu atlases, un uzņēmumi mūsu atlases platformā var to pasūtīt jebkurai vakancei.",
      "rows": [
        [
          "Ko saka CV",
          "Pārbaudītājs pārbaudījis pie avota"
        ],
        [
          "Ko prasa amats",
          "PulsAnalys atlases profils, balstīts uz komandas atbildēm"
        ],
        [
          "Kā strādā kandidāts",
          "PulsAnalys personības profils"
        ],
        [
          "Kas lemj",
          "Tava atlases komanda, ar visiem trim priekšā"
        ]
      ],
      "link": "Par PulsAnalys profiliem"
    },
    "sees": {
      "heading": "Tas pats pārskats, lai kur tu satiktu kandidātu",
      "text": "Pārskatā uzskaitīta katra CV rinda, tās statuss un pārbaudītāja piezīme. Darba meklētāji ar to dalās, izmantojot kodu, personāla komandas to redz platformā, un tas pievienots katram īsajam sarakstam, ko sūta mūsu atlases speciālisti.",
      "link": "Kā mēs pārbaudām"
    },
    "recruitmentFacts": {
      "heading": "Personāla atlase",
      "text": "Uzņēmumiem, kas vēlas, lai mēs atrastu cilvēkus un vadītu procesu.",
      "rows": [
        [
          "Maksas modeļi",
          "Avanss, maksa par rezultātu vai fiksēta cena"
        ],
        [
          "Īsais saraksts",
          "Katrs CV pārbaudīts, pirms tu to redzi"
        ],
        [
          "Tirgi",
          "Ziemeļvalstis, Baltija un Polija"
        ]
      ],
      "link": "Par mūsu atlases pakalpojumu"
    },
    "services": [
      {
        "who": "Darba meklētājiem",
        "name": "CV zīmogs",
        "text": "Pārbaudi savu CV vienreiz un dalies ar vienu pārskata kodu ar jebkuru darba devēju.",
        "path": "/cv-seal/"
      },
      {
        "who": "Darba devējiem",
        "name": "Atlases platforma",
        "text": "Publicē vakances, izvērtē kandidātus un redzi, kuri apgalvojumi ir apstiprināti. Bez maksas, līdz pieņem darbā.",
        "path": "/platform/"
      },
      {
        "who": "Pieņemošajiem vadītājiem",
        "name": "Personāla atlase",
        "text": "Mēs vadām meklēšanu kopā ar tevi, un katrs īsā saraksta CV nonāk pārbaudīts.",
        "path": "/recruitment/"
      },
      {
        "who": "Atlases komandām",
        "name": "PulsAnalys profili",
        "text": "Salīdzini, ko prasa amats, ar to, kā strādā katrs kandidāts, mūsu atlasē vai platformā.",
        "path": "/pulsanalys/"
      }
    ],
    "routes": [
      {
        "title": "Darba meklētāji",
        "text": "Pārbaudi savu CV vienreiz un pēc tam dalies ar pārskatu ar darba devējiem, izmantojot personīgu kodu.",
        "link": [
          "Par CV zīmogu",
          "/cv-seal/"
        ]
      },
      {
        "title": "Uzņēmumi",
        "text": "Atlases platforma ar iebūvētu pārbaudi. Tās lietošana ir bez maksas. Tu maksā, kad pieņem darbā.",
        "link": [
          "Par atlases platformu",
          "/platform/"
        ]
      },
      {
        "title": "Darba devēji ar kodu",
        "text": "Ievadi kodu, ko tev devis kandidāts, lai atvērtu viņa pārskatu.",
        "inputLabel": "Pārskata kods",
        "placeholder": "7KQ4 M2XD",
        "submit": "Atvērt pārskatu"
      }
    ],
    "how": {
      "heading": "Trīs pārbaudes katrai rindai",
      "intro": "Rinda tiek atzīmēta kā Apstiprināts tikai tad, kad avots to ir apstiprinājis un pierādījumi ir saglabāti.",
      "steps": [
        {
          "title": "Publiskie reģistri",
          "text": "Mēs uzskaitām katru CV apgalvojumu un meklējam to publiskos avotos, piemēram, uzņēmumu un diplomu reģistros."
        },
        {
          "title": "Kandidāta dokumenti",
          "text": "Ja ar reģistriem nepietiek, mēs lūdzam kandidātam dokumentus vai kontaktu pie avota."
        },
        {
          "title": "Pārbaudītāja apstiprinājums",
          "text": "Pārbaudītājs sazinās ar universitāti, darba devēju vai izdevēju, pieraksta, ko viņi apstiprināja, un paraksta pārskatu."
        }
      ],
      "note": "Rinda, ko nevaram apstiprināt, tiek atzīmēta kā Nav apstiprināts, ar iemeslu."
    },
    "meaning": {
      "heading": "Ko nozīmē Apstiprināts",
      "text": "Apstiprināts nozīmē, ka mēs apstiprinājām apgalvojumu pie avota un glabājam pierādījumus. Tas nav vērtējums par cilvēku un nav garantija.",
      "source": "No mūsu pārbaudes standarta",
      "link": "Mūsu pārbaudes standarts"
    },
    "seal": {
      "heading": "CV pārbaude",
      "text": "Darba meklētājiem, kuri vēlas, lai darba devēji redzētu pārbaudītu pieredzi.",
      "rows": [
        [
          "Cena",
          "1490 SEK ar PVN"
        ],
        [
          "Derīgs",
          "36 mēneši"
        ],
        [
          "Gatavs",
          "10 darba dienas pēc tavas pēdējās atbildes"
        ],
        [
          "Pārskats par atjauninātu CV",
          "690 SEK"
        ],
        [
          "Pārskata valodas",
          "Tava CV valoda un angļu valoda"
        ]
      ],
      "link": "Par CV zīmogu"
    },
    "pulsFacts": {
      "heading": "PulsAnalys profili",
      "text": "Atlases komandām, kas vēlas salīdzināt amatu ar kandidātu.",
      "rows": [
        [
          "Balstīts uz",
          "DISC, PulsAnalys AB, Stokholma"
        ],
        [
          "Pasūtāms",
          "Mūsu atlasē vai platformā"
        ],
        [
          "Cena",
          "Nosaka PulsAnalys, parāda pirms pasūtīšanas"
        ]
      ],
      "link": "Par PulsAnalys profiliem"
    },
    "companies": {
      "heading": "Atlases platforma",
      "text": "Personāla komandām, kas pašas veic atlasi, ar pārbaudi katrā solī.",
      "rows": [
        [
          "Izmaksas",
          "Bez maksas, līdz pieņem darbā"
        ],
        [
          "Bezmaksas izmēģinājums",
          "Trīs mēneši, bez kartes"
        ],
        [
          "Dati",
          "Glabāti ES"
        ],
        [
          "MI",
          "Tavs modelis vai bez tā"
        ]
      ],
      "link": "Par atlases platformu"
    }
  }
};
