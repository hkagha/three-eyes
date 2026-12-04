import type { Copy } from "./en";

/**
 * fi copy, written from the English on 2026-12-04.
 * Waiting for a native copywriter's review before launch (decision log, Q37 revised).
 * Generated from the English structure: paths, ids and links stay as in en.ts.
 */
export const fi: Copy = {
  "cvSeal": {
    "toc": {
      "label": "Tällä sivulla",
      "links": [
        [
          "Kenelle",
          "#for"
        ],
        [
          "Mitä tarkistamme",
          "#checked"
        ],
        [
          "Näin se toimii",
          "#process"
        ],
        [
          "Hinta",
          "#price"
        ],
        [
          "Sinun hallinnassasi",
          "#control"
        ],
        [
          "Jos riviä ei voida vahvistaa",
          "#not-confirmed"
        ],
        [
          "Kysymyksiä",
          "#faq"
        ]
      ]
    },
    "tabs": [
      {
        "label": "Koulutus",
        "example": "DI, tuotantotalous, 2017",
        "method": "Vahvistettu yliopiston opintohallinnosta",
        "evidence": "Ote tutkintorekisteristä tallessa",
        "time": "Yleensä nopeimmin vahvistettava rivi"
      },
      {
        "label": "Työpaikat",
        "example": "Logistiikka-analyytikko, 2019–2023",
        "method": "Vahvistettu entisen työnantajan HR:ltä",
        "evidence": "Puheluloki, toisen tarkastajan arvio",
        "time": "Riippuu siitä, kuinka nopeasti työnantaja vastaa"
      },
      {
        "label": "Kielet",
        "example": "Ruotsi, ammatillinen taso",
        "method": "Todistus tarkistettu myöntäjältä",
        "evidence": "Kopio todistuksesta tallessa",
        "time": "Nopea, kun lataat todistuksen"
      },
      {
        "label": "Sertifikaatit",
        "example": "PRINCE2 Practitioner",
        "method": "Tarkistettu myöntäjän julkisesta rekisteristä",
        "evidence": "Rekisterimerkintä tallessa",
        "time": "Vahvistetaan yleensä verkossa"
      }
    ],
    "tabsLabels": {
      "item": "CV:ssäsi",
      "method": "Näin tarkistamme sen",
      "evidence": "Säilyttämämme näyttö",
      "time": "Aikataulu"
    },
    "illustration": "Havainnekuva. Oikea anonymisoitu raportti korvaa sen ennen julkaisua.",
    "activity": {
      "title": "Kuka on avannut raporttisi",
      "rows": [
        [
          "Yritys A",
          "Avattu tänään klo 9.42"
        ],
        [
          "Yritys B",
          "Avattu maanantaina klo 14.10"
        ]
      ],
      "regenerate": "Uusi koodi"
    },
    "message": {
      "from": "Three Eyes",
      "text": "Emme ole vielä voineet vahvistaa tätä. Tarvitsemme sinulta seuraavaa.",
      "line": "Projektipäällikkö, varastojärjestelmä",
      "actions": [
        "Lisää yhteyshenkilö",
        "Lataa asiakirja",
        "Poista rivi"
      ]
    },
    "title": "CV-sinetti · Three Eyes",
    "description": "Anna Three Eyesin tarkistaa CV:si jokainen rivi ja jaa tulos työnantajille yhdellä koodilla. 1 490 SEK sis. ALV, voimassa 36 kuukautta.",
    "hero": {
      "label": "Työnhakijoille",
      "heading": "CV-sinetti",
      "lead": "Vahvistamme koulutuksesi, työpaikkasi, kielesi ja sertifikaattisi niiden takana olevilta ihmisiltä ja rekistereistä. Työnantaja syöttää koodisi ja näkee, mitä vahvistettiin, miten ja milloin.",
      "cta": {
        "label": "Tarkista CV:ni",
        "path": "/login/?next=seal"
      },
      "secondary": {
        "label": "Katso esimerkkiraportti",
        "path": "/cv-seal/#sample"
      }
    },
    "statement": {
      "label": "Mikä sinetti on",
      "text": "CV:si tarkistettuna rivi riviltä sen takana olevien koulujen, työnantajien ja myöntäjien kanssa. Yhdellä koodilla työnantaja näkee, mitä vahvistettiin.",
      "marks": [
        "tarkistettuna",
        "koodilla"
      ]
    },
    "audiences": {
      "label": "Kenelle",
      "items": [
        {
          "title": "Kokeneet ammattilaiset",
          "text": "Vaativiin ja luottamusta edellyttäviin tehtäviin, joissa työnantajat tarkistavat suositukset huolella.",
          "path": "/cv-seal/professionals/"
        },
        {
          "title": "Kansainväliset osaajat",
          "text": "Niille, joiden tutkinto tai työnantaja on toisessa maassa kuin se, jossa he hakevat työtä.",
          "path": "/cv-seal/international/"
        },
        {
          "title": "Vastavalmistuneet",
          "text": "Ensimmäiseen työpaikkaan, tutkinto, harjoittelut ja kielet vahvistettuina.",
          "path": "/cv-seal/graduates/"
        }
      ]
    },
    "checked": {
      "label": "Mitä tarkistamme",
      "heading": "Mitä tarkistamme",
      "intro": "Raporttisi jokainen rivi merkitään joko Vahvistettu tai Ei vahvistettu. Välimuotoa ei ole, ja jokaisesta vahvistetusta rivistä on näyttö tallessa.",
      "rows": [
        [
          "Tutkinnot ja todistukset",
          "Vahvistetaan oppilaitokselta tai kansallisesta rekisteristä"
        ],
        [
          "Työpaikat ja päivämäärät",
          "Vahvistetaan työnantajalta tai toimittamistasi palkka- tai sopimusasiakirjoista"
        ],
        [
          "Tehtävänimikkeet ja vastuut",
          "Vahvistetaan nimeämältäsi entiseltä esihenkilöltä tai HR-yhteyshenkilöltä"
        ],
        [
          "Kielet",
          "Todistus tallessa tai testitulos tunnetulta järjestäjältä"
        ],
        [
          "Sertifikaatit ja luvat",
          "Vahvistetaan myöntäjältä tai julkisesta rekisteristä"
        ],
        [
          "Julkiset profiilit ja näkyvyys verkossa",
          "Verrataan siihen, mitä CV:ssäsi lukee"
        ]
      ],
      "note": "Emme tarkista rikosrekisteriä. Jos tällainen asiakirja ladataan, poistamme sen."
    },
    "sample": {
      "label": "Esimerkkiraportti",
      "heading": "Mitä työnantaja näkee",
      "text": "Kansilehti koodeineen ja QR-koodeineen, yhteenveto ja sitten CV:si jokainen rivi tilan, tarkistustavan ja päivämäärän kera. Raportti on CV:si kielellä, ja englanninkielinen versio on maksuton.",
      "placeholder": "[REAL DATA NEEDED: anonymised sample report from a real case, approved by the candidate]"
    },
    "process": {
      "label": "Näin se toimii",
      "heading": "Näin se toimii",
      "steps": [
        {
          "title": "Luo tili ja lataa CV:si",
          "text": "PDF, Word tai valokuva. Tarkistat, mitä luimme, ja korjaat, jos jokin meni väärin."
        },
        {
          "title": "Maksa kerran",
          "text": "Kortilla tai paikallisella maksutavalla. Tarkistus alkaa heti."
        },
        {
          "title": "Vastaa kysymyksiimme",
          "text": "Pyydämme asiakirjoja ja yhteystietoja, joita emme löydä itse. Vastaat tililläsi."
        },
        {
          "title": "Saat raportin ja koodin",
          "text": "10 arkipäivän kuluessa viimeisestä vastauksestasi. Jaa koodi valitsemillesi työnantajille."
        }
      ]
    },
    "price": {
      "label": "Hinta",
      "amount": "1 490 SEK",
      "note": "Yksi maksu, sis. ALV. Hinta omassa valuutassasi näkyy kassalla.",
      "rows": [
        [
          "Voimassa",
          "36 kuukautta"
        ],
        [
          "Raportti päivitetystä CV:stä",
          "690 SEK"
        ],
        [
          "Uusi koodi, joten vanhat linkit lakkaavat toimimasta",
          "Enintään kerran kuukaudessa"
        ],
        [
          "Tunnistus vahvalla tunnistautumisella",
          "Valinnainen"
        ]
      ]
    },
    "control": {
      "label": "Sinun hallinnassasi",
      "heading": "Sinun hallinnassasi",
      "points": [
        "Työnantaja tarvitsee koodisi ja kirjautumisen avatakseen raportin.",
        "Näet, mitkä yritykset avasivat sen ja milloin.",
        "Työnantaja voi katsoa raporttia mutta ei ladata sitä.",
        "Voit luoda uuden koodin milloin tahansa, kerran kuukaudessa.",
        "Poista tilisi ja tietosi milloin haluat."
      ]
    },
    "notConfirmed": {
      "label": "Jos riviä ei voida vahvistaa",
      "heading": "Jos riviä ei voida vahvistaa",
      "text": "Jos lähde ei vastaa tai kertoo jotain muuta kuin CV:si, kysymme sinulta ennen kuin mitään julkaistaan. Voit korjata rivin tai poistaa sen raportista. Rivit, joita emme voineet vahvistaa, merkitään Ei vahvistettu eikä niitä koskaan piiloteta."
    },
    "faq": {
      "heading": "Kysymyksiä",
      "items": [
        {
          "q": "Saanko rahat takaisin?",
          "a": "Tarkistus alkaa heti maksun jälkeen, ja hyväksyt tämän kassalla. [LAWYER: final wording on withdrawal and refunds under Directive 2011/83/EU art. 14(3)]"
        },
        {
          "q": "Mitä Vahvistettu tarkoittaa?",
          "a": "Se tarkoittaa, että vahvistimme rivin lähteestä ja säilytämme näytön. Se ei ole takuu sinusta ihmisenä tai työntekijänä. Lue lisää sivultamme, jolla kerromme, miten tarkistamme."
        },
        {
          "q": "Kuka näkee tietoni?",
          "a": "Tarkastajamme, kun he käsittelevät asiaasi, ja työnantajat, joille annat koodisi. Tietosi säilytetään EU:ssa."
        },
        {
          "q": "Tarvitsenko vahvan tunnistautumisen?",
          "a": "En. Kirjautuminen vahvalla tunnistautumisella on vapaaehtoista. Jos käytät sitä, raportissa näkyy, että henkilöllisyytesi on vahvistettu."
        },
        {
          "q": "Entä jos entinen työnantajani on lopettanut?",
          "a": "Etsimme muuta näyttöä, kuten julkisia yritystietoja tai toimittamiasi sopimuksia ja palkkalaskelmia. Jos emme voi vahvistaa riviä, se merkitään Ei vahvistettu ja kerromme syyn."
        }
      ]
    },
    "cta": {
      "heading": "Aloita CV:stäsi",
      "text": "Luo tili, lataa CV:si ja maksa. Tarkistus alkaa heti.",
      "button": {
        "label": "Tarkista CV:ni",
        "path": "/login/?next=seal"
      }
    }
  },
  "sealAudiences": {
    "professionals": {
      "title": "CV-sinetti ammattilaisille · Three Eyes",
      "label": "CV-sinetti kokeneille ammattilaisille",
      "heading": "Anna taustasi puhua jo ennen haastattelua.",
      "lead": "Vaativiin ja luottamustehtäviin liittyy usein viikkojen suositustarkistukset. CV-sinetin avulla työnantaja näkee vahvistetun taustasi jo samana päivänä, kun haet.",
      "points": [
        [
          "Jokainen työnantaja ja päivämäärä vahvistettu",
          "Myös sulautuneet tai lopettaneet yritykset, jos tiedot ovat saatavilla."
        ],
        [
          "Vastuut, ei pelkät nimikkeet",
          "Vahvistamme tekemäsi työn nimeämältäsi entiseltä esihenkilöltä tai HR-yhteyshenkilöltä."
        ],
        [
          "Käytä sitä 36 kuukautta",
          "Yksi raportti jokaiseen hakemukseen. Päivitä se 690 SEK:lla, kun CV:si muuttuu."
        ]
      ],
      "faq": [
        {
          "q": "Otetaanko yhteyttä nykyiseen työnantajaani?",
          "a": "Vain jos nimeät sen yhteyshenkilöksi ja annat siihen luvan. Sinä päätät, mitä yhteyshenkilöitä käytämme."
        },
        {
          "q": "Kauanko se kestää?",
          "a": "10 arkipäivää viimeisestä vastauksestasi."
        }
      ]
    },
    "international": {
      "title": "CV-sinetti kansainvälisille osaajille · Three Eyes",
      "label": "CV-sinetti kansainvälisille osaajille",
      "heading": "Tee ulkomailla hankitusta kokemuksesta helppo luottaa.",
      "lead": "Työnantajat Pohjoismaissa, Baltiassa ja Puolassa eivät usein pysty arvioimaan toisen maan tutkintoa tai työnantajaa. Vahvistamme ne lähteestä ja näytämme näytön.",
      "points": [
        [
          "Ulkomaiset tutkinnot",
          "Vahvistetaan yliopistolta tai kansallisesta rekisteristä maassa, jossa opiskelit."
        ],
        [
          "Ulkomaiset työnantajat",
          "Yhteydenotto heidän omalla kielellään, kun mahdollista, ja päivämäärät ja tehtävä vahvistetaan."
        ],
        [
          "Raportti CV:si kielellä ja englanniksi",
          "Jotta työnantajat kaikilla yhdeksällä markkina-alueellamme voivat lukea sen."
        ]
      ],
      "faq": [
        {
          "q": "Mistä maista voitte tarkistaa?",
          "a": "[REAL DATA NEEDED: list of countries and source types the verification team can cover at launch, with typical turnaround]"
        },
        {
          "q": "Kestääkö se kauemmin?",
          "a": "Voi kestää, koska jotkin lähteet vastaavat hitaasti. Kerromme, mitkä rivit odottavat vielä ja miksi."
        }
      ]
    },
    "graduates": {
      "title": "CV-sinetti vastavalmistuneille · Three Eyes",
      "label": "CV-sinetti vastavalmistuneille",
      "heading": "Ensimmäinen työpaikkasi, tutkinto jo vahvistettuna.",
      "lead": "Kun CV on lyhyt, jokainen rivi merkitsee. Vahvistamme tutkintosi, harjoittelusi, osa-aikatyösi ja kielesi, jotta työnantajat voivat luottaa niihin sellaisenaan.",
      "points": [
        [
          "Tutkinto ja arvosanat",
          "Vahvistetaan oppilaitokseltasi tai kansallisesta rekisteristä."
        ],
        [
          "Harjoittelut ja osa-aikatyöt",
          "Vahvistetaan työnantajalta tai nimeämältäsi ohjaajalta."
        ],
        [
          "Kielet",
          "Todistustesi tai tunnetun testin perusteella."
        ]
      ],
      "faq": [
        {
          "q": "Onko opiskelijahintaa?",
          "a": "[REAL DATA NEEDED: decision on student pricing]"
        },
        {
          "q": "Voinko lisätä opinnäytteeni tai projektini?",
          "a": "Kyllä, kunhan on lähde, jonka voimme tarkistaa, kuten oppilaitoksen julkaisurekisteri."
        }
      ]
    },
    "shared": {
      "back": "Kaikki CV-sinetistä",
      "pointsLabel": "Mitä sinetti tekee puolestasi",
      "cta": {
        "label": "Tarkista CV:ni",
        "path": "/login/?next=seal"
      },
      "priceLine": "1 490 SEK sis. ALV · voimassa 36 kuukautta"
    }
  },
  "platform": {
    "title": "Rekrytointialusta · Three Eyes",
    "description": "Maksuton rekrytointialusta, johon CV-tarkistus on rakennettu sisään. Julkaise työpaikkoja, ylläpidä urasivuasi ja palkkaa vahvistettujen tietojen perusteella. Maksat vain, kun palkkaat.",
    "hero": {
      "label": "Rekrytointialusta",
      "heading": "Palkkaa tietojen perusteella, jotka voit tarkistaa.",
      "lead": "Työpaikat, urasivu, hakijat, haastattelut ja tarjoukset yhdessä paikassa, ja tarkistus jokaisessa vaiheessa. Maksuton käyttää. Maksat vain, kun palkkaat.",
      "cta": {
        "label": "Aloita maksutta",
        "path": "/platform/#start"
      },
      "secondary": {
        "label": "Katso esittely",
        "path": "/platform/demo/"
      },
      "note": "Kolme kuukautta maksutta. Korttia ei tarvita."
    },
    "sample": {
      "role": "Logistiikka-analyytikko",
      "meta": "Göteborg · 4 jatkoon · haku päättyy 30.11.",
      "columns": [
        "Hakija",
        "Vaihe",
        "Vahvistetut rivit"
      ],
      "rows": [
        [
          "Hakija A",
          "Haastattelu",
          "5/5",
          true
        ],
        [
          "Hakija B",
          "Haastattelu",
          "4/5",
          false
        ],
        [
          "Hakija C",
          "Karsinta",
          "6/6",
          true
        ],
        [
          "Hakija D",
          "Karsinta",
          "Tarkistetaan",
          false
        ]
      ],
      "caption": "Jatkoon valittujen lista rekrytointialustalla. Esimerkkitiedot."
    },
    "problem": {
      "label": "Ongelma",
      "heading": "Useimpia CV:itä ei tarkisteta koskaan.",
      "text": "Tietojen tarkistaminen vie aikaa, joten se tehdään usein myöhään tai ei ollenkaan. Siihen mennessä haastatteluihin on jo kulunut tunteja. [REAL DATA NEEDED: sourced figure on CV discrepancies in our markets, with citation]"
    },
    "overview": {
      "label": "Mitä alusta sisältää",
      "heading": "Kaikki, mitä rekrytointiin tarvitset, yhdessä paikassa",
      "modules": [
        [
          "Työpaikat ja urasivu",
          "Julkaise työpaikat omalla urasivullasi, linkkinä, verkkosivusi widgetissä ja Three Eyesin työpaikkailmoituksissa."
        ],
        [
          "Hakijaprofiilit",
          "CV:t luetaan jäsennellyiksi profiileiksi. Tiimisi tarkistaa ja korjaa ne."
        ],
        [
          "360° due diligence",
          "Raportti jokaisesta hakijasta julkisista lähteistä: jokainen CV:n väite tarkistettuna, laajempi julkinen profiili ja linkki jokaiseen lähteeseen."
        ],
        [
          "Rekrytointiputki",
          "Vie hakijat hakemuksesta palkkaukseen muokattavien vaiheiden kautta."
        ],
        [
          "Haastattelut",
          "Varauslinkit, haastattelupohjat ja arviointilomakkeet."
        ],
        [
          "Tarjoukset",
          "Tarjouspohjat, hyväksynnät ja sähköinen allekirjoitus."
        ],
        [
          "Osaajapooli",
          "Säilytä hakijat, jotka antavat siihen luvan, ja saat muistutuksen ennen kuin heidän tietonsa on poistettava."
        ]
      ]
    },
    "verification": {
      "label": "Tarkistus osana rekrytointia",
      "heading": "Näe, mikä on vahvistettu, ennen kuin varaat haastattelun.",
      "points": [
        "Jokaisesta hakijaprofiilista näkyy, mitkä CV:n rivit on vahvistettu verkossa ja mitkä vaativat tarkempaa tarkastelua.",
        "Tee 360° due diligence -raportti kenestä tahansa hakijasta: ura, yritykset ja hallituspaikat, julkaisut, uutiset ja näkyvyys verkossa, jokainen havainto linkitettynä lähteisiinsä.",
        "Lähetä tarkentava kysymys yhdellä napsautuksella. Hakija vastaa tilillään.",
        "CV-sinetin omaavien hakijoiden raportti näkyy suoraan hakemuksessa."
      ]
    },
    "ai": {
      "label": "Tekoäly sinun ohjauksessasi",
      "heading": "Sinun tekoälymallisi, sinun sääntösi. Tai ei mitään.",
      "text": "Liitä jo käyttämäsi tekoälypalvelu tai kytke tekoäly pois. Jokaisen ehdotuksen mukana tulee perustelu, ja ihminen tekee jokaisen hakijaa koskevan päätöksen.",
      "points": [
        [
          "Käytä omaa malliasi",
          "Valitse mikä tahansa palveluntarjoaja. Varoitamme, jos malli toimii EU:n ulkopuolella."
        ],
        [
          "Perustelut",
          "Näe selkokielellä, miksi hakija merkittiin tai sijoittui niin kuin sijoittui."
        ],
        [
          "Ihmiset päättävät",
          "Tekoäly ei koskaan hylkää hakijaa itsenäisesti."
        ]
      ]
    },
    "pulsanalys": {
      "label": "PulsAnalys-profiilit",
      "heading": "Mitä tehtävä vaatii, rinnakkain sen kanssa, miten hakija työskentelee.",
      "text": "Tilaa PulsAnalys-rekrytointiprofiili työpaikalle ja henkilöprofiilit jatkoon valituille hakijoille. Se on maksullinen lisäpalvelu, jonka hinnan PulsAnalys määrittää ja joka näytetään ennen vahvistusta. Tulokset tallennetaan PDF-tiedostoina työpaikkaan ja hakijan tietoihin haastattelumuistiinpanojen viereen.",
      "link": {
        "label": "Tietoa PulsAnalys-profiileista",
        "path": "/pulsanalys/"
      }
    },
    "compliance": {
      "label": "Tietoturva ja vaatimustenmukaisuus",
      "heading": "Rakennettu niiden sääntöjen mukaan, joiden alla rekrytoit.",
      "rows": [
        [
          "Tietojen säilytys",
          "EU:ssa"
        ],
        [
          "Säilytysajat",
          "Poistopäivät maittain, muistutukset ja automaattinen poisto"
        ],
        [
          "Anonymisoitu karsinta",
          "Oletuksena päällä haastatteluvaiheeseen asti"
        ],
        [
          "Palkka-avoimuus",
          "Palkkakenttä pakollinen, kun laki sitä vaatii"
        ],
        [
          "EU:n tekoälysäädös",
          "Ihmisen valvonta, lokit ja perustelut tekoälytoiminnoille"
        ],
        [
          "Hakijan suostumus",
          "Maakohtaiset säännöt käytössä, myös Suomen hyväksyntävaihe"
        ]
      ]
    },
    "pricing": {
      "heading": "Maksuton käyttää. Maksat vain, kun palkkaat.",
      "text": "Ei tilausmaksua eikä käyttäjäkohtaisia lisenssejä. Sovimme kanssasi palkkauskohtaisen maksun, kiinteän tai prosentuaalisen. Jos henkilö lähtee kolmen kuukauden kuluessa, saat hyvityksen.",
      "link": {
        "label": "Katso hinnat",
        "path": "/pricing/"
      }
    },
    "start": {
      "heading": "Aloita maksuton kokeilu",
      "text": "Rekisteröidy, julkaise ensimmäinen työpaikkasi ja kutsu tiimisi. Otamme yhteyttä kokeilun aikana ja sovimme maksustasi.",
      "button": {
        "label": "Luo yritystili",
        "path": "/login/?next=company-signup"
      }
    },
    "demo": {
      "heading": "Katso ennen rekisteröitymistä",
      "text": "Opastettu esittely alustasta esimerkkiyrityksen kanssa ensimmäisestä työpaikasta palkkaukseen. Se etenee itsestään, tai voit selata sitä vaihe vaiheelta.",
      "button": {
        "label": "Katso esittely",
        "path": "/platform/demo/"
      }
    }
  },
  "platformDemo": {
    "title": "Alustan esittely · Three Eyes",
    "description": "Opastettu esittely Three Eyes -rekrytointialustasta esimerkkitiedoilla: työpaikat, CV:iden vastaanotto, CV-pankki, hakijaprofiilit, tarkistus, 360° due diligence -raportit, rekrytointiputki, tiimin roolit ja asetukset.",
    "label": "Alustan esittely",
    "heading": "Katso alustaa työssään.",
    "lead": "Seuraa esimerkkiyrityksen rekrytointia ensimmäisestä työpaikasta palkkaukseen. Esittely etenee itsestään, tai voit selata sitä omaan tahtiisi. Kaikki nimet ja luvut ovat esimerkkitietoja.",
    "controls": {
      "play": "Toista",
      "pause": "Tauko",
      "prev": "Edellinen",
      "next": "Seuraava",
      "restart": "Katso uudelleen",
      "chapters": "Luvut",
      "step": "Vaihe",
      "of": "/"
    },
    "sample": "Esimerkkitiedot",
    "chapters": [
      {
        "title": "Työtilasi",
        "lines": [
          "Tämä on esimerkkiyrityksen työtila. Yleiskatsaus näyttää avoimet työpaikat ja hakijoiden tilanteen.",
          "Jokaisesta työpaikasta näkyy, kuinka monta henkilöä kussakin vaiheessa on, joten näet, missä rekrytointi on hidastunut."
        ]
      },
      {
        "title": "Kirjoita ilmoitus",
        "lines": [
          "Uusi työpaikka alkaa luonnoksena. Kirjoita nimike, paikka, palkkahaarukka ja itse ilmoitus.",
          "Julkaise, kun ilmoitus on valmis. Hakemukset saapuvat sitten työpaikan sivulle."
        ]
      },
      {
        "title": "CV:t saapuvat kolmea reittiä",
        "lines": [
          "Hakemukset ovat yksi reitti. Tiimisi voi myös ladata CV:itä kerralla tai välittää ne kullekin työpaikalle luotuun sähköpostiosoitteeseen.",
          "Pääkäyttäjä kytkee kunkin reitin päälle tai pois asetuksista. Jokainen CV odottaa ihmisen tarkistusta ennen kuin siitä tulee hakija."
        ]
      },
      {
        "title": "Lataa pino CV:itä",
        "lines": [
          "Pudota kansiollinen CV:itä PDF- tai DOCX-tiedostoina. Selain lukee jokaisen tiedoston ja löytää nimen, sähköpostiosoitteen ja puhelinnumeron.",
          "Ihminen käy listan läpi ja korjaa väärin luetut kohdat.",
          "Vahvistus lisää hakijat ja lähettää jokaiselle ilmoituksen, että hänen CV:nsä on meillä, kuten GDPR edellyttää."
        ]
      },
      {
        "title": "Hae CV-pankista",
        "lines": [
          "Kaikista yrityksesi CV:istä voi hakea koko tekstistä, ei vain tunnisteista.",
          "Yhdistä sanoja operaattoreilla AND, OR ja NOT, laita fraasit lainausmerkkeihin ja rajaa paikan, lähteen tai tunnisteen mukaan.",
          "Tulokset järjestetään osuvuuden mukaan, ja osuvat sanat näytetään."
        ]
      },
      {
        "title": "Avaa hakija",
        "lines": [
          "Profiilissa CV on jaettu erillisiksi riveiksi: jokainen työpaikka, tutkinto, kieli ja sertifikaatti.",
          "Tiimisi lisää tunnisteet, arvion ja muistiinpanot sekä liittää hakijan työpaikkaan."
        ]
      },
      {
        "title": "Ihmisten tekemä tarkistus",
        "lines": [
          "Jokaisella CV:n rivillä on tila. Three Eyesin tarkastajat ottavat yhteyttä CV:ssä mainittuihin työnantajiin, oppilaitoksiin ja myöntäjiin.",
          "Kun lähde vastaa, rivillä näkyy päivämäärä ja vahvistustapa.",
          "Rivi merkitään Vahvistettu vasta, kun lähde on vahvistanut sen. Ohjelmisto ei koskaan merkitse riviä vahvistetuksi."
        ]
      },
      {
        "title": "360° due diligence",
        "lines": [
          "Käynnistä 360°-tarkistus hakijan sivulta. Oma tekoälynne hakee julkisista lähteistä jokaista CV:n väitettä ja henkilön laajempaa julkista profiilia.",
          "Jokainen väite saa havainnon: tuettu, osittain tuettu, ristiriitainen tai ei löydöksiä. Jokainen havainto linkittää sivuihin, joista se on peräisin, joten voit avata ne itse.",
          "360°-profiili kokoaa henkilöstä julkisesti saatavilla olevan tiedon: ura, yritykset ja hallituspaikat, julkaisut, uutiset ja näkyvyys verkossa, kukin lähteineen.",
          "Tiimisi hyväksyy tai hylkää jokaisen havainnon. Koko raportin voi tulostaa tai tallentaa PDF-tiedostona hakijan tietoihin."
        ]
      },
      {
        "title": "Etene rekrytointiputkessa",
        "lines": [
          "Jokaisella työpaikalla on putki: hakenut, karsinta, haastattelu, tarjous ja palkattu.",
          "Tiimisi siirtää hakijan eteenpäin, kun se on tehnyt päätöksen. Ketään ei siirretä tai hylätä automaattisesti.",
          "Kun joku hyväksyy tarjouksen, merkitse palkkaus. Silloin maksu tulee voimaan."
        ]
      },
      {
        "title": "Tiimisi",
        "lines": [
          "Kutsu kollegat pääkäyttäjiksi, HR:ksi, rekrytoijiksi tai rekrytoiviksi esihenkilöiksi.",
          "Rekrytoivat esihenkilöt näkevät vain omat työpaikkansa ja voivat lukea ja kommentoida muuttamatta mitään."
        ]
      },
      {
        "title": "Sinun sääntösi",
        "lines": [
          "Valitse, kuinka kauan CV:itä säilytetään. Alusta näyttää, mitä on poistettava, ja poistaa sen, kun aika on kulunut.",
          "Tekoäly on valinnainen. Liitä oma avaimesi Mistralilta, OpenAI:lta tai Anthropicilta tai jätä tekoäly pois päältä. Kun tekoäly on käytössä, se lukee CV:t, vertaa niitä työpaikkaan ja tekee 360°-tarkistukset. Ihmiset tekevät päätökset."
        ]
      }
    ],
    "end": {
      "heading": "Tämä oli alusta.",
      "text": "Kokeile omilla työpaikoillasi. Kolme ensimmäistä kuukautta ovat maksuttomia ilman korttia, ja sen jälkeen maksat vain, kun palkkaat.",
      "primary": {
        "label": "Aloita maksutta",
        "path": "/login/?next=company-signup"
      },
      "secondary": {
        "label": "Ota yhteyttä",
        "path": "/about/#contact"
      }
    },
    "noscript": "Esittely tarvitsee JavaScriptin toimiakseen. Jokainen luku on kuvattu listassa."
  },
  "agencies": {
    "title": "Henkilöstöpalvelu- ja rekrytointiyrityksille · Three Eyes",
    "label": "Toimistoille",
    "heading": "Lähetä asiakkaille listoja, jotka he voivat tarkistaa.",
    "lead": "Hoida toimeksiannot, jaa tarkistetut listat asiakasportaalissa ja laskuta samasta paikasta. Maksuton käyttää, maksu jokaisesta täytetystä paikasta.",
    "points": [
      [
        "Toimistotila",
        "Hallitse asiakkaita ja toimeksiantoja, jokaisella oma putkensa."
      ],
      [
        "Hinnoittelumallit",
        "Retainer, onnistumispalkkio tai kiinteä hinta toimeksiantoa kohden. Laskurivit luodaan jokaisessa välitavoitteessa."
      ],
      [
        "Asiakasportaali",
        "Asiakkaat näkevät listan, tarkistuksen tulokset ja muistiinpanosi sekä hyväksyvät haastattelut."
      ],
      [
        "Tarkistetut listat",
        "Näytä, mitkä CV:n rivit on vahvistettu, ennen kuin asiakas käyttää aikaa haastatteluihin."
      ],
      [
        "Volyymi",
        "Joukkotoiminnot ja pohjat suurten määrien rekrytointiin."
      ]
    ],
    "cta": {
      "label": "Ota yhteyttä",
      "path": "/about/#contact"
    },
    "pointsLabel": "Rakennettu toimistotyöhön",
    "end": {
      "heading": "Kerro, miten toimistosi työskentelee",
      "text": "Rakennamme kokeilun asiakkaidesi, hinnoittelumalliesi ja hakijoiden esittelytapasi ympärille.",
      "button": {
        "label": "Ota yhteyttä",
        "path": "/about/#contact"
      }
    }
  },
  "pricing": {
    "end": {
      "heading": "Sovi maksusta kokeilun aikana",
      "text": "Aloita maksutta. Kolmen kuukautesi aikana sovimme palkkauskohtaisen maksun, joka sopii siihen, kuinka usein palkkaat.",
      "button": {
        "label": "Aloita maksutta",
        "path": "/platform/#start"
      },
      "secondary": {
        "label": "Ota yhteyttä",
        "path": "/about/#contact"
      }
    },
    "title": "Hinnat · Three Eyes",
    "label": "Hinnat",
    "heading": "Selkeät hinnat, kokonaan näkyvillä.",
    "platform": {
      "label": "Yritykset",
      "heading": "Rekrytointialusta",
      "price": "Maksuton",
      "sub": "Maksat vain, kun palkkaat",
      "rows": [
        [
          "Maksuton kokeilu",
          "3 kuukautta, ei korttia"
        ],
        [
          "Maksu palkkausta kohden",
          "Sovitaan kanssasi, kiinteä tai prosentti"
        ],
        [
          "Milloin laskutamme",
          "Kuukausittain palkatun aloituspäivän jälkeen"
        ],
        [
          "Palkattu lähtee 3 kuukauden kuluessa",
          "Hyvitys seuraavaan laskuun"
        ],
        [
          "Palkkaus peruuntuu ennen aloitusta",
          "Ei maksua"
        ]
      ],
      "cta": {
        "label": "Aloita maksutta",
        "path": "/platform/#start"
      },
      "secondary": {
        "label": "Ota yhteyttä",
        "path": "/about/#contact"
      }
    },
    "seal": {
      "label": "Työnhakijat",
      "heading": "CV-sinetti",
      "price": "1 490 SEK",
      "sub": "Yksi maksu, sis. ALV",
      "rows": [
        [
          "Voimassa",
          "36 kuukautta"
        ],
        [
          "Raportti päivitetystä CV:stä",
          "690 SEK"
        ],
        [
          "Raportin kielet",
          "CV:si kieli ja englanti"
        ],
        [
          "Toimitusaika",
          "10 arkipäivää vastaustesi jälkeen"
        ]
      ],
      "cta": {
        "label": "Tarkista CV:ni",
        "path": "/cv-seal/"
      }
    },
    "pulsanalys": {
      "label": "PulsAnalys-profiilit",
      "text": "PulsAnalys hinnoittelee profiilikohtaisesti. Näet hinnan ennen tilaamista, rekrytoinnissamme tai alustalla.",
      "link": {
        "label": "Tietoa PulsAnalys-profiileista",
        "path": "/pulsanalys/"
      }
    },
    "recruitment": {
      "label": "Rekrytointi ja suorahaku",
      "text": "Retainer, onnistumispalkkio tai kiinteä hinta, sovitaan toimeksiannoittain.",
      "link": {
        "label": "Tietoa rekrytointipalvelustamme",
        "path": "/recruitment/"
      }
    },
    "hireDefinition": {
      "heading": "Mikä lasketaan palkkaukseksi",
      "text": "Hakija, jonka merkitset alustalla palkatuksi aloituspäivän kanssa. Maksuttoman kokeilun aikana tehdyt palkkaukset ovat maksuttomia."
    },
    "faq": [
      {
        "q": "Ovatko hinnat samat kaikissa maissa?",
        "a": "Hinnat voivat vaihdella maittain. Näet aina hinnan omassa valuutassasi ennen maksamista."
      },
      {
        "q": "Mitä tapahtuu, kun kokeilu päättyy?",
        "a": "Jos emme ole sopineet maksusta, tilisi muuttuu vain luku -tilaan. Mitään ei poisteta, ja voimme jatkaa kokeilua, jos tarvitset lisää aikaa."
      }
    ]
  },
  "recruitment": {
    "title": "Rekrytointi ja suorahaku · Three Eyes",
    "description": "Rekrytointia ja suorahakua Pohjoismaissa, Baltiassa ja Puolassa. Rekrytoijamme hakevat, karsivat ja haastattelevat puolestasi, ja jokainen listasi CV on tarkistettu.",
    "label": "Rekrytointi ja suorahaku",
    "heading": "Me löydämme ihmiset. Me tarkistamme, mitä he kertovat.",
    "lead": "Rekrytoijamme hakevat, karsivat ja haastattelevat puolestasi. Jokaisen listasi hakijan CV on valmiiksi tarkistettu.",
    "process": {
      "label": "Näin työskentelemme",
      "steps": [
        {
          "title": "Toimeksianto",
          "text": "Sovimme kanssasi tehtävästä, profiilista ja aikataulusta."
        },
        {
          "title": "Tehtäväprofiili",
          "text": "Halutessasi tiimisi kuvaa tehtävän PulsAnalys-rekrytointiprofiilissa. Siitä tulee kuva, johon hakua verrataan."
        },
        {
          "title": "Haku",
          "text": "Haemme verkostostamme, Three Eyesin osaajapoolista ja markkinoilta."
        },
        {
          "title": "Tarkistettu lista",
          "text": "Saat listan, jossa jokaisen hakijan CV on tarkistettu, ja PulsAnalys-profiilin, jos pyysit sellaista."
        },
        {
          "title": "Haastattelut",
          "text": "Teemme ensimmäiset haastattelut ja sovimme loput kanssasi."
        },
        {
          "title": "Palkkaus",
          "text": "Tuemme tarjousvaiheessa ja pidämme yhteyttä ensimmäisten kuukausien ajan."
        }
      ]
    },
    "sectors": {
      "label": "Toimialat",
      "text": "[REAL DATA NEEDED: sectors and role types the recruitment team covers]"
    },
    "fees": {
      "label": "Palkkiot",
      "rows": [
        [
          "Retainer",
          "Osa palkkiosta alussa, loput välitavoitteiden mukaan"
        ],
        [
          "Onnistumispalkkio",
          "Maksu vain, kun palkkaat"
        ],
        [
          "Kiinteä hinta",
          "Yksi hinta toimeksiannosta"
        ]
      ]
    },
    "contact": {
      "heading": "Kerro tehtävästä",
      "text": "Kerro tehtävä, sijainti ja milloin henkilön pitää aloittaa.",
      "button": {
        "label": "Ota yhteyttä",
        "path": "/about/#contact"
      }
    }
  },
  "pulsanalys": {
    "title": "PulsAnalys-rekrytointiprofiilit · Three Eyes",
    "description": "Three Eyes tarjoaa PulsAnalys-rekrytointiprofiileja: tiimisi kuvaa tehtävän, hakijat vastaavat DISC-pohjaiseen kyselyyn, ja näitä kahta verrataan. Rekrytoinnissamme ja rekrytointialustallamme.",
    "label": "PulsAnalys-profiilit",
    "heading": "Mitä tehtävä vaatii ja miten hakija työskentelee.",
    "lead": "Three Eyes tarjoaa rekrytointiprofiilin PulsAnalysilta, tukholmalaiselta DISC-pohjaisten käyttäytymisprofiilien yritykseltä. Käytämme sitä omassa rekrytoinnissamme, ja rekrytointialustamme yritykset voivat tilata sen mihin tahansa työpaikkaan.",
    "process": {
      "label": "Näin se toimii",
      "steps": [
        {
          "title": "Tiimi kuvaa tehtävän",
          "text": "Jokainen, joka tulee työskentelemään uuden työntekijän kanssa, kertoo, miten näkee tehtävän."
        },
        {
          "title": "Yksi vaatimusprofiili",
          "text": "PulsAnalys yhdistää vastaukset yhdeksi kuvaksi vahvuuksista ja motiiveista, joita tehtävä vaatii. Tiimi peilaa sitä tavoitteisiinsa ennen haun alkua."
        },
        {
          "title": "Hakijan henkilöprofiili",
          "text": "Jatkoon valitut hakijat vastaavat kyselyyn. Heidän profiilinsa näyttää vahvuudet ja sen, miten he yleensä toimivat ja sopeutuvat työssä."
        },
        {
          "title": "Rinnakkain verrattuna",
          "text": "Vaatimusprofiilia ja jokaisen hakijan profiilia verrataan, ja vahvuudet ja kehityskohteet tulevat näkyviin. Tiimisi valmistelee sen avulla haastattelut."
        }
      ]
    },
    "where": {
      "label": "Mistä sen saa",
      "rows": [
        [
          "Rekrytoinnissamme",
          "Osa toimeksiantoa, kun pyydät sitä"
        ],
        [
          "Rekrytointialustalla",
          "Maksullinen lisäpalvelu mihin tahansa työpaikkaan tai hakijaan"
        ],
        [
          "Hinta",
          "PulsAnalysin määrittämä, näytetään ennen tilausta"
        ],
        [
          "Tulokset",
          "PDF työpaikassa tai hakijan tiedoissa"
        ],
        [
          "Kyselyn kielet",
          "[REAL DATA NEEDED: languages from PulsAnalys]"
        ],
        [
          "Hakijan käyttämä aika",
          "[REAL DATA NEEDED: from PulsAnalys]"
        ]
      ]
    },
    "use": {
      "label": "Miten käytämme sitä",
      "text": "Profiili kuvaa käyttäytymistä ja mieltymyksiä. Käytämme sitä parempien kysymysten ja keskustelujen valmisteluun haastattelujen, suositusten ja tarkistetun CV:n rinnalla. Se ei ole koskaan ainoa syy valita tai hylätä hakija."
    },
    "about": {
      "label": "Tietoa PulsAnalysista",
      "text": "PulsAnalys AB toimii Tukholmassa. Rekrytointiprofiilin lisäksi se tekee henkilö-, tiimi- ja 360-profiileja sekä järjestää DISC-koulutuksia.",
      "link": {
        "label": "pulsanalys.se",
        "path": "https://pulsanalys.se/"
      }
    },
    "contact": {
      "heading": "Lisää tehtäväprofiili seuraavaan rekrytointiisi",
      "text": "Kerro tehtävästä ja siitä, ketkä työskentelevät uuden työntekijän kanssa. Laadimme profiilin yhdessä PulsAnalysin kanssa.",
      "button": {
        "label": "Ota yhteyttä",
        "path": "/about/#contact"
      },
      "secondary": {
        "label": "Rekrytointialusta",
        "path": "/platform/"
      }
    }
  },
  "verify": {
    "title": "Tarkista raporttikoodi · Three Eyes",
    "label": "Työnantajille",
    "heading": "Tarkista hakijan raportti.",
    "lead": "Syötä koodi hakijan CV:stä tai skannaa raportin QR-koodi. Kirjaudut sisään tai rekisteröidyt ja näet sitten raportin.",
    "see": {
      "heading": "Mitä näet",
      "rows": [
        [
          "CV:n jokainen rivi",
          "Vahvistettu tai Ei vahvistettu"
        ],
        [
          "Miten se tarkistettiin",
          "Menetelmä, päivämäärä ja tarkastaja"
        ],
        [
          "Näyttö",
          "Näytetään henkilötiedot peitettyinä"
        ],
        [
          "Yhteyshenkilöt",
          "Roolin mukaan, nimet vain, jos yhteyshenkilö on antanut luvan"
        ]
      ]
    },
    "rules": {
      "heading": "Katselun säännöt",
      "points": [
        "Sinun täytyy ensin rekisteröityä tai kirjautua.",
        "Raportteja voi katsoa mutta ei ladata. Jokaisella sivulla on vesileima.",
        "Hakija näkee, että yrityksesi avasi raportin.",
        "Koodit lakkaavat toimimasta, kun hakija luo uuden tai raportti vanhenee."
      ]
    }
  },
  "trust": {
    "end": {
      "heading": "Kysy meiltä, miten tarkistus toimii",
      "text": "Selitämme minkä tahansa tämän sivun menetelmän ja sen, mitä tietoja meillä on sinusta.",
      "button": {
        "label": "Ota yhteyttä",
        "path": "/about/#contact"
      }
    },
    "title": "Miten tarkistamme · Three Eyes",
    "label": "Luottamus",
    "heading": "Miten tarkistamme ja mitä se tarkoittaa.",
    "lead": "Olemme tarkistusyritys, joten tämän sivun on oltava tarkka. Jos jokin on epäselvää, kirjoita meille.",
    "sections": [
      {
        "id": "verification",
        "title": "Miten tarkistus toimii",
        "body": [
          "Ohjelmisto lukee CV:n ja listaa jokaisen väitteen omaksi rivikseen. Sitten se hakee vahvistusta julkisista lähteistä, kuten kaupparekisteristä ja tutkintorekistereistä.",
          "Pyydämme hakijalta asiakirjoja ja yhteystietoja, joita emme löytäneet. Koulutettu tarkastaja ottaa sitten suoraan yhteyttä oppilaitoksiin, työnantajiin ja myöntäjiin.",
          "Kun rivi vahvistetaan vain puhelimitse, toinen tarkastaja käy asian läpi ennen kuin rivi voidaan merkitä vahvistetuksi. Puhelut kirjataan mutta niitä ei nauhoiteta."
        ]
      },
      {
        "id": "meaning",
        "title": "Mitä Vahvistettu tarkoittaa",
        "body": [
          "Vahvistettu tarkoittaa, että tarkistimme rivin, vahvistimme sen lähteestä ja säilytämme näytön. Ei vahvistettu tarkoittaa, ettemme voineet vahvistaa sitä. Se ei tarkoita, että rivi on väärä.",
          "CV-sinettiraportti näyttää, mitä löysimme. Se ei ole takuu hakijasta, eikä Three Eyes ota taloudellista vastuuta rekrytointipäätöksistä. [LAWYER: final wording for consumers and employers in each market]"
        ]
      },
      {
        "id": "evidence",
        "title": "Näyttöstandardimme",
        "body": [
          "[REAL DATA NEEDED: evidence standard per item type, approved by the head of verification]"
        ]
      },
      {
        "id": "ai",
        "title": "Miten käytämme tekoälyä",
        "body": [
          "Käytämme tekoälyä CV:iden lukemiseen ja ehdottamaan, mitkä rivit pitää tarkistaa. Ihminen käy läpi jokaisen ehdotuksen. Tekoäly ei koskaan merkitse riviä vahvistetuksi eikä hylkää hakijaa.",
          "Rekrytointialustalla yritykset valitsevat oman tekoälypalvelunsa tai kytkevät tekoälyn pois. Näytämme, mitä mallia käytettiin ja miksi se teki kunkin ehdotuksen."
        ]
      },
      {
        "id": "privacy",
        "title": "Yksityisyys ja tietosi",
        "body": [
          "Tietokantamme ja tiedostojen tallennus ovat EU:ssa. Säilytämme henkilötietoja vain niin kauan kuin kunkin maan laki sallii ja poistamme ne sen jälkeen automaattisesti.",
          "Voit katsoa, ladata ja poistaa tietosi tililtäsi milloin tahansa. [REAL DATA NEEDED: data protection contact]"
        ]
      },
      {
        "id": "security",
        "title": "Tietoturva",
        "body": [
          "[REAL DATA NEEDED: security measures, certifications and audit status once in place]"
        ]
      },
      {
        "id": "accessibility",
        "title": "Saavutettavuus",
        "body": [
          "Rakennamme WCAG 2.2 AA -tason mukaisesti. Jos jokin tällä sivustolla ei toimi sinulle, kerro meille, niin korjaamme sen tai tarjoamme toisen tavan.",
          "[REAL DATA NEEDED: accessibility statement with audit date and known issues]"
        ]
      },
      {
        "id": "subprocessors",
        "title": "Alihankkijat",
        "body": [
          "[REAL DATA NEEDED: list of sub-processors, purpose and data location]"
        ]
      }
    ]
  },
  "about": {
    "title": "Meistä · Three Eyes",
    "label": "Tietoa Three Eyesista",
    "heading": "Kolme näkökulmaa. Yksi totuus.",
    "lead": "Hakija tuntee oman tarinansa. Työnantajan pitää voida luottaa siihen. Three Eyes on heidän välissään riippumattomana kolmantena näkökulmana: CV-tarkistus, rekrytointialusta HR-tiimeille ja rekrytointipalvelut.",
    "story": {
      "heading": "Miksi aloitimme",
      "text": "[REAL DATA NEEDED: founders' story in their own words]"
    },
    "founders": {
      "heading": "Perustajat",
      "text": "[REAL DATA NEEDED: founder names, roles, photos and short bios]"
    },
    "partners": {
      "heading": "Kumppanit",
      "text": "Teemme yhteistyötä tukholmalaisen PulsAnalys AB:n kanssa. Sen rekrytointiprofiili on neljäs palvelumme, omassa rekrytoinnissamme ja rekrytointialustalla. [REAL DATA NEEDED: partner description approved by PulsAnalys]"
    },
    "values": {
      "heading": "Näin työskentelemme",
      "items": [
        [
          "Kirjaamme vain sen, minkä voimme vahvistaa.",
          "Jos emme voineet vahvistaa jotain, sanomme sen."
        ],
        [
          "Hakijoita kohdellaan kunnioittavasti.",
          "He näkevät havainnot ensin ja voivat korjata ne."
        ],
        [
          "Ihmiset tekevät päätökset.",
          "Ohjelmisto auttaa. Se ei päätä."
        ]
      ]
    },
    "contact": {
      "heading": "Yhteystiedot",
      "rows": [
        [
          "Yleiset",
          "[REAL DATA NEEDED: email]"
        ],
        [
          "Myynti ja esittelyt",
          "[REAL DATA NEEDED: email]"
        ],
        [
          "Tietosuoja",
          "[REAL DATA NEEDED: email]"
        ],
        [
          "Media",
          "[REAL DATA NEEDED: email]"
        ],
        [
          "Toimisto",
          "[REAL DATA NEEDED: address, Stockholm]"
        ]
      ]
    },
    "careers": {
      "heading": "Töihin meille",
      "text": "Etsimme äidinkielisiä tarkastajia kaikille yhdeksälle markkina-alueellemme. [REAL DATA NEEDED: open roles]"
    }
  },
  "resources": {
    "title": "Resurssit · Three Eyes",
    "label": "Resurssit",
    "heading": "Oppaita rekrytointiin Pohjoismaissa, Baltiassa ja Puolassa",
    "lead": "Säännöt hakijoiden palkkaamisesta ja tarkistamisesta vaihtelevat maittain. Kirjoitamme käytännön oppaita jokaiselle markkinalle lähteineen.",
    "planned": [
      "Hakijoiden tarkistaminen Ruotsissa: mikä on sallittua",
      "Suomen säännöt hakijatietojen keräämisestä",
      "Palkka-avoimuus: mikä muuttuu missäkin maassa",
      "Kuinka kauan hakijatietoja saa säilyttää, maittain"
    ],
    "plannedLabel": "Tulevat oppaat",
    "note": "Oppaidemme jokaisella luvulla on mainittu lähde ja päivämäärä."
  },
  "jobs": {
    "title": "Työpaikat · Three Eyes",
    "label": "Työpaikat",
    "heading": "Työpaikat yrityksissä, jotka rekrytoivat Three Eyesin kautta",
    "lead": "Hae yhdellä tilillä. CV:si ja CV-sinettisi kulkevat mukanasi jokaiseen hakemukseen.",
    "search": "Hae työpaikkoja",
    "searchPlaceholder": "Tehtävä, taito tai yritys",
    "filters": [
      "Maa",
      "Kaupunki",
      "Toimiala",
      "Etätyö",
      "Kieli"
    ],
    "empty": "Työpaikkoja ei vielä ole. Työpaikkailmoitukset avautuvat, kun ensimmäiset yritykset julkaisevat työpaikkoja Three Eyesissa.",
    "alerts": {
      "heading": "Saat uudet työpaikat sähköpostiin",
      "text": "Kerro, mitä etsit, niin lähetämme sähköpostia, kun sopiva työpaikka julkaistaan.",
      "label": "Sähköposti",
      "button": "Luo hakuvahti",
      "note": "Työpaikkailmoitukset ja hakuvahdit avautuvat alustan myötä."
    }
  },
  "login": {
    "title": "Kirjaudu · Three Eyes",
    "heading": "Kirjaudu Three Eyesiin",
    "lead": "Yksi tili hakemuksille, CV-sinetillesi ja yrityksesi työtilalle.",
    "email": "Sähköposti",
    "button": "Lähetä minulle kirjautumislinkki",
    "or": "Tai",
    "passkey": "Käytä pääsyavainta",
    "eid": "Käytä vahvaa tunnistautumista",
    "note": "Kirjautuminen avautuu alustan myötä. Tällä sivulla näkyvät suunnitellut kirjautumistavat.",
    "roles": [
      [
        "Työnhakijat ja hakijat",
        "Hakemukset, kysymykset, asiakirjat ja CV-sinettisi"
      ],
      [
        "Yritykset",
        "Työpaikat, hakijat ja tiimisi"
      ],
      [
        "Raporttia tarkistavat työnantajat",
        "Raportit, jotka hakijat ovat jakaneet kanssasi"
      ]
    ]
  },
  "legal": {
    "privacy": {
      "title": "Tietosuojaseloste",
      "body": "[LAWYER: privacy notice for jobseekers, applicants, company users and employer verifiers]"
    },
    "terms": {
      "title": "Käyttöehdot",
      "body": "[LAWYER: terms for jobseekers, customer companies and employer verifiers, including withdrawal and refund terms]"
    },
    "cookies": {
      "title": "Evästeet",
      "body": "Käytämme vain evästeitä, joita sivuston toiminta edellyttää. [LAWYER: cookie policy and list]"
    }
  },
  "notFound": {
    "title": "Sivua ei löytynyt · Three Eyes",
    "heading": "Emme löytäneet sivua.",
    "text": "Se on ehkä siirretty, tai linkki on virheellinen.",
    "home": "Siirry etusivulle"
  },
  "meta": {
    "siteName": "Three Eyes",
    "defaultDescription": "Three Eyes tarkistaa CV:itä, tarjoaa HR-tiimeille rekrytointialustan, johon tarkistus on rakennettu sisään, rekrytoi yrityksille ja tarjoaa PulsAnalys-rekrytointiprofiileja. Työnantajille ja työnhakijoille Pohjoismaissa, Baltiassa ja Puolassa."
  },
  "common": {
    "skipToContent": "Siirry sisältöön",
    "language": "Kieli",
    "chooseLanguage": "Valitse kieli",
    "menu": "Valikko",
    "close": "Sulje",
    "logIn": "Kirjaudu",
    "verified": "Vahvistettu",
    "notVerified": "Ei vahvistettu",
    "draftLanguageNotice": "Tätä sivua ei ole vielä kirjoitettu kielelläsi. Luet englanninkielistä versiota.",
    "sample": "Esimerkki",
    "checking": "Tarkistetaan",
    "codeForm": {
      "label": "Raporttikoodi",
      "placeholder": "7KQ4 M2XD",
      "submit": "Avaa raportti"
    },
    "inclVat": "sis. ALV"
  },
  "nav": {
    "jobseekers": "CV-sinetti",
    "jobs": "Työpaikat",
    "platform": "Rekrytointialusta",
    "recruitment": "Rekrytointi",
    "pricing": "Hinnat",
    "trust": "Miten tarkistamme",
    "checkCode": "Tarkista raporttikoodi",
    "menus": [
      {
        "label": "Työnhakijat",
        "intro": {
          "title": "CV-sinetti",
          "text": "CV:si jokainen rivi tarkistettu. Yksi koodi kaikille työnantajille.",
          "path": "/cv-seal/"
        },
        "links": [
          [
            "Ammattilaisille",
            "/cv-seal/professionals/",
            "Anna taustasi puhua ennen haastattelua"
          ],
          [
            "Kansainvälisille osaajille",
            "/cv-seal/international/",
            "Tee ulkomailla hankitusta kokemuksesta helppo luottaa"
          ],
          [
            "Vastavalmistuneille",
            "/cv-seal/graduates/",
            "Tutkintosi ja harjoittelusi vahvistettuina"
          ],
          [
            "Työpaikat",
            "/jobs/",
            "Hae yhdellä tilillä"
          ]
        ]
      },
      {
        "label": "Yritykset",
        "intro": {
          "title": "Rekrytointialusta",
          "text": "Maksuton käyttää. Maksat vain, kun palkkaat.",
          "path": "/platform/"
        },
        "links": [
          [
            "Toimistoille",
            "/platform/agencies/",
            "Tarkistetut listat ja asiakasportaali"
          ],
          [
            "Rekrytointi ja suorahaku",
            "/recruitment/",
            "Me löydämme ihmiset ja tarkistamme heidän CV:nsä"
          ],
          [
            "PulsAnalys-profiilit",
            "/pulsanalys/",
            "Mitä tehtävä vaatii ja miten hakija työskentelee"
          ],
          [
            "Hinnat",
            "/pricing/",
            "Selkeät hinnat, kokonaan näkyvillä"
          ],
          [
            "Tarkista raporttikoodi",
            "/verify/",
            "Katso raportti, jonka hakija on jakanut kanssasi"
          ]
        ]
      },
      {
        "label": "Luottamus",
        "intro": {
          "title": "Miten tarkistamme",
          "text": "Mitä Vahvistettu tarkoittaa ja mitä ei.",
          "path": "/trust/"
        },
        "links": [
          [
            "Näyttöstandardi",
            "/trust/#evidence",
            "Mitä hyväksymme näytöksi"
          ],
          [
            "Miten käytämme tekoälyä",
            "/trust/#ai",
            "Ohjelmisto ehdottaa, ihmiset päättävät"
          ],
          [
            "Yksityisyys ja tietosi",
            "/trust/#privacy",
            "Säilytetään EU:ssa, poistetaan ajallaan"
          ],
          [
            "Saavutettavuus",
            "/trust/#accessibility",
            "Rakennettu WCAG 2.2 AA -tason mukaan"
          ]
        ]
      }
    ],
    "about": "Meistä"
  },
  "footer": {
    "tagline": "Vahvistettua osaamista. Luotettavaa rekrytointia.",
    "groups": [
      {
        "title": "Työnhakijat",
        "links": [
          [
            "CV-sinetti",
            "/cv-seal/"
          ],
          [
            "Ammattilaisille",
            "/cv-seal/professionals/"
          ],
          [
            "Kansainvälisille osaajille",
            "/cv-seal/international/"
          ],
          [
            "Vastavalmistuneille",
            "/cv-seal/graduates/"
          ],
          [
            "Työpaikat",
            "/jobs/"
          ]
        ]
      },
      {
        "title": "Yritykset",
        "links": [
          [
            "Rekrytointialusta",
            "/platform/"
          ],
          [
            "Toimistoille",
            "/platform/agencies/"
          ],
          [
            "Rekrytointi ja suorahaku",
            "/recruitment/"
          ],
          [
            "PulsAnalys-profiilit",
            "/pulsanalys/"
          ],
          [
            "Hinnat",
            "/pricing/"
          ],
          [
            "Tarkista raporttikoodi",
            "/verify/"
          ]
        ]
      },
      {
        "title": "Three Eyes",
        "links": [
          [
            "Meistä",
            "/about/"
          ],
          [
            "Miten tarkistamme",
            "/trust/"
          ],
          [
            "Resurssit",
            "/resources/"
          ],
          [
            "Yhteystiedot",
            "/about/#contact"
          ]
        ]
      },
      {
        "title": "Juridiset tiedot",
        "links": [
          [
            "Tietosuojaseloste",
            "/legal/privacy/"
          ],
          [
            "Käyttöehdot",
            "/legal/terms/"
          ],
          [
            "Evästeet",
            "/legal/cookies/"
          ],
          [
            "Saavutettavuus",
            "/trust/#accessibility"
          ]
        ]
      }
    ],
    "company": "[REAL DATA NEEDED: registered company name, org. no., address]",
    "dataNote": "Tietosi säilytetään EU:ssa."
  },
  "home": {
    "title": "Three Eyes · CV-tarkistus, rekrytointialusta ja rekrytointi",
    "hero": {
      "heading": "Rekrytointia vahvistettujen tietojen pohjalta.",
      "label": "Three Eyes · Pohjoismaat, Baltia ja Puola",
      "lead": "Three Eyes on riippumaton ihmisten yritys, joka työskentelee työnantajien ja työnhakijoiden puolesta. Tarkistamme CV:itä, tarjoamme rekrytointiohjelmiston HR-osastoille, rekrytoimme yritysten puolesta ja tarjoamme PulsAnalys-rekrytointiprofiileja. Ohjelmisto auttaa lukemisessa. Ihmiset tekevät jokaisen päätöksen.",
      "servicesLabel": "Palvelumme",
      "primary": "Tarkista CV:ni",
      "secondary": "Rekrytointialusta",
      "links": [
        [
          "CV-sinetti työnhakijoille",
          "/cv-seal/"
        ],
        [
          "Rekrytointialusta yrityksille",
          "/platform/"
        ]
      ]
    },
    "report": {
      "caption": "Ote CV-sinettiraportista tarkastajan muistiinpanoineen. Esimerkkitiedot.",
      "title": "CV-sinettiraportti",
      "candidate": "Esimerkkihakija",
      "code": "Report code 7KQ4 M2XD · valid until Oct 2029",
      "lines": [
        {
          "item": "DI, tuotantotalous",
          "sub": "2015–2017",
          "verified": true,
          "note": "Vahvistettu yliopiston opintohallinnosta",
          "date": "12.10.2026"
        },
        {
          "item": "Logistiikka-analyytikko",
          "sub": "Example Logistics AB · 2019–2023",
          "verified": true,
          "note": "Vahvistettu entisen työnantajan HR:ltä. Toisen tarkastajan arvio.",
          "date": "13.10.2026"
        },
        {
          "item": "Ruotsi, ammatillinen taso",
          "sub": "Kielitodistus",
          "verified": true,
          "note": "Todistus tarkistettu myöntäjältä",
          "date": "13.10.2026"
        },
        {
          "item": "Projektipäällikkö, varastojärjestelmä",
          "sub": "2021–2022",
          "verified": false,
          "note": "Työnantaja ei vastannut määräaikaan mennessä",
          "date": "14.10.2026"
        }
      ],
      "summary": "3/4 riviä vahvistettu",
      "signed": "Tarkastajan hyväksymä"
    },
    "people": {
      "label": "Kuka työn tekee",
      "heading": "Jokaisen tarkistuksen takana on nimi.",
      "lead": "Three Eyes on ihmisten yritys. Tarkastajamme soittavat rekistereihin, oppilaitoksiin ja entisille esihenkilöille. Rekrytoijamme karsivat ja haastattelevat ehdottamansa henkilöt. Kun raportti annetaan, nimetty tarkastaja on allekirjoittanut sen.",
      "text": [
        "Käytämme tekoälyä, kun se säästää tunteja harkinnasta tinkimättä. Se jakaa CV:n erillisiksi riveiksi ja osoittaa väitteet, jotka vaativat tarkempaa tarkastelua. Se ei koskaan merkitse riviä vahvistetuksi eikä hylkää hakijaa. Ne päätökset jäävät ihmiselle.",
        "Rekrytointi ratkaisee, missä joku viettää työpäivänsä. Se ansaitsee ihmisiä, jotka kuuntelevat tarkasti ja tarttuvat puhelimeen, kun asiakirja ei riitä. Tämän työn olemme valinneet, ja teemme sen itse."
      ],
      "rows": [
        [
          "Kuka vahvistaa rivin",
          "Three Eyesin tarkastaja, lähteen kanssa"
        ],
        [
          "Pelkästään puhelimitse vahvistettu rivi",
          "Toisen tarkastajan arvioima"
        ],
        [
          "Kuka kokoaa listan",
          "Rekrytoija, joka on arvioinut jokaisen hakijan"
        ],
        [
          "Mitä tekoäly tekee",
          "Lukee ja lajittelee. Ihminen päättää"
        ]
      ]
    },
    "statement": {
      "label": "Mikä niitä yhdistää",
      "text": "Yksi standardi jokaisen palvelun takana. Tarkistamme CV:n tiedot ihmisiltä, jotka voivat vahvistaa ne, ja säilytämme näytön.",
      "marks": [
        "standardi",
        "näytön."
      ]
    },
    "pillars": {
      "label": "Palvelumme",
      "detailHeading": "Miten kukin palvelu toimii",
      "caption": "Esimerkkitiedot.",
      "items": [
        {
          "who": "Työnhakijoille",
          "name": "CV-tarkistus",
          "short": "Vahvistamme CV:n jokaisen rivin sen lähteestä.",
          "text": "CV:n jokainen rivi vahvistettuna lähteestään. Yksi raporttikoodi jaettavaksi kenelle tahansa työnantajalle.",
          "link": "Tietoa CV-sinetistä",
          "path": "/cv-seal/",
          "doc": {
            "title": "CV-sinettiraportti",
            "rows": [
              [
                "DI, tuotantotalous",
                "Vahvistettu",
                true
              ],
              [
                "Logistiikka-analyytikko",
                "Vahvistettu",
                true
              ],
              [
                "Projektipäällikkö",
                "Ei vahvistettu",
                false
              ]
            ]
          }
        },
        {
          "who": "HR-tiimeille",
          "name": "Rekrytointialusta",
          "short": "Ohjelmisto HR-osastoille, jotka hoitavat rekrytointinsa itse.",
          "text": "Työpaikat, hakijat, haastattelut ja tarjoukset yhdessä järjestelmässä, tarkistukset sisäänrakennettuina. Ei maksua ennen kuin palkkaat.",
          "link": "Tietoa rekrytointialustasta",
          "path": "/platform/",
          "doc": {
            "title": "Logistiikka-analyytikko · lista",
            "rows": [
              [
                "Hakija A",
                "5/5 vahvistettu",
                true
              ],
              [
                "Hakija B",
                "4/5 vahvistettu",
                false
              ],
              [
                "Hakija C",
                "Tarkistetaan",
                false
              ]
            ]
          }
        },
        {
          "who": "Rekrytoiville esihenkilöille",
          "name": "Rekrytointi",
          "short": "Etsimme, arvioimme ja esittelemme hakijat puolestasi.",
          "text": "Rekrytoijamme hakevat, karsivat ja haastattelevat puolestasi. Jokainen listasi CV tulee tarkistettuna.",
          "link": "Tietoa rekrytointipalvelustamme",
          "path": "/recruitment/",
          "doc": {
            "title": "Haku · Logistiikkapäällikkö",
            "rows": [
              [
                "Toimeksianto ja profiili",
                "Sovittu",
                false
              ],
              [
                "Haku ja haastattelut",
                "Valmis",
                false
              ],
              [
                "Lista, CV:t tarkistettu",
                "Lähetetty",
                true
              ]
            ]
          }
        },
        {
          "who": "Rekrytointitiimeille",
          "name": "PulsAnalys-profiilit",
          "short": "Vertaa, mitä tehtävä vaatii ja miten hakija työskentelee.",
          "text": "Rekrytointiprofiilit kumppaniltamme PulsAnalysilta DISC-mallin pohjalta. Tiimisi kuvaa tehtävän, hakijat vastaavat kyselyyn, ja näitä kahta verrataan.",
          "link": "Tietoa PulsAnalys-profiileista",
          "path": "/pulsanalys/",
          "doc": {
            "title": "Työmaapäällikkö · tehtäväprofiili",
            "rows": [
              [
                "Tiimin vastaukset",
                "6/6",
                true
              ],
              [
                "Vaatimusprofiili",
                "Valmis",
                true
              ],
              [
                "Hakija A, henkilöprofiili",
                "Verrattu",
                false
              ]
            ]
          }
        }
      ]
    },
    "apart": {
      "label": "Mikä meidät erottaa",
      "heading": "Mitä CV kertoo ja miten ihminen työskentelee.",
      "lead": "Useimmissa rekrytoinneissa verrataan CV:itä. Me tuomme päättäjien eteen kaksi asiaa lisää: jokainen väite tarkistettuna lähteestään sekä PulsAnalys-profiilin, joka vertaa hakijaa siihen, mitä tiimi sanoo tehtävän vaativan.",
      "text": "Tukholmalainen PulsAnalys AB tekee DISC-pohjaisia profiileja henkilöille, tiimeille ja rekrytointiin. Sen rekrytointiprofiili on osa omaa rekrytointiamme, ja rekrytointialustamme yritykset voivat tilata sen mihin tahansa työpaikkaan.",
      "rows": [
        [
          "Mitä CV kertoo",
          "Tarkastaja tarkistanut lähteestä"
        ],
        [
          "Mitä tehtävä vaatii",
          "PulsAnalys-rekrytointiprofiili tiimin vastauksista"
        ],
        [
          "Miten hakija työskentelee",
          "PulsAnalys-henkilöprofiili"
        ],
        [
          "Kuka päättää",
          "Rekrytointitiimisi, kaikki kolme edessään"
        ]
      ],
      "link": "Tietoa PulsAnalys-profiileista"
    },
    "sees": {
      "heading": "Sama raportti, missä tahansa kohtaat hakijan",
      "text": "Raportti listaa CV:n jokaisen rivin, sen tilan ja tarkastajan muistiinpanon. Työnhakijat jakavat sen koodilla, HR-tiimit näkevät sen alustalla, ja se tulee jokaisen rekrytoijiemme lähettämän listan mukana.",
      "link": "Miten tarkistamme"
    },
    "recruitmentFacts": {
      "heading": "Rekrytointi",
      "text": "Yrityksille, jotka haluavat meidän löytävän ihmiset ja hoitavan prosessin.",
      "rows": [
        [
          "Hinnoittelumallit",
          "Retainer, onnistumispalkkio tai kiinteä hinta"
        ],
        [
          "Lista",
          "Jokainen CV tarkistettu ennen kuin näet sen"
        ],
        [
          "Markkinat",
          "Pohjoismaat, Baltia ja Puola"
        ]
      ],
      "link": "Tietoa rekrytointipalvelustamme"
    },
    "services": [
      {
        "who": "Työnhakijoille",
        "name": "CV-sinetti",
        "text": "Tarkistuta CV:si kerran ja jaa yksi raporttikoodi kenelle tahansa työnantajalle.",
        "path": "/cv-seal/"
      },
      {
        "who": "Työnantajille",
        "name": "Rekrytointialusta",
        "text": "Julkaise työpaikkoja, käy läpi hakijoita ja näe, mitkä väitteet on vahvistettu. Ei maksua ennen kuin palkkaat.",
        "path": "/platform/"
      },
      {
        "who": "Rekrytoiville esihenkilöille",
        "name": "Rekrytointi",
        "text": "Hoidamme haun kanssasi, ja jokainen listan CV tulee tarkistettuna.",
        "path": "/recruitment/"
      },
      {
        "who": "Rekrytointitiimeille",
        "name": "PulsAnalys-profiilit",
        "text": "Vertaa, mitä tehtävä vaatii ja miten kukin hakija työskentelee, rekrytoinnissamme tai alustalla.",
        "path": "/pulsanalys/"
      }
    ],
    "routes": [
      {
        "title": "Työnhakijat",
        "text": "Tarkistuta CV:si kerran ja jaa raportti työnantajille henkilökohtaisella koodilla.",
        "link": [
          "Tietoa CV-sinetistä",
          "/cv-seal/"
        ]
      },
      {
        "title": "Yritykset",
        "text": "Rekrytointialusta, johon tarkistus on rakennettu sisään. Sen käyttö on maksutonta. Maksat palkkiota, kun palkkaat.",
        "link": [
          "Tietoa rekrytointialustasta",
          "/platform/"
        ]
      },
      {
        "title": "Työnantajat, joilla on koodi",
        "text": "Syötä hakijan antama koodi avataksesi hänen raporttinsa.",
        "inputLabel": "Raporttikoodi",
        "placeholder": "7KQ4 M2XD",
        "submit": "Avaa raportti"
      }
    ],
    "how": {
      "heading": "Kolme tarkistusta jokaiselle riville",
      "intro": "Rivi merkitään Vahvistettu vasta, kun lähde on vahvistanut sen ja näyttö on tallessa.",
      "steps": [
        {
          "title": "Julkiset rekisterit",
          "text": "Listaamme CV:n jokaisen väitteen ja etsimme sitä julkisista lähteistä, kuten kauppa- ja tutkintorekistereistä."
        },
        {
          "title": "Hakijan asiakirjat",
          "text": "Kun rekisterit eivät riitä, pyydämme hakijalta asiakirjoja tai yhteyshenkilöä lähteessä."
        },
        {
          "title": "Tarkastajan vahvistus",
          "text": "Tarkastaja ottaa yhteyttä yliopistoon, työnantajaan tai myöntäjään, kirjaa, mitä he vahvistivat, ja allekirjoittaa raportin."
        }
      ],
      "note": "Rivi, jota emme voi vahvistaa, merkitään Ei vahvistettu, ja syy kerrotaan."
    },
    "meaning": {
      "heading": "Mitä Vahvistettu tarkoittaa",
      "text": "Vahvistettu tarkoittaa, että vahvistimme väitteen lähteestä ja säilytämme näytön. Se ei ole arvio henkilöstä eikä takuu.",
      "source": "Tarkistusstandardistamme",
      "link": "Tarkistusstandardimme"
    },
    "seal": {
      "heading": "CV-tarkistus",
      "text": "Työnhakijoille, jotka haluavat työnantajien näkevän tarkistetun taustan.",
      "rows": [
        [
          "Hinta",
          "1 490 SEK sis. ALV"
        ],
        [
          "Voimassa",
          "36 kuukautta"
        ],
        [
          "Valmis",
          "10 arkipäivää viimeisestä vastauksestasi"
        ],
        [
          "Raportti päivitetystä CV:stä",
          "690 SEK"
        ],
        [
          "Raportin kielet",
          "CV:si kieli ja englanti"
        ]
      ],
      "link": "Tietoa CV-sinetistä"
    },
    "pulsFacts": {
      "heading": "PulsAnalys-profiilit",
      "text": "Rekrytointitiimeille, jotka haluavat verrata tehtävää ja hakijaa.",
      "rows": [
        [
          "Perustuu",
          "DISC, PulsAnalys AB, Tukholma"
        ],
        [
          "Tilataan",
          "Rekrytoinnissamme tai alustalla"
        ],
        [
          "Hinta",
          "PulsAnalysin määrittämä, näytetään ennen tilausta"
        ]
      ],
      "link": "Tietoa PulsAnalys-profiileista"
    },
    "companies": {
      "heading": "Rekrytointialusta",
      "text": "HR-tiimeille, jotka hoitavat rekrytointinsa itse, tarkistus jokaisessa vaiheessa.",
      "rows": [
        [
          "Hinta",
          "Ei maksua ennen kuin palkkaat"
        ],
        [
          "Maksuton kokeilu",
          "Kolme kuukautta, ei korttia"
        ],
        [
          "Tiedot",
          "Säilytetään EU:ssa"
        ],
        [
          "Tekoäly",
          "Oma mallisi tai ei mitään"
        ]
      ],
      "link": "Tietoa rekrytointialustasta"
    }
  }
};
