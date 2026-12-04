import type { Copy } from "./en";

/**
 * pl copy, written from the English on 2026-12-04.
 * Waiting for a native copywriter's review before launch (decision log, Q37 revised).
 * Generated from the English structure: paths, ids and links stay as in en.ts.
 */
export const pl: Copy = {
  "cvSeal": {
    "toc": {
      "label": "Na tej stronie",
      "links": [
        [
          "Dla kogo",
          "#for"
        ],
        [
          "Co sprawdzamy",
          "#checked"
        ],
        [
          "Jak to działa",
          "#process"
        ],
        [
          "Cena",
          "#price"
        ],
        [
          "Twoja kontrola",
          "#control"
        ],
        [
          "Jeśli pozycji nie da się potwierdzić",
          "#not-confirmed"
        ],
        [
          "Pytania",
          "#faq"
        ]
      ]
    },
    "tabs": [
      {
        "label": "Wykształcenie",
        "example": "Mgr inż. zarządzania i inżynierii produkcji, 2017",
        "method": "Potwierdzone w dziale nauczania uczelni",
        "evidence": "Wyciąg z rejestru dyplomów w aktach",
        "time": "Zwykle najszybsza pozycja do potwierdzenia"
      },
      {
        "label": "Praca",
        "example": "Analityk logistyki, 2019–2023",
        "method": "Potwierdzone w dziale HR byłego pracodawcy",
        "evidence": "Rejestr rozmów, przegląd drugiego weryfikatora",
        "time": "Zależy od tego, jak szybko odpowie pracodawca"
      },
      {
        "label": "Języki",
        "example": "Szwedzki, poziom zawodowy",
        "method": "Certyfikat sprawdzony u wystawcy",
        "evidence": "Kopia certyfikatu w aktach",
        "time": "Szybko, gdy prześlesz certyfikat"
      },
      {
        "label": "Certyfikaty",
        "example": "PRINCE2 Practitioner",
        "method": "Sprawdzone w publicznym rejestrze wystawcy",
        "evidence": "Wpis w rejestrze w aktach",
        "time": "Zwykle potwierdzane online"
      }
    ],
    "tabsLabels": {
      "item": "W Twoim CV",
      "method": "Jak to sprawdzamy",
      "evidence": "Dowody, które przechowujemy",
      "time": "Czas"
    },
    "illustration": "Ilustracja. Przed startem zastąpi ją prawdziwy, zanonimizowany raport.",
    "activity": {
      "title": "Kto otworzył Twój raport",
      "rows": [
        [
          "Firma A",
          "Otwarto dziś, 9:42"
        ],
        [
          "Firma B",
          "Otwarto w poniedziałek, 14:10"
        ]
      ],
      "regenerate": "Nowy kod"
    },
    "message": {
      "from": "Three Eyes",
      "text": "Nie udało się nam jeszcze tego potwierdzić. Oto czego od Ciebie potrzebujemy.",
      "line": "Kierownik projektu, system magazynowy",
      "actions": [
        "Dodaj osobę kontaktową",
        "Prześlij dokument",
        "Usuń pozycję"
      ]
    },
    "title": "Pieczęć CV · Three Eyes",
    "description": "Zleć Three Eyes sprawdzenie każdej pozycji w Twoim CV i udostępnij wynik pracodawcom za pomocą jednego kodu. 1490 SEK z VAT, ważna 36 miesięcy.",
    "hero": {
      "label": "Dla kandydatów",
      "heading": "Pieczęć CV",
      "lead": "Potwierdzamy Twoje wykształcenie, zatrudnienie, języki i certyfikaty u ludzi i w rejestrach, które za nimi stoją. Pracodawca wpisuje Twój kod i widzi, co zostało potwierdzone, w jaki sposób i kiedy.",
      "cta": {
        "label": "Zweryfikuj moje CV",
        "path": "/login/?next=seal"
      },
      "secondary": {
        "label": "Zobacz przykładowy raport",
        "path": "/cv-seal/#sample"
      }
    },
    "statement": {
      "label": "Czym jest pieczęć",
      "text": "Twoje CV, sprawdzone pozycja po pozycji u szkół, pracodawców i wystawców, którzy za nim stoją. Jeden kod pozwala pracodawcy zobaczyć, co zostało potwierdzone.",
      "marks": [
        "sprawdzone",
        "kod"
      ]
    },
    "audiences": {
      "label": "Dla kogo",
      "items": [
        {
          "title": "Doświadczeni specjaliści",
          "text": "Na stanowiska kierownicze i wymagające zaufania, gdzie pracodawcy dokładnie sprawdzają referencje.",
          "path": "/cv-seal/professionals/"
        },
        {
          "title": "Talenty z zagranicy",
          "text": "Dla osób, których dyplom lub pracodawcy są w innym kraju niż ten, w którym szukają pracy.",
          "path": "/cv-seal/international/"
        },
        {
          "title": "Absolwenci",
          "text": "Na pierwszą pracę, z potwierdzonym dyplomem, praktykami i językami.",
          "path": "/cv-seal/graduates/"
        }
      ]
    },
    "checked": {
      "label": "Co sprawdzamy",
      "heading": "Co sprawdzamy",
      "intro": "Każda pozycja w Twoim raporcie jest oznaczona jako Zweryfikowane albo Niezweryfikowane. Nie ma nic pomiędzy, a dla każdej zweryfikowanej pozycji dowody są w aktach.",
      "rows": [
        [
          "Stopnie i dyplomy",
          "Potwierdzane w szkole lub w krajowym rejestrze"
        ],
        [
          "Zatrudnienie i daty",
          "Potwierdzane u pracodawcy lub na podstawie przekazanych przez Ciebie dokumentów płacowych lub umów"
        ],
        [
          "Stanowiska i zakres obowiązków",
          "Potwierdzane u wskazanego przez Ciebie byłego przełożonego lub osoby z HR"
        ],
        [
          "Języki",
          "Certyfikat w aktach lub wynik testu od uznanego organizatora"
        ],
        [
          "Certyfikaty i licencje",
          "Potwierdzane u wystawcy lub w publicznym rejestrze"
        ],
        [
          "Profile publiczne i obecność w internecie",
          "Porównywane z tym, co jest w Twoim CV"
        ]
      ],
      "note": "Nie sprawdzamy rejestru karnego. Jeśli taki dokument zostanie przesłany, usuwamy go."
    },
    "sample": {
      "label": "Przykładowy raport",
      "heading": "Co widzi pracodawca",
      "text": "Strona tytułowa z Twoim kodem i kodem QR, podsumowanie, a potem każda pozycja Twojego CV ze statusem, sposobem sprawdzenia i datą. Raport jest w języku Twojego CV, a wersja angielska jest bezpłatna.",
      "placeholder": "[REAL DATA NEEDED: anonymised sample report from a real case, approved by the candidate]"
    },
    "process": {
      "label": "Jak to działa",
      "heading": "Jak to działa",
      "steps": [
        {
          "title": "Załóż konto i prześlij CV",
          "text": "PDF, Word albo zdjęcie. Sprawdzasz, co odczytaliśmy, i poprawiasz to, co odczytaliśmy błędnie."
        },
        {
          "title": "Zapłać raz",
          "text": "Kartą lub lokalną metodą płatności. Weryfikacja zaczyna się od razu."
        },
        {
          "title": "Odpowiedz na nasze pytania",
          "text": "Prosimy o dokumenty i kontakty, których nie znajdziemy sami. Odpowiadasz na swoim koncie."
        },
        {
          "title": "Odbierz raport i kod",
          "text": "W ciągu 10 dni roboczych od Twojej ostatniej odpowiedzi. Udostępnij kod wybranym przez siebie pracodawcom."
        }
      ]
    },
    "price": {
      "label": "Cena",
      "amount": "1490 SEK",
      "note": "Jedna płatność, z VAT. Cena w Twojej walucie jest widoczna przy płatności.",
      "rows": [
        [
          "Ważna przez",
          "36 miesięcy"
        ],
        [
          "Raport dla zaktualizowanego CV",
          "690 SEK"
        ],
        [
          "Nowy kod, więc stare linki przestają działać",
          "Najwyżej raz w miesiącu"
        ],
        [
          "Weryfikacja przez e-ID",
          "Opcjonalnie"
        ]
      ]
    },
    "control": {
      "label": "Twoja kontrola",
      "heading": "Twoja kontrola",
      "points": [
        "Pracodawca potrzebuje Twojego kodu i musi się zalogować, aby otworzyć raport.",
        "Widzisz, które firmy go otworzyły i kiedy.",
        "Pracodawcy mogą przeglądać raport, ale nie mogą go pobrać.",
        "Wygeneruj nowy kod w dowolnym momencie, raz w miesiącu.",
        "Usuń konto i swoje dane, kiedy chcesz."
      ]
    },
    "notConfirmed": {
      "label": "Jeśli pozycji nie da się potwierdzić",
      "heading": "Jeśli pozycji nie da się potwierdzić",
      "text": "Jeśli źródło nie odpowiada lub podaje coś innego niż Twoje CV, pytamy Cię, zanim cokolwiek zostanie opublikowane. Możesz poprawić pozycję albo usunąć ją z raportu. Pozycje, których nie udało się potwierdzić, są oznaczane jako Niezweryfikowane i nigdy nie są ukrywane."
    },
    "faq": {
      "heading": "Pytania",
      "items": [
        {
          "q": "Czy mogę otrzymać zwrot pieniędzy?",
          "a": "Weryfikacja zaczyna się zaraz po zapłacie, na co wyrażasz zgodę przy płatności. [LAWYER: final wording on withdrawal and refunds under Directive 2011/83/EU art. 14(3)]"
        },
        {
          "q": "Co oznacza Zweryfikowane?",
          "a": "Oznacza, że potwierdziliśmy pozycję u źródła i przechowujemy dowody. Nie jest to gwarancja dotycząca Ciebie jako osoby ani pracownika. Więcej na naszej stronie o tym, jak weryfikujemy."
        },
        {
          "q": "Kto widzi moje dane?",
          "a": "Nasi weryfikatorzy, gdy pracują nad Twoją sprawą, oraz pracodawcy, którym przekażesz kod. Twoje dane są przechowywane w UE."
        },
        {
          "q": "Czy potrzebuję e-ID?",
          "a": "Nie. Logowanie przez e-ID jest opcjonalne. Jeśli z niego skorzystasz, raport pokaże, że Twoja tożsamość została potwierdzona."
        },
        {
          "q": "Co jeśli mój były pracodawca już nie istnieje?",
          "a": "Szukamy innych dowodów, takich jak publiczne dane firm albo przekazane przez Ciebie umowy i odcinki wypłat. Jeśli nie możemy potwierdzić pozycji, oznaczamy ją jako Niezweryfikowane i wyjaśniamy dlaczego."
        }
      ]
    },
    "cta": {
      "heading": "Zacznij od swojego CV",
      "text": "Załóż konto, prześlij CV i zapłać. Weryfikacja zaczyna się od razu.",
      "button": {
        "label": "Zweryfikuj moje CV",
        "path": "/login/?next=seal"
      }
    }
  },
  "sealAudiences": {
    "professionals": {
      "title": "Pieczęć CV dla specjalistów · Three Eyes",
      "label": "Pieczęć CV dla doświadczonych specjalistów",
      "heading": "Niech Twoje doświadczenie przemówi jeszcze przed rozmową.",
      "lead": "Stanowiska kierownicze i wymagające zaufania często oznaczają tygodnie sprawdzania referencji. Z pieczęcią CV pracodawca widzi Twoje potwierdzone doświadczenie już w dniu aplikacji.",
      "points": [
        [
          "Każdy pracodawca i data potwierdzone",
          "Także firmy, które od tego czasu połączyły się z innymi lub zostały zamknięte, o ile pozwalają na to dane."
        ],
        [
          "Obowiązki, nie tylko stanowiska",
          "Potwierdzamy, czym się zajmowałeś, u wskazanego przez Ciebie byłego przełożonego lub osoby z HR."
        ],
        [
          "Korzystaj przez 36 miesięcy",
          "Jeden raport do każdej aplikacji. Zaktualizuj go za 690 SEK, gdy zmieni się Twoje CV."
        ]
      ],
      "faq": [
        {
          "q": "Czy skontaktujecie się z moim obecnym pracodawcą?",
          "a": "Tylko jeśli wskażesz go jako kontakt i się na to zgodzisz. To Ty decydujesz, z których kontaktów korzystamy."
        },
        {
          "q": "Ile to trwa?",
          "a": "10 dni roboczych od Twojej ostatniej odpowiedzi."
        }
      ]
    },
    "international": {
      "title": "Pieczęć CV dla talentów z zagranicy · Three Eyes",
      "label": "Pieczęć CV dla talentów z zagranicy",
      "heading": "Spraw, by Twoje doświadczenie z zagranicy budziło zaufanie.",
      "lead": "Pracodawcy w krajach nordyckich, krajach bałtyckich i Polsce często nie potrafią ocenić dyplomu ani pracodawcy z innego kraju. Potwierdzamy je u źródła i pokazujemy dowody.",
      "points": [
        [
          "Zagraniczne dyplomy",
          "Potwierdzane na uczelni lub w krajowym rejestrze kraju, w którym studiowałeś."
        ],
        [
          "Pracodawcy za granicą",
          "Kontaktujemy się w ich języku, gdzie to możliwe, i potwierdzamy daty oraz stanowisko."
        ],
        [
          "Raport w języku Twojego CV i po angielsku",
          "Aby mogli go przeczytać pracodawcy na wszystkich dziewięciu naszych rynkach."
        ]
      ],
      "faq": [
        {
          "q": "Które kraje możecie sprawdzić?",
          "a": "[REAL DATA NEEDED: list of countries and source types the verification team can cover at launch, with typical turnaround]"
        },
        {
          "q": "Czy to trwa dłużej?",
          "a": "Może, bo niektóre źródła odpowiadają powoli. Informujemy, które pozycje wciąż czekają i dlaczego."
        }
      ]
    },
    "graduates": {
      "title": "Pieczęć CV dla absolwentów · Three Eyes",
      "label": "Pieczęć CV dla absolwentów",
      "heading": "Twoja pierwsza praca, z dyplomem już potwierdzonym.",
      "lead": "Gdy CV jest krótkie, liczy się każda pozycja. Potwierdzamy Twój dyplom, praktyki, prace dorywcze i języki, aby pracodawcy mogli im zaufać bez zastrzeżeń.",
      "points": [
        [
          "Dyplom i oceny",
          "Potwierdzane w Twojej szkole lub w krajowym rejestrze."
        ],
        [
          "Praktyki i prace dorywcze",
          "Potwierdzane u pracodawcy lub wskazanego przez Ciebie opiekuna."
        ],
        [
          "Języki",
          "Na podstawie Twoich certyfikatów lub uznanego testu."
        ]
      ],
      "faq": [
        {
          "q": "Czy jest cena dla studentów?",
          "a": "[REAL DATA NEEDED: decision on student pricing]"
        },
        {
          "q": "Czy mogę dodać pracę dyplomową lub projekty?",
          "a": "Tak, o ile istnieje źródło, które możemy sprawdzić, na przykład repozytorium publikacji uczelni."
        }
      ]
    },
    "shared": {
      "back": "Wszystko o pieczęci CV",
      "pointsLabel": "Co pieczęć robi dla Ciebie",
      "cta": {
        "label": "Zweryfikuj moje CV",
        "path": "/login/?next=seal"
      },
      "priceLine": "1490 SEK z VAT · ważna 36 miesięcy"
    }
  },
  "platform": {
    "title": "Platforma rekrutacyjna · Three Eyes",
    "description": "Bezpłatna platforma rekrutacyjna z wbudowaną weryfikacją CV. Publikuj oferty, prowadź stronę kariery i zatrudniaj na podstawie potwierdzonych faktów. Płacisz tylko wtedy, gdy zatrudniasz.",
    "hero": {
      "label": "Platforma rekrutacyjna",
      "heading": "Zatrudniaj na podstawie faktów, które możesz sprawdzić.",
      "lead": "Oferty pracy, strona kariery, kandydaci, rozmowy i oferty w jednym miejscu, z weryfikacją na każdym etapie. Bezpłatna w użyciu. Płacisz tylko wtedy, gdy zatrudniasz.",
      "cta": {
        "label": "Zacznij za darmo",
        "path": "/platform/#start"
      },
      "secondary": {
        "label": "Zobacz demo",
        "path": "/platform/demo/"
      },
      "note": "Trzy miesiące za darmo. Bez karty."
    },
    "sample": {
      "role": "Analityk logistyki",
      "meta": "Göteborg · 4 na krótkiej liście · termin 30 lis",
      "columns": [
        "Kandydat",
        "Etap",
        "Zweryfikowane pozycje"
      ],
      "rows": [
        [
          "Kandydat A",
          "Rozmowa",
          "5 z 5",
          true
        ],
        [
          "Kandydat B",
          "Rozmowa",
          "4 z 5",
          false
        ],
        [
          "Kandydat C",
          "Selekcja",
          "6 z 6",
          true
        ],
        [
          "Kandydat D",
          "Selekcja",
          "W trakcie sprawdzania",
          false
        ]
      ],
      "caption": "Krótka lista na platformie rekrutacyjnej. Dane przykładowe."
    },
    "problem": {
      "label": "Problem",
      "heading": "Większość CV nigdy nie jest sprawdzana.",
      "text": "Sprawdzanie informacji wymaga czasu, więc często odbywa się późno albo wcale. Do tego czasu na rozmowy poświęcono już wiele godzin. [REAL DATA NEEDED: sourced figure on CV discrepancies in our markets, with citation]"
    },
    "overview": {
      "label": "Co zawiera",
      "heading": "Wszystko, czego potrzebujesz do rekrutacji, w jednym miejscu",
      "modules": [
        [
          "Oferty pracy i strona kariery",
          "Publikuj oferty na własnej stronie kariery, przez link, w widżecie na swojej stronie internetowej i na tablicy ofert Three Eyes."
        ],
        [
          "Profile kandydatów",
          "CV są odczytywane do uporządkowanych profili. Twój zespół je sprawdza i poprawia."
        ],
        [
          "360° due diligence",
          "Raport o każdym kandydacie z publicznych źródeł: sprawdzone każde stwierdzenie z CV, szerszy profil publiczny i link do każdego źródła."
        ],
        [
          "Proces rekrutacji",
          "Prowadź kandydatów od aplikacji do zatrudnienia, przez etapy, które możesz dostosować."
        ],
        [
          "Rozmowy",
          "Linki do rezerwacji, scenariusze rozmów i karty oceny."
        ],
        [
          "Oferty",
          "Szablony ofert, akceptacje i podpis elektroniczny."
        ],
        [
          "Baza talentów",
          "Zachowaj kandydatów, którzy się na to zgodzą, i otrzymuj przypomnienia, zanim ich dane trzeba będzie usunąć."
        ]
      ]
    },
    "verification": {
      "label": "Weryfikacja w rekrutacji",
      "heading": "Zobacz, co jest potwierdzone, zanim umówisz rozmowę.",
      "points": [
        "Każdy profil kandydata pokazuje, które pozycje CV zostały potwierdzone online, a które wymagają dokładniejszego sprawdzenia.",
        "Przygotuj raport 360° due diligence dla dowolnego kandydata: kariera, firmy i funkcje w zarządach, publikacje, wiadomości i obecność w internecie, każde ustalenie z linkami do źródeł.",
        "Wyślij pytanie wyjaśniające jednym kliknięciem. Kandydat odpowiada na swoim koncie.",
        "Kandydaci z pieczęcią CV pokazują swój raport bezpośrednio w aplikacji."
      ]
    },
    "ai": {
      "label": "AI pod Twoją kontrolą",
      "heading": "Twój model AI, Twoje zasady. Albo żadnego.",
      "text": "Podłącz dostawcę AI, z którego już korzystasz, albo wyłącz AI. Każda sugestia ma wyjaśnienie, a każdą decyzję o kandydacie podejmuje człowiek.",
      "points": [
        [
          "Używaj własnego modelu",
          "Wybierz dowolnego dostawcę. Ostrzegamy, gdy model działa poza UE."
        ],
        [
          "Wyjaśnienia",
          "Zobacz prostymi słowami, dlaczego kandydat został oznaczony lub tak oceniony."
        ],
        [
          "Decydują ludzie",
          "AI nigdy samodzielnie nie odrzuca kandydata."
        ]
      ]
    },
    "pulsanalys": {
      "label": "Profile PulsAnalys",
      "heading": "Czego wymaga stanowisko, obok tego, jak pracuje kandydat.",
      "text": "Zamów profil rekrutacyjny PulsAnalys dla stanowiska oraz profile osobowe dla kandydatów z krótkiej listy. To płatna opcja, wyceniana przez PulsAnalys i pokazywana przed potwierdzeniem. Wyniki są przechowywane jako pliki PDF przy ofercie i w aktach kandydata, obok notatek z rozmów.",
      "link": {
        "label": "O profilach PulsAnalys",
        "path": "/pulsanalys/"
      }
    },
    "compliance": {
      "label": "Bezpieczeństwo i zgodność",
      "heading": "Zbudowana zgodnie z przepisami, według których rekrutujesz.",
      "rows": [
        [
          "Przechowywanie danych",
          "W UE"
        ],
        [
          "Retencja",
          "Terminy usunięcia według kraju, z przypomnieniami i automatycznym usuwaniem"
        ],
        [
          "Anonimowa selekcja",
          "Domyślnie włączona do etapu rozmowy"
        ],
        [
          "Jawność wynagrodzeń",
          "Pole wynagrodzenia wymagane tam, gdzie wymaga tego prawo"
        ],
        [
          "Akt UE w sprawie AI",
          "Nadzór człowieka, rejestrowanie i wyjaśnienia dla funkcji AI"
        ],
        [
          "Zgoda kandydata",
          "Stosowane przepisy krajowe, w tym etap akceptacji w Finlandii"
        ]
      ]
    },
    "pricing": {
      "heading": "Bezpłatna w użyciu. Płacisz tylko wtedy, gdy zatrudniasz.",
      "text": "Bez abonamentu i bez licencji na użytkownika. Uzgadniamy z Tobą opłatę za każde zatrudnienie, stałą lub procentową. Jeśli osoba odejdzie w ciągu trzech miesięcy, otrzymasz środki na poczet kolejnej faktury.",
      "link": {
        "label": "Zobacz cennik",
        "path": "/pricing/"
      }
    },
    "start": {
      "heading": "Rozpocznij bezpłatny okres próbny",
      "text": "Zarejestruj się, opublikuj pierwszą ofertę i zaproś zespół. Odezwiemy się w trakcie okresu próbnego, aby uzgodnić Twoją opłatę.",
      "button": {
        "label": "Załóż konto firmowe",
        "path": "/login/?next=company-signup"
      }
    },
    "demo": {
      "heading": "Zobacz, zanim się zarejestrujesz",
      "text": "Prezentacja platformy z przewodnikiem i przykładową firmą, od pierwszej oferty do zatrudnienia. Odtwarza się sama albo możesz ją przeglądać krok po kroku.",
      "button": {
        "label": "Zobacz demo",
        "path": "/platform/demo/"
      }
    }
  },
  "platformDemo": {
    "title": "Prezentacja platformy · Three Eyes",
    "description": "Prezentacja platformy rekrutacyjnej Three Eyes z przewodnikiem i przykładowymi danymi: oferty pracy, przyjmowanie CV, bank CV, profile kandydatów, weryfikacja, raporty 360° due diligence, proces rekrutacji, role w zespole i ustawienia.",
    "label": "Prezentacja platformy",
    "heading": "Zobacz platformę w działaniu.",
    "lead": "Prześledź rekrutację w przykładowej firmie, od pierwszej oferty do zatrudnienia. Prezentacja odtwarza się sama albo możesz ją przeglądać we własnym tempie. Wszystkie nazwiska i liczby to dane przykładowe.",
    "controls": {
      "play": "Odtwórz",
      "pause": "Pauza",
      "prev": "Wstecz",
      "next": "Dalej",
      "restart": "Obejrzyj ponownie",
      "chapters": "Rozdziały",
      "step": "Krok",
      "of": "z"
    },
    "sample": "Dane przykładowe",
    "chapters": [
      {
        "title": "Twoja przestrzeń robocza",
        "lines": [
          "To przestrzeń robocza przykładowej firmy. Przegląd pokazuje otwarte oferty i to, na jakim etapie są kandydaci.",
          "Przy każdej ofercie widać, ile osób jest na każdym etapie, więc widzisz, gdzie rekrutacja zwolniła."
        ]
      },
      {
        "title": "Napisz ogłoszenie",
        "lines": [
          "Nowa oferta zaczyna się jako wersja robocza. Wpisz stanowisko, miejsce, widełki wynagrodzenia i treść ogłoszenia.",
          "Opublikuj, gdy ogłoszenie jest gotowe. Aplikacje trafiają wtedy na stronę oferty."
        ]
      },
      {
        "title": "CV napływają na trzy sposoby",
        "lines": [
          "Aplikacje to jedna droga. Twój zespół może też przesyłać CV hurtowo albo przekazywać je na adres e-mail utworzony dla każdej oferty.",
          "Administrator włącza lub wyłącza każdą drogę w ustawieniach. Każde CV czeka, aż sprawdzi je człowiek, zanim stanie się kandydatem."
        ]
      },
      {
        "title": "Prześlij stos CV",
        "lines": [
          "Upuść folder z CV w formacie PDF lub DOCX. Przeglądarka odczytuje każdy plik i znajduje imię i nazwisko, adres e-mail i numer telefonu.",
          "Człowiek przegląda listę i poprawia to, co zostało błędnie odczytane.",
          "Potwierdzenie dodaje kandydatów i wysyła każdemu informację, że mamy jego CV, zgodnie z wymogami RODO."
        ]
      },
      {
        "title": "Przeszukaj bank CV",
        "lines": [
          "Wszystkie CV Twojej firmy można przeszukiwać pełnotekstowo, nie tylko po tagach.",
          "Łącz słowa za pomocą AND, OR i NOT, ujmuj frazy w cudzysłów i zawężaj według miejsca, źródła lub tagu.",
          "Wyniki są uporządkowane według dopasowania, a pasujące słowa są wyróżnione."
        ]
      },
      {
        "title": "Otwórz kandydata",
        "lines": [
          "Profil pokazuje CV podzielone na osobne pozycje: każde zatrudnienie, dyplom, język i certyfikat.",
          "Twój zespół dodaje tagi, ocenę i notatki oraz przypisuje kandydata do oferty."
        ]
      },
      {
        "title": "Weryfikacja przez ludzi",
        "lines": [
          "Każda pozycja CV ma swój status. Weryfikatorzy Three Eyes kontaktują się z pracodawcami, szkołami i wystawcami wymienionymi w CV.",
          "Gdy źródło odpowie, pozycja pokazuje datę i sposób potwierdzenia.",
          "Pozycja jest oznaczana jako Zweryfikowane dopiero wtedy, gdy potwierdzi ją źródło. Oprogramowanie nigdy nie oznacza pozycji jako zweryfikowanej."
        ]
      },
      {
        "title": "360° due diligence",
        "lines": [
          "Uruchom sprawdzenie 360° ze strony kandydata. Wasze własne AI przeszukuje publiczne źródła pod kątem każdego stwierdzenia z CV i szerszego profilu publicznego danej osoby.",
          "Każde stwierdzenie otrzymuje ustalenie: potwierdzone, częściowo potwierdzone, sprzeczne lub nic nie znaleziono. Każde ustalenie prowadzi do stron, z których pochodzi, więc możesz je otworzyć samodzielnie.",
          "Profil 360° zbiera to, co o danej osobie jest publiczne: kariera, firmy i funkcje w zarządach, publikacje, wiadomości i obecność w internecie, każde ze źródłami.",
          "Twój zespół akceptuje lub odrzuca każde ustalenie. Cały raport można wydrukować lub zapisać jako PDF w aktach kandydata."
        ]
      },
      {
        "title": "Przejdź przez proces rekrutacji",
        "lines": [
          "Każda oferta ma swój proces: aplikacja, selekcja, rozmowa, oferta i zatrudnienie.",
          "Twój zespół przesuwa kandydata dalej, gdy podejmie decyzję. Nikt nie jest przesuwany ani odrzucany automatycznie.",
          "Gdy ktoś przyjmie ofertę, oznacz zatrudnienie. Wtedy naliczana jest opłata."
        ]
      },
      {
        "title": "Twój zespół",
        "lines": [
          "Zaproś współpracowników jako administratorów, HR, rekruterów lub menedżerów zatrudniających.",
          "Menedżerowie zatrudniający widzą tylko oferty, przy których pracują, i mogą czytać oraz komentować bez wprowadzania zmian."
        ]
      },
      {
        "title": "Twoje zasady",
        "lines": [
          "Wybierz, jak długo przechowywać CV. Platforma pokazuje, co należy usunąć, i usuwa to, gdy minie termin.",
          "AI jest opcjonalne. Podłącz własny klucz od Mistral, OpenAI lub Anthropic albo pozostaw AI wyłączone. Gdy AI jest włączone, czyta CV, porównuje je z ofertą i wykonuje sprawdzenia 360°. Decyzje podejmują ludzie."
        ]
      }
    ],
    "end": {
      "heading": "To była platforma.",
      "text": "Wypróbuj ją na własnych ofertach. Pierwsze trzy miesiące są bezpłatne i bez karty, a potem płacisz opłatę tylko wtedy, gdy zatrudniasz.",
      "primary": {
        "label": "Zacznij za darmo",
        "path": "/login/?next=company-signup"
      },
      "secondary": {
        "label": "Porozmawiaj z nami",
        "path": "/about/#contact"
      }
    },
    "noscript": "Do odtworzenia prezentacji potrzebny jest JavaScript. Każdy rozdział jest opisany na liście."
  },
  "agencies": {
    "title": "Dla agencji pracy i agencji rekrutacyjnych · Three Eyes",
    "label": "Dla agencji",
    "heading": "Wysyłaj klientom krótkie listy, które mogą sprawdzić.",
    "lead": "Prowadź zlecenia, udostępniaj zweryfikowane krótkie listy w portalu klienta i wystawiaj faktury z jednego miejsca. Bezpłatna w użyciu, z opłatą za każde obsadzone stanowisko.",
    "points": [
      [
        "Tryb agencji",
        "Zarządzaj klientami i zleceniami, każde z własnym procesem."
      ],
      [
        "Modele rozliczeń",
        "Retainer, opłata za sukces lub stała cena za zlecenie. Pozycje faktury tworzone są przy każdym kamieniu milowym."
      ],
      [
        "Portal klienta",
        "Klienci widzą krótką listę, wyniki weryfikacji i Twoje notatki oraz akceptują rozmowy."
      ],
      [
        "Zweryfikowane krótkie listy",
        "Pokaż, które pozycje CV są potwierdzone, zanim klient poświęci czas na rozmowy."
      ],
      [
        "Skala",
        "Działania zbiorcze i szablony do rekrutacji na dużą skalę."
      ]
    ],
    "cta": {
      "label": "Porozmawiaj z nami",
      "path": "/about/#contact"
    },
    "pointsLabel": "Zbudowana dla pracy agencji",
    "end": {
      "heading": "Opowiedz nam, jak pracuje Twoja agencja",
      "text": "Ustawimy okres próbny pod Twoich klientów, Twoje modele rozliczeń i sposób, w jaki przedstawiasz kandydatów.",
      "button": {
        "label": "Porozmawiaj z nami",
        "path": "/about/#contact"
      }
    }
  },
  "pricing": {
    "end": {
      "heading": "Uzgodnij opłatę w trakcie okresu próbnego",
      "text": "Zacznij za darmo. W ciągu Twoich trzech miesięcy uzgodnimy opłatę za zatrudnienie, która pasuje do tego, jak często zatrudniasz.",
      "button": {
        "label": "Zacznij za darmo",
        "path": "/platform/#start"
      },
      "secondary": {
        "label": "Porozmawiaj z nami",
        "path": "/about/#contact"
      }
    },
    "title": "Cennik · Three Eyes",
    "label": "Cennik",
    "heading": "Proste ceny, pokazane w całości.",
    "platform": {
      "label": "Firmy",
      "heading": "Platforma rekrutacyjna",
      "price": "Bezpłatnie",
      "sub": "Płacisz tylko wtedy, gdy zatrudniasz",
      "rows": [
        [
          "Bezpłatny okres próbny",
          "3 miesiące, bez karty"
        ],
        [
          "Opłata za zatrudnienie",
          "Uzgadniana z Tobą, stała lub procentowa"
        ],
        [
          "Kiedy wystawiamy fakturę",
          "Co miesiąc, po dacie rozpoczęcia pracy"
        ],
        [
          "Zatrudniona osoba odchodzi w ciągu 3 miesięcy",
          "Pomniejszenie następnej faktury"
        ],
        [
          "Zatrudnienie anulowane przed rozpoczęciem",
          "Bez opłaty"
        ]
      ],
      "cta": {
        "label": "Zacznij za darmo",
        "path": "/platform/#start"
      },
      "secondary": {
        "label": "Porozmawiaj z nami",
        "path": "/about/#contact"
      }
    },
    "seal": {
      "label": "Kandydaci",
      "heading": "Pieczęć CV",
      "price": "1490 SEK",
      "sub": "Jedna płatność, z VAT",
      "rows": [
        [
          "Ważna przez",
          "36 miesięcy"
        ],
        [
          "Raport dla zaktualizowanego CV",
          "690 SEK"
        ],
        [
          "Języki raportu",
          "Język Twojego CV i angielski"
        ],
        [
          "Czas realizacji",
          "10 dni roboczych od Twoich odpowiedzi"
        ]
      ],
      "cta": {
        "label": "Zweryfikuj moje CV",
        "path": "/cv-seal/"
      }
    },
    "pulsanalys": {
      "label": "Profile PulsAnalys",
      "text": "Cena za profil ustalana przez PulsAnalys. Widzisz cenę przed zamówieniem, w naszej rekrutacji lub na platformie.",
      "link": {
        "label": "O profilach PulsAnalys",
        "path": "/pulsanalys/"
      }
    },
    "recruitment": {
      "label": "Rekrutacja i executive search",
      "text": "Retainer, opłata za sukces lub stała cena, uzgadniane dla każdego zlecenia.",
      "link": {
        "label": "O naszej usłudze rekrutacji",
        "path": "/recruitment/"
      }
    },
    "hireDefinition": {
      "heading": "Co liczy się jako zatrudnienie",
      "text": "Kandydat, którego oznaczysz na platformie jako zatrudnionego, z datą rozpoczęcia pracy. Zatrudnienia w trakcie bezpłatnego okresu próbnego są bezpłatne."
    },
    "faq": [
      {
        "q": "Czy ceny są takie same w każdym kraju?",
        "a": "Ceny mogą się różnić w zależności od kraju. Zawsze widzisz cenę w swojej walucie przed zapłatą."
      },
      {
        "q": "Co się dzieje po zakończeniu okresu próbnego?",
        "a": "Jeśli nie uzgodniliśmy opłaty, Twoje konto przechodzi w tryb tylko do odczytu. Nic nie jest usuwane, a jeśli potrzebujesz więcej czasu, możemy przedłużyć okres próbny."
      }
    ]
  },
  "recruitment": {
    "title": "Rekrutacja i executive search · Three Eyes",
    "description": "Rekrutacja i executive search w krajach nordyckich, krajach bałtyckich i Polsce. Nasi rekruterzy szukają, selekcjonują i prowadzą rozmowy za Ciebie, a każde CV na Twojej krótkiej liście jest sprawdzone.",
    "label": "Rekrutacja i executive search",
    "heading": "My znajdujemy ludzi. My sprawdzamy, co Ci mówią.",
    "lead": "Nasi rekruterzy szukają, selekcjonują i prowadzą rozmowy za Ciebie. Każdy kandydat na Twojej krótkiej liście ma już sprawdzone CV.",
    "process": {
      "label": "Jak pracujemy",
      "steps": [
        {
          "title": "Brief",
          "text": "Uzgadniamy z Tobą stanowisko, profil i harmonogram."
        },
        {
          "title": "Profil stanowiska",
          "text": "Jeśli chcesz, Twój zespół opisuje stanowisko w profilu rekrutacyjnym PulsAnalys. Staje się on obrazem, według którego szukamy."
        },
        {
          "title": "Poszukiwania",
          "text": "Szukamy w naszej sieci kontaktów, w bazie talentów Three Eyes i na rynku."
        },
        {
          "title": "Zweryfikowana krótka lista",
          "text": "Otrzymujesz krótką listę, na której CV każdego kandydata jest sprawdzone, z profilem PulsAnalys, jeśli o niego prosiłeś."
        },
        {
          "title": "Rozmowy",
          "text": "Prowadzimy pierwsze rozmowy, a kolejne planujemy razem z Tobą."
        },
        {
          "title": "Zatrudnienie",
          "text": "Wspieramy przy ofercie i pozostajemy w kontakcie przez pierwsze miesiące."
        }
      ]
    },
    "sectors": {
      "label": "Branże",
      "text": "[REAL DATA NEEDED: sectors and role types the recruitment team covers]"
    },
    "fees": {
      "label": "Opłaty",
      "rows": [
        [
          "Retainer",
          "Część opłaty na start, reszta przy kamieniach milowych"
        ],
        [
          "Opłata za sukces",
          "Opłata tylko wtedy, gdy zatrudniasz"
        ],
        [
          "Stała cena",
          "Jedna cena za zlecenie"
        ]
      ]
    },
    "contact": {
      "heading": "Opowiedz nam o stanowisku",
      "text": "Opowiedz nam o stanowisku, lokalizacji i o tym, kiedy osoba ma zacząć pracę.",
      "button": {
        "label": "Skontaktuj się z nami",
        "path": "/about/#contact"
      }
    }
  },
  "pulsanalys": {
    "title": "Profile rekrutacyjne PulsAnalys · Three Eyes",
    "description": "Three Eyes oferuje profile rekrutacyjne PulsAnalys: Twój zespół opisuje stanowisko, kandydaci wypełniają kwestionariusz oparty na DISC, a oba profile są porównywane. W naszej rekrutacji i na naszej platformie rekrutacyjnej.",
    "label": "Profile PulsAnalys",
    "heading": "Czego wymaga stanowisko i jak pracuje kandydat.",
    "lead": "Three Eyes oferuje profil rekrutacyjny PulsAnalys, sztokholmskiej firmy tworzącej profile zachowań oparte na DISC. Używamy go w naszej własnej rekrutacji, a firmy na naszej platformie rekrutacyjnej mogą go zamówić do dowolnej oferty.",
    "process": {
      "label": "Jak to działa",
      "steps": [
        {
          "title": "Zespół opisuje stanowisko",
          "text": "Każda osoba, która będzie pracować z nowym pracownikiem, odpowiada, jak widzi to stanowisko."
        },
        {
          "title": "Jeden profil wymagań",
          "text": "PulsAnalys łączy odpowiedzi w jeden obraz mocnych stron i motywacji, których wymaga stanowisko. Zespół konfrontuje go ze swoimi celami przed rozpoczęciem poszukiwań."
        },
        {
          "title": "Profil osobowy kandydata",
          "text": "Kandydaci z krótkiej listy wypełniają kwestionariusz. Ich profil pokazuje mocne strony oraz to, jak zwykle działają i dostosowują się w pracy."
        },
        {
          "title": "Porównane obok siebie",
          "text": "Profil wymagań i profil każdego kandydata są porównywane, pokazując mocne strony i obszary do rozwoju. Twój zespół wykorzystuje to do przygotowania rozmów."
        }
      ]
    },
    "where": {
      "label": "Gdzie go otrzymasz",
      "rows": [
        [
          "W naszej rekrutacji",
          "Część zlecenia, jeśli o to poprosisz"
        ],
        [
          "Na platformie rekrutacyjnej",
          "Płatna opcja dla dowolnej oferty lub kandydata"
        ],
        [
          "Cena",
          "Ustalana przez PulsAnalys, pokazywana przed zamówieniem"
        ],
        [
          "Wyniki",
          "PDF przy ofercie lub w aktach kandydata"
        ],
        [
          "Języki kwestionariusza",
          "[REAL DATA NEEDED: languages from PulsAnalys]"
        ],
        [
          "Czas kandydata",
          "[REAL DATA NEEDED: from PulsAnalys]"
        ]
      ]
    },
    "use": {
      "label": "Jak z niego korzystamy",
      "text": "Profil opisuje zachowania i preferencje. Używamy go do przygotowania lepszych pytań i rozmów, obok rozmów kwalifikacyjnych, referencji i sprawdzonego CV. Nigdy nie jest jedynym powodem wyboru lub odrzucenia kandydata."
    },
    "about": {
      "label": "O PulsAnalys",
      "text": "PulsAnalys AB ma siedzibę w Sztokholmie. Poza profilem rekrutacyjnym tworzy profile osobowe, zespołowe i 360 oraz prowadzi szkolenia z pracy z DISC.",
      "link": {
        "label": "pulsanalys.se",
        "path": "https://pulsanalys.se/"
      }
    },
    "contact": {
      "heading": "Dodaj profil stanowiska do następnej rekrutacji",
      "text": "Opowiedz nam o stanowisku i o tym, kto będzie pracować z nowym pracownikiem. Przygotujemy profil razem z PulsAnalys.",
      "button": {
        "label": "Skontaktuj się z nami",
        "path": "/about/#contact"
      },
      "secondary": {
        "label": "Platforma rekrutacyjna",
        "path": "/platform/"
      }
    }
  },
  "verify": {
    "title": "Sprawdź kod raportu · Three Eyes",
    "label": "Dla pracodawców",
    "heading": "Sprawdź raport kandydata.",
    "lead": "Wpisz kod z CV kandydata lub zeskanuj kod QR z raportu. Zalogujesz się lub zarejestrujesz, a potem zobaczysz raport.",
    "see": {
      "heading": "Co zobaczysz",
      "rows": [
        [
          "Każda pozycja CV",
          "Zweryfikowane lub Niezweryfikowane"
        ],
        [
          "Jak została sprawdzona",
          "Metoda, data i weryfikator"
        ],
        [
          "Dowody",
          "Pokazywane z ukrytymi danymi osobowymi"
        ],
        [
          "Kontakty",
          "Według roli, z nazwiskami tylko tam, gdzie osoba kontaktowa się zgodziła"
        ]
      ]
    },
    "rules": {
      "heading": "Zasady przeglądania",
      "points": [
        "Najpierw musisz się zarejestrować lub zalogować.",
        "Raporty można przeglądać, ale nie pobierać. Każda strona ma znak wodny.",
        "Kandydat widzi, że Twoja firma otworzyła raport.",
        "Kody przestają działać, gdy kandydat wygeneruje nowy lub raport wygaśnie."
      ]
    }
  },
  "trust": {
    "end": {
      "heading": "Zapytaj nas, jak wygląda weryfikacja",
      "text": "Wyjaśnimy każdą metodę z tej strony i to, jakie dane o Tobie przechowujemy.",
      "button": {
        "label": "Skontaktuj się z nami",
        "path": "/about/#contact"
      }
    },
    "title": "Jak weryfikujemy · Three Eyes",
    "label": "Zaufanie",
    "heading": "Jak weryfikujemy i co to oznacza.",
    "lead": "Jesteśmy firmą weryfikacyjną, więc ta strona musi być precyzyjna. Jeśli coś tu jest niejasne, napisz do nas.",
    "sections": [
      {
        "id": "verification",
        "title": "Jak przebiega weryfikacja",
        "body": [
          "Oprogramowanie czyta CV i zapisuje każde stwierdzenie jako osobną pozycję. Następnie szuka potwierdzenia w publicznych źródłach, takich jak rejestry firm i rejestry dyplomów.",
          "Prosimy kandydata o dokumenty i kontakty, których nie znaleźliśmy. Następnie przeszkolony weryfikator kontaktuje się bezpośrednio ze szkołami, pracodawcami i wystawcami.",
          "Gdy pozycja jest potwierdzona tylko telefonicznie, drugi weryfikator sprawdza sprawę, zanim pozycja zostanie oznaczona jako zweryfikowana. Rozmowy są rejestrowane w dzienniku, ale nie są nagrywane."
        ]
      },
      {
        "id": "meaning",
        "title": "Co oznacza Zweryfikowane",
        "body": [
          "Zweryfikowane oznacza, że sprawdziliśmy pozycję, potwierdziliśmy ją u źródła i przechowujemy dowody. Niezweryfikowane oznacza, że nie mogliśmy jej potwierdzić. Nie oznacza to, że pozycja jest nieprawdziwa.",
          "Raport z pieczęcią CV pokazuje, co ustaliliśmy. Nie jest gwarancją dotyczącą kandydata, a Three Eyes nie ponosi odpowiedzialności finansowej za decyzje o zatrudnieniu. [LAWYER: final wording for consumers and employers in each market]"
        ]
      },
      {
        "id": "evidence",
        "title": "Nasz standard dowodów",
        "body": [
          "[REAL DATA NEEDED: evidence standard per item type, approved by the head of verification]"
        ]
      },
      {
        "id": "ai",
        "title": "Jak korzystamy z AI",
        "body": [
          "Używamy AI do czytania CV i sugerowania, które pozycje trzeba sprawdzić. Każdą sugestię przegląda człowiek. AI nigdy nie oznacza pozycji jako zweryfikowanej i nigdy nie odrzuca kandydata.",
          "Na platformie rekrutacyjnej firmy wybierają własnego dostawcę AI albo wyłączają AI. Pokazujemy, który model został użyty i dlaczego przedstawił każdą sugestię."
        ]
      },
      {
        "id": "privacy",
        "title": "Prywatność i Twoje dane",
        "body": [
          "Nasze bazy danych i magazyn plików znajdują się w UE. Przechowujemy dane osobowe tylko tak długo, jak pozwala prawo danego kraju, a potem automatycznie je usuwamy.",
          "W każdej chwili możesz przeglądać, pobierać i usuwać swoje dane na swoim koncie. [REAL DATA NEEDED: data protection contact]"
        ]
      },
      {
        "id": "security",
        "title": "Bezpieczeństwo",
        "body": [
          "[REAL DATA NEEDED: security measures, certifications and audit status once in place]"
        ]
      },
      {
        "id": "accessibility",
        "title": "Dostępność",
        "body": [
          "Budujemy zgodnie z WCAG 2.2 na poziomie AA. Jeśli coś na tej stronie nie działa dla Ciebie, daj nam znać, a naprawimy to lub zaproponujemy inny sposób.",
          "[REAL DATA NEEDED: accessibility statement with audit date and known issues]"
        ]
      },
      {
        "id": "subprocessors",
        "title": "Podmioty przetwarzające",
        "body": [
          "[REAL DATA NEEDED: list of sub-processors, purpose and data location]"
        ]
      }
    ]
  },
  "about": {
    "title": "O nas · Three Eyes",
    "label": "O Three Eyes",
    "heading": "Trzy perspektywy. Jedna prawda.",
    "lead": "Kandydat zna swoją historię. Pracodawca musi móc jej zaufać. Three Eyes stoi między nimi jako niezależne trzecie spojrzenie: weryfikacja CV, platforma rekrutacyjna dla zespołów HR i usługi rekrutacyjne.",
    "story": {
      "heading": "Dlaczego zaczęliśmy",
      "text": "[REAL DATA NEEDED: founders' story in their own words]"
    },
    "founders": {
      "heading": "Założyciele",
      "text": "[REAL DATA NEEDED: founder names, roles, photos and short bios]"
    },
    "partners": {
      "heading": "Partnerzy",
      "text": "Współpracujemy z PulsAnalys AB w Sztokholmie. Jej profil rekrutacyjny to nasza czwarta usługa, w naszej własnej rekrutacji i na platformie rekrutacyjnej. [REAL DATA NEEDED: partner description approved by PulsAnalys]"
    },
    "values": {
      "heading": "Jak pracujemy",
      "items": [
        [
          "Zapisujemy tylko to, co możemy potwierdzić.",
          "Jeśli czegoś nie mogliśmy potwierdzić, mówimy to."
        ],
        [
          "Kandydaci są traktowani z szacunkiem.",
          "Widzą ustalenia jako pierwsi i mogą je poprawić."
        ],
        [
          "Decyzje podejmują ludzie.",
          "Oprogramowanie pomaga. Nie decyduje."
        ]
      ]
    },
    "contact": {
      "heading": "Kontakt",
      "rows": [
        [
          "Ogólny",
          "[REAL DATA NEEDED: email]"
        ],
        [
          "Sprzedaż i prezentacje",
          "[REAL DATA NEEDED: email]"
        ],
        [
          "Ochrona danych",
          "[REAL DATA NEEDED: email]"
        ],
        [
          "Prasa",
          "[REAL DATA NEEDED: email]"
        ],
        [
          "Biuro",
          "[REAL DATA NEEDED: address, Stockholm]"
        ]
      ]
    },
    "careers": {
      "heading": "Pracuj z nami",
      "text": "Szukamy weryfikatorów, dla których dany język jest ojczysty, na wszystkich dziewięciu naszych rynkach. [REAL DATA NEEDED: open roles]"
    }
  },
  "resources": {
    "title": "Materiały · Three Eyes",
    "label": "Materiały",
    "heading": "Przewodniki po rekrutacji w krajach nordyckich, krajach bałtyckich i Polsce",
    "lead": "Zasady zatrudniania i sprawdzania kandydatów różnią się w zależności od kraju. Piszemy praktyczne przewodniki dla każdego rynku, ze źródłami.",
    "planned": [
      "Sprawdzanie kandydatów w Szwecji: co jest dozwolone",
      "Fińskie zasady zbierania danych kandydatów",
      "Jawność wynagrodzeń: co się zmienia w każdym kraju",
      "Jak długo można przechowywać dane kandydatów, według kraju"
    ],
    "plannedLabel": "Nadchodzące przewodniki",
    "note": "Każda liczba w naszych przewodnikach ma podane źródło i datę."
  },
  "jobs": {
    "title": "Oferty pracy · Three Eyes",
    "label": "Oferty pracy",
    "heading": "Oferty pracy w firmach, które rekrutują z Three Eyes",
    "lead": "Aplikuj z jednego konta. Twoje CV i pieczęć CV trafiają z Tobą do każdej aplikacji.",
    "search": "Szukaj ofert",
    "searchPlaceholder": "Stanowisko, umiejętność lub firma",
    "filters": [
      "Kraj",
      "Miasto",
      "Branża",
      "Praca zdalna",
      "Język"
    ],
    "empty": "Nie ma jeszcze ofert. Tablica ofert ruszy, gdy pierwsze firmy opublikują oferty w Three Eyes.",
    "alerts": {
      "heading": "Otrzymuj nowe oferty e-mailem",
      "text": "Napisz, czego szukasz, a wyślemy Ci e-mail, gdy pojawi się pasująca oferta.",
      "label": "E-mail",
      "button": "Utwórz alert o ofertach",
      "note": "Tablica ofert i alerty ruszą razem z platformą."
    }
  },
  "login": {
    "title": "Zaloguj się · Three Eyes",
    "heading": "Zaloguj się do Three Eyes",
    "lead": "Jedno konto do aplikacji, Twojej pieczęci CV i przestrzeni roboczej Twojej firmy.",
    "email": "E-mail",
    "button": "Wyślij mi link do logowania",
    "or": "Lub",
    "passkey": "Użyj klucza dostępu",
    "eid": "Użyj e-ID",
    "note": "Logowanie ruszy razem z platformą. Ta strona pokazuje planowane sposoby logowania.",
    "roles": [
      [
        "Osoby szukające pracy i kandydaci",
        "Aplikacje, pytania, dokumenty i Twoja pieczęć CV"
      ],
      [
        "Firmy",
        "Oferty, kandydaci i Twój zespół"
      ],
      [
        "Pracodawcy sprawdzający raport",
        "Raporty udostępnione Ci przez kandydatów"
      ]
    ]
  },
  "legal": {
    "privacy": {
      "title": "Informacja o prywatności",
      "body": "[LAWYER: privacy notice for jobseekers, applicants, company users and employer verifiers]"
    },
    "terms": {
      "title": "Regulamin",
      "body": "[LAWYER: terms for jobseekers, customer companies and employer verifiers, including withdrawal and refund terms]"
    },
    "cookies": {
      "title": "Pliki cookie",
      "body": "Używamy tylko plików cookie niezbędnych do działania strony. [LAWYER: cookie policy and list]"
    }
  },
  "notFound": {
    "title": "Nie znaleziono strony · Three Eyes",
    "heading": "Nie znaleźliśmy tej strony.",
    "text": "Mogła zostać przeniesiona albo link jest błędny.",
    "home": "Przejdź na stronę główną"
  },
  "meta": {
    "siteName": "Three Eyes",
    "defaultDescription": "Three Eyes weryfikuje CV, daje zespołom HR platformę rekrutacyjną z wbudowaną weryfikacją, rekrutuje dla firm i oferuje profile rekrutacyjne PulsAnalys. Dla pracodawców i osób szukających pracy w krajach nordyckich, krajach bałtyckich i Polsce."
  },
  "common": {
    "skipToContent": "Przejdź do treści",
    "language": "Język",
    "chooseLanguage": "Wybierz język",
    "menu": "Menu",
    "close": "Zamknij",
    "logIn": "Zaloguj się",
    "verified": "Zweryfikowane",
    "notVerified": "Niezweryfikowane",
    "draftLanguageNotice": "Ta strona nie jest jeszcze napisana w Twoim języku. Czytasz wersję angielską.",
    "sample": "Przykład",
    "checking": "W trakcie sprawdzania",
    "codeForm": {
      "label": "Kod raportu",
      "placeholder": "7KQ4 M2XD",
      "submit": "Otwórz raport"
    },
    "inclVat": "z VAT"
  },
  "nav": {
    "jobseekers": "Pieczęć CV",
    "jobs": "Oferty pracy",
    "platform": "Platforma rekrutacyjna",
    "recruitment": "Rekrutacja",
    "pricing": "Cennik",
    "trust": "Jak weryfikujemy",
    "checkCode": "Sprawdź kod raportu",
    "menus": [
      {
        "label": "Kandydaci",
        "intro": {
          "title": "Pieczęć CV",
          "text": "Każda pozycja Twojego CV sprawdzona. Jeden kod dla każdego pracodawcy.",
          "path": "/cv-seal/"
        },
        "links": [
          [
            "Dla specjalistów",
            "/cv-seal/professionals/",
            "Niech Twoje doświadczenie przemówi przed rozmową"
          ],
          [
            "Dla talentów z zagranicy",
            "/cv-seal/international/",
            "Spraw, by doświadczenie z zagranicy budziło zaufanie"
          ],
          [
            "Dla absolwentów",
            "/cv-seal/graduates/",
            "Twój dyplom i praktyki, potwierdzone"
          ],
          [
            "Oferty pracy",
            "/jobs/",
            "Aplikuj z jednego konta"
          ]
        ]
      },
      {
        "label": "Firmy",
        "intro": {
          "title": "Platforma rekrutacyjna",
          "text": "Bezpłatna w użyciu. Płacisz tylko wtedy, gdy zatrudniasz.",
          "path": "/platform/"
        },
        "links": [
          [
            "Dla agencji",
            "/platform/agencies/",
            "Zweryfikowane krótkie listy i portal klienta"
          ],
          [
            "Rekrutacja i executive search",
            "/recruitment/",
            "Znajdujemy ludzi i sprawdzamy ich CV"
          ],
          [
            "Profile PulsAnalys",
            "/pulsanalys/",
            "Czego wymaga stanowisko i jak pracuje kandydat"
          ],
          [
            "Cennik",
            "/pricing/",
            "Proste ceny, pokazane w całości"
          ],
          [
            "Sprawdź kod raportu",
            "/verify/",
            "Zobacz raport udostępniony Ci przez kandydata"
          ]
        ]
      },
      {
        "label": "Zaufanie",
        "intro": {
          "title": "Jak weryfikujemy",
          "text": "Co oznacza Zweryfikowane, a czego nie oznacza.",
          "path": "/trust/"
        },
        "links": [
          [
            "Standard dowodów",
            "/trust/#evidence",
            "Co uznajemy za dowód"
          ],
          [
            "Jak korzystamy z AI",
            "/trust/#ai",
            "Oprogramowanie podpowiada, ludzie decydują"
          ],
          [
            "Prywatność i Twoje dane",
            "/trust/#privacy",
            "Przechowywane w UE, usuwane na czas"
          ],
          [
            "Dostępność",
            "/trust/#accessibility",
            "Zbudowana zgodnie z WCAG 2.2 AA"
          ]
        ]
      }
    ],
    "about": "O nas"
  },
  "footer": {
    "tagline": "Zweryfikowane talenty. Rekrutacja, której można zaufać.",
    "groups": [
      {
        "title": "Kandydaci",
        "links": [
          [
            "Pieczęć CV",
            "/cv-seal/"
          ],
          [
            "Dla specjalistów",
            "/cv-seal/professionals/"
          ],
          [
            "Dla talentów z zagranicy",
            "/cv-seal/international/"
          ],
          [
            "Dla absolwentów",
            "/cv-seal/graduates/"
          ],
          [
            "Oferty pracy",
            "/jobs/"
          ]
        ]
      },
      {
        "title": "Firmy",
        "links": [
          [
            "Platforma rekrutacyjna",
            "/platform/"
          ],
          [
            "Dla agencji",
            "/platform/agencies/"
          ],
          [
            "Rekrutacja i executive search",
            "/recruitment/"
          ],
          [
            "Profile PulsAnalys",
            "/pulsanalys/"
          ],
          [
            "Cennik",
            "/pricing/"
          ],
          [
            "Sprawdź kod raportu",
            "/verify/"
          ]
        ]
      },
      {
        "title": "Three Eyes",
        "links": [
          [
            "O nas",
            "/about/"
          ],
          [
            "Jak weryfikujemy",
            "/trust/"
          ],
          [
            "Materiały",
            "/resources/"
          ],
          [
            "Kontakt",
            "/about/#contact"
          ]
        ]
      },
      {
        "title": "Informacje prawne",
        "links": [
          [
            "Informacja o prywatności",
            "/legal/privacy/"
          ],
          [
            "Regulamin",
            "/legal/terms/"
          ],
          [
            "Pliki cookie",
            "/legal/cookies/"
          ],
          [
            "Dostępność",
            "/trust/#accessibility"
          ]
        ]
      }
    ],
    "company": "[REAL DATA NEEDED: registered company name, org. no., address]",
    "dataNote": "Twoje dane są przechowywane w UE."
  },
  "home": {
    "title": "Three Eyes · Weryfikacja CV, platforma rekrutacyjna i rekrutacja",
    "hero": {
      "heading": "Rekrutacja oparta na zweryfikowanych faktach.",
      "label": "Three Eyes · Kraje nordyckie, kraje bałtyckie i Polska",
      "lead": "Three Eyes to niezależna firma ludzi, pracująca dla pracodawców i osób szukających pracy. Weryfikujemy CV, dostarczamy działom HR oprogramowanie rekrutacyjne, rekrutujemy w imieniu firm i oferujemy profile rekrutacyjne PulsAnalys. Oprogramowanie pomaga w czytaniu. Każdą decyzję podejmują ludzie.",
      "servicesLabel": "Nasze usługi",
      "primary": "Zweryfikuj moje CV",
      "secondary": "Platforma rekrutacyjna",
      "links": [
        [
          "Pieczęć CV dla kandydatów",
          "/cv-seal/"
        ],
        [
          "Platforma rekrutacyjna dla firm",
          "/platform/"
        ]
      ]
    },
    "report": {
      "caption": "Fragment raportu z pieczęcią CV z notatkami weryfikatora. Dane przykładowe.",
      "title": "Raport z pieczęcią CV",
      "candidate": "Przykładowy kandydat",
      "code": "Report code 7KQ4 M2XD · valid until Oct 2029",
      "lines": [
        {
          "item": "Mgr inż. zarządzania i inżynierii produkcji",
          "sub": "2015–2017",
          "verified": true,
          "note": "Potwierdzone w dziale nauczania uczelni",
          "date": "12 paź 2026"
        },
        {
          "item": "Analityk logistyki",
          "sub": "Example Logistics AB · 2019–2023",
          "verified": true,
          "note": "Potwierdzone przez dział HR byłego pracodawcy. Przegląd drugiego weryfikatora.",
          "date": "13 paź 2026"
        },
        {
          "item": "Szwedzki, poziom zawodowy",
          "sub": "Certyfikat językowy",
          "verified": true,
          "note": "Certyfikat sprawdzony u wystawcy",
          "date": "13 paź 2026"
        },
        {
          "item": "Kierownik projektu, system magazynowy",
          "sub": "2021–2022",
          "verified": false,
          "note": "Pracodawca nie odpowiedział w terminie",
          "date": "14 paź 2026"
        }
      ],
      "summary": "3 z 4 pozycji zweryfikowane",
      "signed": "Zatwierdzone przez weryfikatora"
    },
    "people": {
      "label": "Kto wykonuje pracę",
      "heading": "Za każdym sprawdzeniem stoi nazwisko.",
      "lead": "Three Eyes to firma ludzi. Nasi weryfikatorzy dzwonią do rejestrów, szkół i byłych przełożonych. Nasi rekruterzy selekcjonują i rozmawiają z osobami, które przedstawiają. Gdy raport jest wydawany, podpisuje go wskazany z nazwiska weryfikator.",
      "text": [
        "Używamy AI tam, gdzie oszczędza godziny, nie kosztem osądu. Dzieli CV na osobne pozycje i wskazuje stwierdzenia, które wymagają dokładniejszego sprawdzenia. Nigdy nie oznacza pozycji jako zweryfikowanej i nigdy nie odrzuca kandydata. Te decyzje pozostają przy człowieku.",
        "Zatrudnienie decyduje o tym, gdzie ktoś spędzi swoje dni pracy. Zasługuje to na ludzi, którzy uważnie słuchają i podnoszą słuchawkę, gdy dokument nie wystarcza. To praca, którą wybraliśmy, i wykonujemy ją sami."
      ],
      "rows": [
        [
          "Kto potwierdza pozycję",
          "Weryfikator Three Eyes, razem ze źródłem"
        ],
        [
          "Pozycja potwierdzona tylko telefonicznie",
          "Sprawdzana przez drugiego weryfikatora"
        ],
        [
          "Kto tworzy krótką listę",
          "Rekruter, który ocenił każdego kandydata"
        ],
        [
          "Co robi AI",
          "Czyta i porządkuje. Decyduje człowiek"
        ]
      ]
    },
    "statement": {
      "label": "Co je łączy",
      "text": "Jeden standard za każdą usługą. Sprawdzamy, co mówi CV, u ludzi, którzy mogą to potwierdzić, i przechowujemy dowody.",
      "marks": [
        "standard",
        "dowody."
      ]
    },
    "pillars": {
      "label": "Nasze usługi",
      "detailHeading": "Jak działa każda usługa",
      "caption": "Dane przykładowe.",
      "items": [
        {
          "who": "Dla kandydatów",
          "name": "Weryfikacja CV",
          "short": "Potwierdzamy każdą pozycję CV u jej źródła.",
          "text": "Każda pozycja CV potwierdzona u źródła. Jeden kod raportu do udostępnienia dowolnemu pracodawcy.",
          "link": "O pieczęci CV",
          "path": "/cv-seal/",
          "doc": {
            "title": "Raport z pieczęcią CV",
            "rows": [
              [
                "Mgr inż. zarządzania i inżynierii produkcji",
                "Zweryfikowane",
                true
              ],
              [
                "Analityk logistyki",
                "Zweryfikowane",
                true
              ],
              [
                "Kierownik projektu",
                "Niezweryfikowane",
                false
              ]
            ]
          }
        },
        {
          "who": "Dla zespołów HR",
          "name": "Platforma rekrutacyjna",
          "short": "Oprogramowanie dla działów HR, które same prowadzą rekrutację.",
          "text": "Oferty, kandydaci, rozmowy i oferty pracy w jednym systemie, z wbudowanymi sprawdzeniami. Bez opłat, dopóki nie zatrudnisz.",
          "link": "O platformie rekrutacyjnej",
          "path": "/platform/",
          "doc": {
            "title": "Analityk logistyki · krótka lista",
            "rows": [
              [
                "Kandydat A",
                "5 z 5 zweryfikowanych",
                true
              ],
              [
                "Kandydat B",
                "4 z 5 zweryfikowanych",
                false
              ],
              [
                "Kandydat C",
                "W trakcie sprawdzania",
                false
              ]
            ]
          }
        },
        {
          "who": "Dla menedżerów zatrudniających",
          "name": "Rekrutacja",
          "short": "Znajdujemy, oceniamy i przedstawiamy kandydatów za Ciebie.",
          "text": "Nasi rekruterzy szukają, selekcjonują i prowadzą rozmowy za Ciebie. Każde CV na Twojej krótkiej liście trafia do Ciebie sprawdzone.",
          "link": "O naszej usłudze rekrutacji",
          "path": "/recruitment/",
          "doc": {
            "title": "Poszukiwania · Kierownik logistyki",
            "rows": [
              [
                "Brief i profil",
                "Uzgodnione",
                false
              ],
              [
                "Poszukiwania i rozmowy",
                "Gotowe",
                false
              ],
              [
                "Krótka lista, CV sprawdzone",
                "Wysłane",
                true
              ]
            ]
          }
        },
        {
          "who": "Dla zespołów rekrutacyjnych",
          "name": "Profile PulsAnalys",
          "short": "Porównaj, czego wymaga stanowisko, z tym, jak pracuje kandydat.",
          "text": "Profile rekrutacyjne od naszego partnera PulsAnalys, oparte na DISC. Twój zespół opisuje stanowisko, kandydaci wypełniają kwestionariusz, a oba profile są porównywane.",
          "link": "O profilach PulsAnalys",
          "path": "/pulsanalys/",
          "doc": {
            "title": "Kierownik budowy · profil stanowiska",
            "rows": [
              [
                "Odpowiedzi zespołu",
                "6 z 6",
                true
              ],
              [
                "Profil wymagań",
                "Gotowy",
                true
              ],
              [
                "Kandydat A, profil osobowy",
                "Porównano",
                false
              ]
            ]
          }
        }
      ]
    },
    "apart": {
      "label": "Co nas wyróżnia",
      "heading": "Co mówi CV i jak pracuje dana osoba.",
      "lead": "W większości rekrutacji porównuje się CV. My kładziemy przed decydentami dwie rzeczy więcej: każde stwierdzenie sprawdzone u źródła oraz profil PulsAnalys, który porównuje kandydata z tym, czego według zespołu wymaga stanowisko.",
      "text": "PulsAnalys AB w Sztokholmie tworzy oparte na DISC profile osób, zespołów i profile rekrutacyjne. Jej profil rekrutacyjny jest częścią naszej własnej rekrutacji, a firmy na naszej platformie rekrutacyjnej mogą go zamówić do dowolnej oferty.",
      "rows": [
        [
          "Co mówi CV",
          "Sprawdzone u źródła przez weryfikatora"
        ],
        [
          "Czego wymaga stanowisko",
          "Profil rekrutacyjny PulsAnalys na podstawie odpowiedzi zespołu"
        ],
        [
          "Jak pracuje kandydat",
          "Profil osobowy PulsAnalys"
        ],
        [
          "Kto decyduje",
          "Twój zespół rekrutacyjny, mając przed sobą wszystkie trzy"
        ]
      ],
      "link": "O profilach PulsAnalys"
    },
    "sees": {
      "heading": "Ten sam raport, gdziekolwiek spotkasz kandydata",
      "text": "Raport wymienia każdą pozycję CV, jej status i notatkę weryfikatora. Kandydaci udostępniają go za pomocą kodu, zespoły HR widzą go na platformie, a dołączamy go do każdej krótkiej listy wysyłanej przez naszych rekruterów.",
      "link": "Jak weryfikujemy"
    },
    "recruitmentFacts": {
      "heading": "Rekrutacja",
      "text": "Dla firm, które chcą, abyśmy znaleźli ludzi i poprowadzili proces.",
      "rows": [
        [
          "Modele rozliczeń",
          "Retainer, opłata za sukces lub stała cena"
        ],
        [
          "Krótka lista",
          "Każde CV sprawdzone, zanim je zobaczysz"
        ],
        [
          "Rynki",
          "Kraje nordyckie, kraje bałtyckie i Polska"
        ]
      ],
      "link": "O naszej usłudze rekrutacji"
    },
    "services": [
      {
        "who": "Dla kandydatów",
        "name": "Pieczęć CV",
        "text": "Zleć sprawdzenie CV raz i udostępniaj jeden kod raportu dowolnemu pracodawcy.",
        "path": "/cv-seal/"
      },
      {
        "who": "Dla pracodawców",
        "name": "Platforma rekrutacyjna",
        "text": "Publikuj oferty, przeglądaj kandydatów i sprawdzaj, które stwierdzenia zostały potwierdzone. Bez opłat, dopóki nie zatrudnisz.",
        "path": "/platform/"
      },
      {
        "who": "Dla menedżerów zatrudniających",
        "name": "Rekrutacja",
        "text": "Prowadzimy poszukiwania razem z Tobą, a każde CV z krótkiej listy trafia do Ciebie sprawdzone.",
        "path": "/recruitment/"
      },
      {
        "who": "Dla zespołów rekrutacyjnych",
        "name": "Profile PulsAnalys",
        "text": "Porównaj, czego wymaga stanowisko, z tym, jak pracuje każdy kandydat, w naszej rekrutacji lub na platformie.",
        "path": "/pulsanalys/"
      }
    ],
    "routes": [
      {
        "title": "Kandydaci",
        "text": "Zleć sprawdzenie CV raz, a potem udostępniaj raport pracodawcom za pomocą osobistego kodu.",
        "link": [
          "O pieczęci CV",
          "/cv-seal/"
        ]
      },
      {
        "title": "Firmy",
        "text": "Platforma rekrutacyjna z wbudowaną weryfikacją. Korzystanie z niej jest bezpłatne. Płacisz opłatę, gdy zatrudniasz.",
        "link": [
          "O platformie rekrutacyjnej",
          "/platform/"
        ]
      },
      {
        "title": "Pracodawcy z kodem",
        "text": "Wpisz kod, który przekazał Ci kandydat, aby otworzyć jego raport.",
        "inputLabel": "Kod raportu",
        "placeholder": "7KQ4 M2XD",
        "submit": "Otwórz raport"
      }
    ],
    "how": {
      "heading": "Trzy sprawdzenia dla każdej pozycji",
      "intro": "Pozycja jest oznaczana jako Zweryfikowane dopiero wtedy, gdy potwierdzi ją źródło, a dowody są w aktach.",
      "steps": [
        {
          "title": "Rejestry publiczne",
          "text": "Wypisujemy każde stwierdzenie z CV i szukamy go w publicznych źródłach, takich jak rejestry firm i dyplomów."
        },
        {
          "title": "Dokumenty od kandydata",
          "text": "Gdy rejestry nie wystarczają, prosimy kandydata o dokumenty lub kontakt u źródła."
        },
        {
          "title": "Potwierdzenie przez weryfikatora",
          "text": "Weryfikator kontaktuje się z uczelnią, pracodawcą lub wystawcą, zapisuje, co potwierdzili, i podpisuje raport."
        }
      ],
      "note": "Pozycja, której nie możemy potwierdzić, jest oznaczana jako Niezweryfikowane, z podaniem powodu."
    },
    "meaning": {
      "heading": "Co oznacza Zweryfikowane",
      "text": "Zweryfikowane oznacza, że potwierdziliśmy stwierdzenie u źródła i przechowujemy dowody. Nie jest to ocena osoby ani gwarancja.",
      "source": "Z naszego standardu weryfikacji",
      "link": "Nasz standard weryfikacji"
    },
    "seal": {
      "heading": "Weryfikacja CV",
      "text": "Dla kandydatów, którzy chcą, aby pracodawcy widzieli sprawdzony przebieg kariery.",
      "rows": [
        [
          "Cena",
          "1490 SEK z VAT"
        ],
        [
          "Ważna przez",
          "36 miesięcy"
        ],
        [
          "Gotowy",
          "10 dni roboczych od Twojej ostatniej odpowiedzi"
        ],
        [
          "Raport dla zaktualizowanego CV",
          "690 SEK"
        ],
        [
          "Języki raportu",
          "Język Twojego CV i angielski"
        ]
      ],
      "link": "O pieczęci CV"
    },
    "pulsFacts": {
      "heading": "Profile PulsAnalys",
      "text": "Dla zespołów rekrutacyjnych, które chcą porównać stanowisko z kandydatem.",
      "rows": [
        [
          "Oparte na",
          "DISC, PulsAnalys AB, Sztokholm"
        ],
        [
          "Zamawiane",
          "W naszej rekrutacji lub na platformie"
        ],
        [
          "Cena",
          "Ustalana przez PulsAnalys, pokazywana przed zamówieniem"
        ]
      ],
      "link": "O profilach PulsAnalys"
    },
    "companies": {
      "heading": "Platforma rekrutacyjna",
      "text": "Dla zespołów HR, które same prowadzą rekrutację, z weryfikacją na każdym etapie.",
      "rows": [
        [
          "Koszt",
          "Bez opłat, dopóki nie zatrudnisz"
        ],
        [
          "Bezpłatny okres próbny",
          "Trzy miesiące, bez karty"
        ],
        [
          "Dane",
          "Przechowywane w UE"
        ],
        [
          "AI",
          "Twój własny model albo żaden"
        ]
      ],
      "link": "O platformie rekrutacyjnej"
    }
  }
};
