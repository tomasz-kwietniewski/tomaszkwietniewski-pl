# CLAUDE.md - nowa strona tomaszkwietniewski.pl

Ten plik to pełny kontekst projektu - utrzymuj go aktualnym po każdej większej zmianie.

## Czym jest ten projekt

Nowa wersja strony osobistej tomaszkwietniewski.pl, zastępująca WordPressa (szablon Kadence).
Trzy role strony: blog (sprawdzone treści: inwestowanie pasywne, technologie, tipy),
wizytówka osobista z sekcją projektów, baza newslettera (MailerLite - ta sama lista co dotąd).

Strona jest NA ŻYWO od 2026-07-17 (GitHub Pages, deploy automatyczny z push do main).
Stary WordPress na SEOHost usunięty 2026-12-30 (kopia na NAS). Postępowanie przy awarii: `WDROZENIE.md`,
szczegóły DNS i pułapka certyfikatu: pamięć projektu.

## Stan projektu (co już jest zrobione)

- Treść ZMIGROWANA z WordPressa przez REST API: 88 wpisów, 21 podstron, 448 mediów.
- Repo: https://github.com/tomasz-kwietniewski/tomaszkwietniewski-pl (PUBLICZNE, gałąź main;
  `docs/` z prywatnymi notatkami usunięte z repo i z historii przed upublicznieniem).
- Pages CMS podpięty i PRZETESTOWANY end-to-end (panel: app.pagescms.org, konto GitHub Tomasza).
  Save w panelu = commit do main = auto-publikacja.
- Pierwszy NOWY wpis (nie z migracji): `content/wpisy/2026-07-16-pstryk-...md`
  (slug: pstryk-czy-taryfa-strefowa). Źródło: repo `C:\Users\L857K\claude\zuzycie-pradu`.
- **BUILD GOTOWY (2026-07-17):** statyczny generator Eleventy 3 odtwarza design z handoffu
  Claude Design (paczka "Odświeżenie strony Tomasza.zip", handoff v2). Wszystkie 8 widoków
  zbudowane i przetestowane w przeglądarce (Playwright: 0 błędów konsoli, brak poziomego
  scrolla na mobile 375 px, filtr kategorii, donut, e-mail reveal, Pagefind, formularz ML).
  `npm run verify` (build + asercje) przechodzi. OPUBLIKOWANE 2026-07-17.
- **Sekcja "Polecam" (2026-07-31):** hub `/polecam/` (szablon `src/polecam.njk`, kafelki
  `.polecam-*` w style.css) + 7 podstron z polecankami przepisanych z HTML Kadence na czysty
  HTML: ksiazki, podcasty, kanaly-youtube, filmy-i-seriale, dobroczynnosc, polecane-komputery,
  polecane-telefony (adresy `/tematy/...` bez zmian - permalink z `url_stara`). Link "Polecam"
  w nav (po Projektach) i w stopce; przekierowanie `/tematy/` -> `/polecam/` (przekierowania.js).
  Burger nav od 1080 px (pełne menu z Polecam potrzebuje ~1050 px); `.nav__link` ma nowrap.
  verify_build.mjs pilnuje 7 kafelków na hubie; sanity ksiazki sprawdza `polecana-okladka`.
  **Dawne listy wpisów `/tematy/` (2026-10-13):** ciekawostki, geopolityka, cyberbezpieczenstwo
  i tipy były pętlą wpisów Kadence z wcięciami, którą markdown-it renderował jako `<pre><code>`
  (surowy HTML, poziomy scroll na telefonie). Pliki są w `ZASTEPOWANE` (`lib/zrodla.js`),
  adresy przekierowują na `/blog/temat/<kategoria>/`. `/tematy/prywatna-emerytura/` przepisana
  na czysty HTML (wstęp, finansezsensem.pl, lista 15 wpisów, źródła). `verify_build.mjs` łapie
  teraz też code block zaczynający się od `<article|ul|li>` i pilnuje tych przekierowań.
  Polecane telefony i polecane komputery zaktualizowane merytorycznie (stan: październik 2026;
  komputery: sekcja o drożyźnie pamięci i dysków przez AI, laptopy w progach wg PurePC, rady).
- **Polityka prywatności PRZEPISANA (2026-07-17):** zgodna z faktycznym stanem strony
  (newsletter MailerLite, kontakt e-mail, logi GitHub Pages, transfer do USA wg Data Privacy
  Framework, disclaimer wg MAR zamiast uchylonego rozporządzenia MF z 2005). Strona NIE
  ustawia cookies i celowo NIE MA banera zgody - patrz konwencja "strona bez cookies" niżej.

## Jak to zbudowane (Eleventy 3, technologia)

- Silnik: **Eleventy 3.x** (ESM, `eleventy.config.js`), markdown-it z `html:true` renderuje
  HTML wpisów z WP 1:1. Zero frameworków front-end; cały JS strony w `src/assets/js/site.js`.
- **content/ i media/ NIETKNIĘTE** (Pages CMS działa bez zmian). Wpisy i strony czytane jako
  dane globalne (`src/_data/wpisy.js`, `strony.js` przez gray-matter), HTML generują szablony
  paginacyjne (`src/wpisy-strony.njk`, `podstrony.njk`, `przekierowanie.njk`; layouty w
  `src/_includes/`). Logika slug/kategorie/miniatury/media w `lib/*`.
- URL wpisu: slug z frontmatter (fallback nazwa pliku bez daty) -> `/slug/`. Podstrony: ścieżka
  z `url_stara` (zachowuje `/tematy/ksiazki/`). Slug NFD (`%cc%a8`) dekodowany do znaków.
- Kategorie: 5 nowych, mapowanie starych w `lib/kategorie.js` (nieznana = błąd builda).
- Miniatury list (brak w frontmatter): pierwszy `<img>` -> miniatura YouTube (pobierana w build
  do `_yt-cache/`, potem `/media/yt/`) -> placeholder SVG kategorii.
- Obrazek przewodni (hero): layout wpisu renderuje pole `miniatura` jako duży obrazek na górze
  każdego wpisu (jak dawny featured image z WP). `wpisy.js` deduplikuje - usuwa wiodący obrazek
  z treści, gdy to ten sam plik co miniatura (nie wklejać hero ręcznie na początek treści; embed
  YouTube na starcie zostaje). Styl: `.wpis-obraz` w style.css.
- **Bogaty esej SKŁADANY SKRYPTEM (od 2026-08-06):** wpis
  `2026-08-06-finanse-polskiej-pilki.md` nie jest pisany ręcznie - powstaje z
  `docs/artykuly/2026-08-06-finanse-polskiej-pilki/` (`styl.css` + `tresc.html` ze
  znacznikami wykresów + `narzedzia/wykresy.py` generujące SVG z CSV) przez
  `narzedzia/zloz.py`. To odpowiedź na pułapkę rozjazdu CSS z eseju o sporcie: skoro
  `.md` jest artefaktem, nie da się go rozjechać ze źródłem. `zloz.py` blokuje zapis,
  gdy w treści są puste linie wewnątrz `.esej`, długie myślniki albo nie zgadza się
  bilans `<div>`. **Nie edytować tego `.md` ręcznie ani przez Pages CMS.**
  Tak samo powstaje `2026-12-12-prywatna-emerytura-z-pasywnego-inwestowania-w-polsce.md`
  (warsztat o tej samej nazwie w `docs/artykuly/`, liczby liczy `narzedzia/audyt.py`, wykresy
  rysuje w przeglądarce `narzedzia/wykresy.js` na szerokość ekranu, więc na telefonie się nie przewijają).
  Wykresy SVG w eseju o piłce są w kontenerze `.plotno` (przewijanie w poziomie) - bez tego
  wykres 720 px zgnieciony do 240 px na telefonie ma etykiety wielkości 3 px.
- Osadzenia YouTube: build przepisuje `youtube.com/embed` na `youtube-nocookie.com`
  (`lib/media.js`) - film nie zapisuje cookies, dopóki użytkownik nie kliknie play.
  Iframe'y INNE niż YouTube są wycinane z treści w buildzie (`usunObceOsadzenia` -
  oEmbedy WP ładowały zewnętrzne zasoby; zostaje fallback-link z blockquote).
- **Obrazki responsywne (2026-07-25):** shortcode `{% obrazek %}` + filtr `kartaObrazek`
  (`lib/obrazki.js`, @11ty/eleventy-img) generują warianty WebP z srcset/width/height
  do `_img-cache/` (kopiowane po buildzie do `/media/opt/`; cache w CI). UWAGA: async
  shortcode NIE działa w `{% include %}` w pętli (Nunjucks renderuje pusto) - dlatego
  karty używają filtra, a metadane liczy `wpisy.js`. Tabele z treści build owija
  w `.tabela-przewijana` (`opakujTabele`).
- **Strony kategorii:** `/blog/temat/<slug>/` (paginacja `src/blog-temat.njk` po
  `src/_data/kategorieLista.js`) - działają bez JS; filtr JS na /blog/ to nakładka.
  Przekierowania `/category/...` i tagi wpisów celują w te strony.
- Disclaimer inwestycyjny automatyczny pod wpisami "Finanse i emerytura" + w portfelu na O mnie.
- Newsletter: formularz POST na endpoint MailerLite z dawnego embedu (fetch w site.js, sukces
  -> `/dziekuje-bardzo/`). RSS `/feed.xml` + fallback `/feed/`. Wyszukiwarka Pagefind (modal).
  Fonty self-hosted (woff2, `src/assets/fonts/`). Postaw kawę: suppi.pl/tomaszkwietniewski.
- Komendy: `npm run dev` (podgląd z live reload), `npm run build` (clean + Eleventy + Pagefind),
  `npm run check` (test dat + asercje `tools/verify_build.mjs` + kontrola treści
  `tools/sprawdz_wpis.mjs`), `npm run verify` (build + check).
  Podgląd statyczny: launch config `strona-static` (python http.server na `_site`, port 8771).
- **Daty (2026-07-25):** parser `lib/daty.js` - data bez offsetu we frontmatter oznacza
  czas polski (Europe/Warsaw) niezależnie od strefy procesu (runner CI = UTC); brak/błąd
  daty i zduplikowany slug wysadzają build z nazwą pliku. Pages CMS może zapisywać daty
  bez offsetu - parser to obsługuje. Nie pisać dat YAML bez cudzysłowu z offsetem.
- **Publikacja zaplanowana:** wpis z przyszłą datą (frontmatter `date`) jest pomijany
  w buildzie (`src/_data/wpisy.js`) - ukryty (brak strony, /blog/, sitemap, RSS) do czasu.
  Cron w `deploy-pages.yml` (`20 5,6,7,12 * * *` = 07:20/08:20/09:20/14:20 CEST i
  06:20/07:20/08:20/13:20 CET; 12:20 UTC to zapas na zgubiony run) przebudowuje stronę i ujawnia wpis. Podgląd zaplanowanych
  lokalnie: `ELEVENTY_PRZYSZLE=1 npx @11ty/eleventy`. `verify_build.mjs` liczy tylko
  opublikowane i pilnuje, że zaplanowane NIE wyciekły do `_site`. Publikacja natychmiastowa
  = data bieżąca/przeszła. UWAGA: GitHub wyłącza cron po 60 dniach bez commitów - po dłuższej
  przerwie przed zaplanowaniem wpisu odpalić ręcznie Run workflow (szczegóły: WDROZENIE.md).
- **Publikacja o konkretnej godzinie (od 2026-12-11): na cron NIE można liczyć.** Od 24.11 do
  10.12.2026 GitHub uruchamiał go zwykle raz dziennie, ok. 15-18 czasu polskiego. Gdy godzina ma
  znaczenie, po pushu wpisu uzbroić workflow `publikacja-o-czasie.yml`. Wait timer środowiska
  ustawić tak, żeby minął 5-30 minut przed publikacją, resztę job przesypia sam:
  ```bash
  KIEDY="2026-12-12 08:12"; SLUG="slug-wpisu"
  MIN=$(python -c "import datetime as d;print(int((d.datetime.fromisoformat('$KIEDY')-d.datetime.now()).total_seconds()/60)-10)")
  gh api -X PUT repos/tomasz-kwietniewski/tomaszkwietniewski-pl/environments/publikacja-o-czasie -F wait_timer=$MIN
  gh workflow run publikacja-o-czasie.yml --ref main -f kiedy="$KIEDY" -f slug="$SLUG"
  ```
  Wpis pojawia się ok. 2-3 minuty po `KIEDY` (tyle trwa build i deploy). Minuty liczy Python, bo `date` w Git Bash
  nie zna strefy Europe/Warsaw (podstawia GMT). Odwołanie: anulować run
  i zmienić datę wpisu, bo cron też go ujawni.
- **Wpis archiwalny (data cofnięta w przeszłość, od 2026-08-06):** reprint starej treści
  dostaje `date` z epoki oryginału i `modified` z realną datą przeniesienia. Skutek: wpis
  ląduje na dole `/blog/` (sortowanie tylko po `date`), NIE trafia na stronę główną
  (`src/index.njk` bierze `wpisy | take(4)`) ani do `feed.xml` (20 najnowszych), ale JEST
  w sitemapie, w kategorii i w Pagefind. `modified` daje poprawny `<lastmod>`
  (`src/sitemap.njk`), więc Google widzi stronę jako nową mimo starej daty publikacji -
  bez tego świeżo dodany wpis z datą sprzed lat może się nie zaindeksować. Na stronie wpisu
  `modified` nie jest wyświetlane, czytelnik widzi tylko starą datę - dlatego taki wpis
  musi mieć w treści notę wyjaśniającą, skąd ta data. Wzorzec: `pojednanie-kibicow-2005`.

## Struktura

| Ścieżka | Co to |
|---|---|
| `content/wpisy/` | wpisy blogowe, format: `RRRR-MM-DD-slug.md` (frontmatter YAML + treść HTML z WP) |
| `content/strony/` | podstrony (o-mnie, kontakt, zestawienia typu ksiazki/podcasty) |
| `media/` | obrazki z wp-content/uploads, struktura RRRR/MM; treści linkują względnie `media/...` |
| `docs/` | **warsztat artykułów - POZA GITEM** (`.gitignore`): źródła, recenzje, notatki. Schemat: `docs/README.md` |
| `.pages.yml` | konfiguracja panelu Pages CMS |
| `demo/momentum/` | plansza demo aplikacji Momentum Strategy (statyczny HTML + CSS + Chart.js), kopiowana passthrough pod `/projekty/momentum-demo/`. **Artefakt - nie edytować ręcznie.** Generuje repo `momentum-strategy`: `python scripts/build_demo.py --real-gem --out <ten katalog>`. **Workflow deployu przelicza ją przy każdym runie** (push + 3x cron): pobiera prywatne repo kluczem deploy tylko do odczytu (sekret `MOMENTUM_DEPLOY_KEY`; publiczna część klucza w Deploy keys repo momentum-strategy), notowania z yfinance. Awaria = publikacja wersji zacommitowanej (fallback, data „stan na” w banerze) + ostrzeżenie w runie. GEM, momentum, historia sygnałów, krzywa kapitału, Larsson: prawdziwe notowania, sygnał regułą (nie stan aplikacji); pozycje, transakcje, skan, watchlista: przykładowe. `noindex`, poza Pagefind; `verify_build.mjs` pilnuje banera i linku z /projekty/ i wypisuje datę planszy |
| `demo/energia/` | klikalne demo Panelu energii domu na DANYCH SYNTETYCZNYCH (prawdziwy panel energia.kwietniewscy.pl jest prywatny), passthrough pod `/projekty/energia-demo/`. **Artefakt - nie edytować ręcznie.** Generuje prywatne repo `zuzycie-pradu`: `python panel/demo/generuj_dane.py`, potem `cd panel/web; npm run build:demo` i kopia całego `panel/demo/dist` tutaj. Bez serwera i bez zapytań zewnętrznych (scenariusze „Teraz” w przeglądarce). `noindex`, poza Pagefind; `verify_build.mjs` pilnuje noindex, `"demo": true` w `data/meta.json`, braku nazwy miejscowości i linku z /projekty/. Odświeżać, gdy zmieni się wygląd panelu (dane się nie starzeją, data końca jest w stopce) |
| `demo/przypomnienia/` | klikalne demo systemu przypomnień na ZMYŚLONYCH sprawach (prawdziwy rejestr jest prywatny), passthrough pod `/projekty/przypomnienia-demo/`. **Artefakt - nie edytować ręcznie.** Generuje prywatne repo `synology-nas`: `python -X utf8 przypomnienia/demo/zbuduj_demo.py <ten katalog>`, z prawdziwego kodu strony. Jeden plik, bez zapytań sieciowych. `noindex`, poza Pagefind; `verify_build.mjs` pilnuje noindex, znacznika demo, braku prywatnych adresów i linku z /projekty/ |
| `materialy/newsletter/` | materiały tylko dla czytelników newslettera, kopiowane passthrough pod `/newsletter/RRRR-MM/<temat>/` (`index.html` + PDF obok, wspólny `RRRR-MM/dokument.css`). Samodzielne strony `noindex`, bez `data-pagefind-body`, poza sitemapą i blogiem - wejście tylko z linku w mailu. Ten sam HTML jest źródłem PDF: po zmianie treści wygenerować PDF ponownie (skill `dokument-html-pdf`, potem zmiana nazwy `index.pdf` na nazwę z linku „Pobierz PDF”) i obejrzeć strony. `verify_build.mjs` pilnuje noindex, braku Pagefind, istnienia PDF i braku w sitemapie. Pierwsze: 2026-10 (Trade Republic, ETF w kopercie ślubnej). Treść maila nie jest w repo: `docs/newslettery/` |
| `tools/sprawdz_wpis.mjs` | kontrola treści w `npm run check`: offset w datach (pułapka Pages CMS), interpunkcja nowych wpisów, bogate eseje (puste linie w `.esej`, `<pre><code>`, 1x h1) + ostrzeżenie o zmianie `<style>` |
| `tools/migracja/` | archiwalne skrypty migracji z WP (`export_wp.py`, `fix_entities.py` i inne; opis w `tools/migracja/README.md`; stary WP usunięty 2026-12-30) |

## Frontmatter wpisu

```yaml
title: "..."           # tytuł
slug: "..."            # OPCJONALNY - zwykle brak; regułę patrz niżej
date: "2026-05-02T09:15:13"     # oryginalna data publikacji - NIE nadpisywać
modified: "..."
url_stara: "https://tomaszkwietniewski.pl/slug/"  # do mapy przekierowań 301
typ: "wpis"            # albo "strona"
kategorie: ["..."]     # stare wpisy mają stare nazwy kategorii
excerpt: "..."         # zajawka na listy wpisów
```

## REGUŁA SLUGA (kluczowa dla builda)

Adres URL wpisu = frontmatter `slug`, a gdy pusty - **nazwa pliku bez daty i .md**
(np. `2026-05-02-jak-za-1150-zl-...md` -> `/jak-za-1150-zl-.../`). Wpisy są bezpośrednio
pod domeną (bez prefiksu /blog/), tak jak na starym WP - zachowuje SEO bez przekierowań.

## Pages CMS - zasady i pułapki (sprawdzone w praktyce i w kodzie źródłowym)

- Nazwa pliku generuje się PRZY ZAPISIE z tytułu, slugifikowana automatycznie
  (slugify lower+strict, transliteracja polskich znaków). Szablon: `{year}-{month}-{day}-{fields.title}.md`.
- **PUŁAPKA: nigdy nie dodawaj `field: create` do filename** - panel zamraża wtedy nazwę
  pliku w chwili otwarcia formularza (pusty tytuł -> plik `2026-07-16-.md`). Przerobione
  na własnej skórze, 2x. Czysty szablon string = generowanie przy zapisie.
- Przepływ Tomasza dla nowego wpisu: tytuł + treść + kategorie + Save. Nic więcej.
- Kategorie w .pages.yml: 5 NOWYCH (Finanse i emerytura, Technologie i dom, Polecam,
  Tipy ułatwiające życie, Ciekawostki / świat) do nowych wpisów + 9 starych z WP,
  żeby dało się edytować zmigrowane wpisy. Mapowanie starych na nowe: `lib/kategorie.js`.
- Stare wpisy mają treść HTML (bloki Gutenberga) - edytor rich-text może przy zapisie
  uprościć znaczniki (klasy wp-block-*). Niegroźne, nowa strona ich nie używa.
- Zapis w panelu = commit do main = od razu publikacja na produkcję.

## Publikacja - ZROBIONA (2026-07-17)

Strona live na GitHub Pages: repo publiczne (docs/ wycięte z historii), workflow
`.github/workflows/deploy-pages.yml` (trigger: push do main), domena przez passthrough
`CNAME.gotowy` -> `CNAME`, DNS apex na rekordy A GitHuba (panel SEOHost). Rollback,
szczegóły DNS i pułapka certyfikatu HTTPS: pamięć projektu + `WDROZENIE.md`.
Sitemap zgłoszony w Search Console (2026-07-17). Robots.txt też na niego wskazuje.

**PUŁAPKA: push do `main` nie zawsze wywołuje deploy.** 2026-08-06 dwa pushe (`bba0a59`
i `5f4e935`) wylądowały na `origin/main`, workflow był `active`, a GitHub Actions nie
utworzyło dla nich uruchomienia - żadnego śladu w API. Przyczyna: **awaria GitHuba**
(status Actions i Pages `major_outage`, opóźnione dostarczanie webhooków). `workflow_dispatch`
działał normalnie i to nim wdrożyliśmy wpis, bo ręczne zlecenie nie idzie przez webhooka.

Wniosek na stałe: **zielony push nie jest dowodem publikacji.** Po każdym wdrożeniu sprawdzić,
czy run w ogóle powstał, a jeśli nie - zlecić ręcznie i dopiero potem potwierdzać efekt
na produkcji. Dotyczy to też zapisów z Pages CMS: one publikują przez ten sam trigger,
więc w czasie awarii Tomasz zapisze wpis w panelu i nic się nie opublikuje.

```bash
gh run list --limit 3
gh workflow run "Deploy na GitHub Pages" --ref main
```

## Konwencje (obowiązują w całym projekcie)

- Interpunkcja: zwykły dywiz `-`, NIGDY długie myślniki (em/en dash), bez strzałek,
  wielokropków-znaków; pełna polszczyzna z diakrytykami. (Szczegóły: globalny CLAUDE.md.)
- Zachowywać oryginalne daty publikacji i slugi zmigrowanych treści.
- Treści o inwestowaniu: obowiązkowy disclaimer.
- **STRONA BEZ COOKIES:** zero analityki, trackerów i skryptów zewnętrznych. Nie osadzać
  iframe'ów zapisujących cookies (playery Spotify/anchor.fm podmienione na linki 2026-07-17;
  YouTube tylko przez nocookie - robi to build). Każda nowa integracja zbierająca dane
  (analityka, komentarze, osadzenia) = obowiązkowa aktualizacja polityki prywatności
  i pytanie o baner zgody (unikać - brak banera to atut strony).
- **Warsztat artykułu idzie do `docs/`, NIGDY do `content/`.** `content/wpisy/` zawiera
  wyłącznie pliki `.md` (to katalog kolekcji Pages CMS, a repo jest publiczne - materiały
  źródłowe i raporty PDF nie mogą tam trafić). Jeden folder w `docs/artykuly/` = jeden wpis,
  nazwa folderu = nazwa pliku `.md` bez rozszerzenia; tematy bez daty publikacji w
  `docs/pomysly/`. Schemat i mapa zawartości: `docs/README.md`.
- Ton tekstów: prosto, po ludzku, bez patosu i sprzedażowego języka. Przy pisaniu i redagowaniu wpisów na blog używaj wspólnego skilla `styl-tomasza` (`C:\Users\L857K\.claude\skills\styl-tomasza\SKILL.md`) w parze z `C:\Users\L857K\.claude\rules\pisanie-artykulow.md`.
- Weryfikacja przed "gotowe": realne uruchomienie + testy w przeglądarce (asercje DOM,
  konsola bez błędów), nie tylko "kompiluje się".

## Ekosystem (linki powiązane ze stroną)

github.com/tomasz-kwietniewski | misjamada.pl | najlepsipilkarze.tomaszkwietniewski.pl |
pedalowaniezsensem.tomaszkwietniewski.pl (archiwum 2014, od 2026-12-30 statyczne, osobne prywatne repo; domena pedalowaniezsensem.pl WYGASŁA) |
przeglad.tomaszkwietniewski.pl | momentum.kwietniewscy.pl (NAS przez tunel Cloudflare, za logowaniem Cloudflare Access; dawny adres momentum.tomaszkwietniewski.pl nie ma już DNS). Kafelek na Projektach prowadzi od 2026-10-06 do planszy demo `/projekty/momentum-demo/` (GEM i Larsson z prawdziwych notowań, pozycje przykładowe), prawdziwy panel jako link drugorzędny |
finansezsensem.pl (usługa konsultacji finansowych, live od 2026-07-20; kafelek na Projektach,
wzmianka na /tematy/prywatna-emerytura/ i link w "Kim jestem" na stronie głównej) |
Google Play: aplikacja "Hormon Wzrostu Dawkowanie" | kontakt@tomaszkwietniewski.pl
