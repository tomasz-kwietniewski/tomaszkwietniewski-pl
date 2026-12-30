# Wdrożenie i runbook awaryjny

Strona jest WDROŻONA i live od 2026-07-17 (GitHub Pages, deploy automatyczny
z push do main). Ten plik to runbook na wypadek awarii - kroki wdrożeniowe
zostały wykonane i NIE należy ich powtarzać (historia: git log, pamięć projektu).

## Stan produkcji

- Hosting: GitHub Pages, repo publiczne `tomasz-kwietniewski/tomaszkwietniewski-pl`,
  workflow `.github/workflows/deploy-pages.yml` (push do main + cron 4x dziennie + ręcznie).
- Domena: apex `tomaszkwietniewski.pl`, rekordy A w panelu DNS SEOHost na adresy GitHuba:
  185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
  (+ AAAA 2606:50c0:8000..8003::153). Plik CNAME przez passthrough `CNAME.gotowy` -> `CNAME`.
- Stary WordPress na SEOHost został USUNIĘTY 2026-12-30. Kopia plików i bazy leży na domowym NAS. Na SEOHost zostają
  DNS i poczta domeny, więc domeny w panelu nie usuwać.

## Rollback

Powrotu do WordPressa przez zmianę DNS już nie ma.

- Zepsuta zmiana w treści lub kodzie: `git revert` i push do main.
- Dłuższa awaria GitHub Pages: `npm run build`, wgrać `_site/` do `public_html` domeny na SEOHost i ustawić
  rekord A apexu na 188.210.222.8. Potem sprawdzić certyfikat SSL na hostingu. Tej ścieżki nie testowano.

## Awaria builda / deployu (strona stoi, deploy nie przechodzi)

- Zakładka Actions -> ostatni run "Deploy na GitHub Pages" -> logi kroku
  "Weryfikacja builda" (asercje `tools/verify_build.mjs` mówią wprost, co pękło).
- Deploy można odpalić ręcznie: Actions -> Run workflow (workflow_dispatch).
- UWAGA CRON: GitHub wyłącza harmonogramy (schedule) w repo bez commitów przez
  60 dni. Po dłuższej przerwie w publikowaniu wpis zaplanowany może się nie
  opublikować - wtedy ręczny Run workflow (i to od razu resetuje licznik).

## Kontrola po zmianach DNS / większych zmianach

- Strona główna, kilka wpisów, `/feed.xml`, wpis ze slugiem NFD
  (`/wojna-energetyczna-czy-polska-jest-bezpieczna-piotr-maciążek-wywiad/`),
  stary adres kategorii (`/category/inwestowanie/` - ma przekierować).
- `https://` wymuszone (Settings -> Pages -> Enforce HTTPS).
- Search Console: sitemap zgłoszony 2026-07-17.

## Uwaga o `site.url`

`src/_data/site.js` ma `url: https://tomaszkwietniewski.pl` na sztywno - canonicale
i OG wskazują produkcję nawet przy podglądzie na `*.github.io`, co chroni SEO.
Nie zmieniaj tego.
