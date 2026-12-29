// Asercje po buildzie (_site/). Uruchamiane lokalnie i w CI: node tools/verify_build.mjs
// Kończy się kodem 1 przy pierwszej klasie błędów.

import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { parsujDate } from "../lib/daty.js";
import { ZASTEPOWANE, slugWpisu, permalinkStrony } from "../lib/zrodla.js";

const SITE = "_site";
let bledy = 0;
const blad = (msg) => { console.error("BŁĄD: " + msg); bledy++; };
const ok = (msg) => console.log("OK: " + msg);

// ---------- 1. Każdy wpis i podstrona ma plik wyjściowy ----------
const wpisyPliki = readdirSync("content/wpisy").filter((f) => f.endsWith(".md"));
const TERAZ = Date.now();
let wpisowOk = 0, zaplanowane = 0;
for (const plik of wpisyPliki) {
  const { data: fm } = matter(readFileSync(path.join("content/wpisy", plik), "utf8"));
  const slug = slugWpisu(fm, plik);
  const wyjscie = path.join(SITE, slug, "index.html");
  // Wpisy zaplanowane na przyszłość nie są budowane (patrz src/_data/wpisy.js).
  // Asercja negatywna: gdyby taki wpis MIAŁ plik wyjściowy, to wyciek (np. artefakt
  // po podglądzie ELEVENTY_PRZYSZLE=1 bez wyczyszczenia _site).
  if (parsujDate(fm.date, plik).getTime() > TERAZ) {
    zaplanowane++;
    if (existsSync(wyjscie)) blad(`wpis zaplanowany ${plik} wyciekł do builda (${wyjscie} istnieje)`);
    continue;
  }
  if (existsSync(wyjscie)) wpisowOk++;
  else blad(`brak pliku wyjściowego dla wpisu ${plik} (oczekiwano ${wyjscie})`);
}
const opublikowane = wpisyPliki.length - zaplanowane;
if (wpisowOk === opublikowane) ok(`wpisy: ${wpisowOk}/${opublikowane} zbudowane${zaplanowane ? ` (+${zaplanowane} zaplanowane)` : ""}`);

const stronyPliki = readdirSync("content/strony").filter((f) => f.endsWith(".md") && !ZASTEPOWANE.has(f));
let stronOk = 0;
for (const plik of stronyPliki) {
  const { data: fm } = matter(readFileSync(path.join("content/strony", plik), "utf8"));
  const sciezka = permalinkStrony(fm, plik);
  const wyjscie = path.join(SITE, sciezka, "index.html");
  if (existsSync(wyjscie)) stronOk++;
  else blad(`brak pliku wyjściowego dla podstrony ${plik} (oczekiwano ${wyjscie})`);
}
if (stronOk === stronyPliki.length) ok(`podstrony: ${stronOk}/${stronyPliki.length} zbudowane`);

// Widoki główne + techniczne
for (const p of ["index.html", "blog/index.html", "projekty/index.html", "polecam/index.html", "o-mnie/index.html", "newsletter/index.html", "wsparcie/index.html", "kontakt/index.html", "404.html", "feed.xml", "feed/index.html", "sitemap.xml", "robots.txt", "CNAME"]) {
  if (!existsSync(path.join(SITE, p))) blad(`brak ${p}`);
}
ok("widoki główne i pliki techniczne obecne");

// Hub /polecam/ linkuje wszystkie podstrony z polecankami
const polecamHtml = readFileSync(path.join(SITE, "polecam", "index.html"), "utf8");
const polecamCele = ["/tematy/ksiazki/", "/tematy/podcasty/", "/tematy/kanaly-youtube/", "/tematy/filmy-i-seriale/", "/tematy/dobroczynnosc/", "/tematy/polecane-komputery/", "/tematy/polecane-telefony/"];
const polecamBraki = polecamCele.filter((c) => !polecamHtml.includes(`href="${c}"`));
if (polecamBraki.length) blad(`/polecam/ nie linkuje: ${polecamBraki.join(", ")}`);
else ok(`/polecam/: ${polecamCele.length} kafelków z linkami`);

// Dawne listy wpisów /tematy/... przekierowują na strony kategorii (przekierowania.js)
const tematyPrzek = {
  ciekawostki: "ciekawostki-swiat",
  geopolityka: "ciekawostki-swiat",
  cyberbezpieczenstwo: "technologie-i-dom",
  tipy: "tipy-ulatwiajace-zycie",
};
let tematyZle = 0;
for (const [stary, kat] of Object.entries(tematyPrzek)) {
  const p = path.join(SITE, "tematy", stary, "index.html");
  const cel = `/blog/temat/${kat}/`;
  const tresc = existsSync(p) ? readFileSync(p, "utf8") : "";
  if (!tresc.includes(`url=${cel}"`)) { blad(`/tematy/${stary}/ nie przekierowuje na ${cel}`); tematyZle++; }
  if (!existsSync(path.join(SITE, "blog", "temat", kat, "index.html"))) { blad(`brak celu ${cel}`); tematyZle++; }
}
if (!tematyZle) ok(`/tematy/: ${Object.keys(tematyPrzek).length} dawne listy wpisów przekierowane na kategorie`);
// /tematy/prywatna-emerytura/ nie ma kafelka ani pozycji w menu - jedyne wejście to link z O mnie
const oMnieHtml = readFileSync(path.join(SITE, "o-mnie", "index.html"), "utf8");
if (!oMnieHtml.includes('href="/tematy/prywatna-emerytura/"')) blad("/o-mnie/ nie linkuje do /tematy/prywatna-emerytura/ - strona zostanie bez wejścia");
else ok("/o-mnie/ linkuje do /tematy/prywatna-emerytura/");

// /wsparcie/ kieruje na Suppi (bez pozostałości po buycoffee.to)
const wsparcieHtml = readFileSync(path.join(SITE, "wsparcie", "index.html"), "utf8");
if (!wsparcieHtml.includes('href="https://suppi.pl/tomaszkwietniewski"')) blad("/wsparcie/ nie linkuje do https://suppi.pl/tomaszkwietniewski");
else if (wsparcieHtml.includes("buycoffee.to")) blad("/wsparcie/ nadal zawiera buycoffee.to");
else ok("/wsparcie/: link do Suppi (bez buycoffee.to)");

// Materiały dla czytelników newslettera (passthrough z materialy/newsletter): każdy ma
// index.html z noindex i bez data-pagefind-body, a PDF, do którego linkuje, istnieje.
const matDir = path.join(SITE, "newsletter");
let materialow = 0;
for (const miesiac of existsSync(matDir) ? readdirSync(matDir).filter((d) => /^\d{4}-\d{2}$/.test(d)) : []) {
  for (const temat of readdirSync(path.join(matDir, miesiac)).filter((d) => statSync(path.join(matDir, miesiac, d)).isDirectory())) {
    const adres = `/newsletter/${miesiac}/${temat}/`;
    const plik = path.join(matDir, miesiac, temat, "index.html");
    if (!existsSync(plik)) { blad(`${adres}: brak index.html`); continue; }
    const html = readFileSync(plik, "utf8");
    const pdf = (html.match(/href="([^"]+\.pdf)"/) || [])[1];
    if (!html.includes('name="robots" content="noindex"')) blad(`${adres}: brak noindex`);
    else if (html.includes("data-pagefind-body")) blad(`${adres}: trafi do wyszukiwarki (data-pagefind-body)`);
    else if (!pdf || !existsSync(path.join(matDir, miesiac, temat, pdf))) blad(`${adres}: brak linku do PDF albo pliku PDF`);
    else materialow++;
  }
}
const sitemapXml = readFileSync(path.join(SITE, "sitemap.xml"), "utf8");
if (/\/newsletter\/\d{4}-\d{2}\//.test(sitemapXml)) blad("materiały newslettera wyciekły do sitemap.xml");
if (materialow) ok(`materiały newslettera: ${materialow} (noindex, PDF obok, poza wyszukiwarką i sitemapą)`);

// Plansza demo Momentum (passthrough z demo/momentum, w CI przeliczana z prawdziwych
// notowań): komplet plików, baner, noindex i link z /projekty/. Tryb i data tylko
// raportowane - stara wersja to fallback po awarii pobrania, nie błąd builda.
const demoDir = path.join(SITE, "projekty", "momentum-demo");
const demoBraki = ["index.html", "momentum-demo.css", "chart.umd.min.js"].filter((p) => !existsSync(path.join(demoDir, p)));
if (demoBraki.length) blad(`plansza demo Momentum: brak ${demoBraki.join(", ")}`);
else {
  const demoHtml = readFileSync(path.join(demoDir, "index.html"), "utf8");
  const projektyHtml = readFileSync(path.join(SITE, "projekty", "index.html"), "utf8");
  if (!demoHtml.includes('id="demo-baner"') || !/dane przykładowe/i.test(demoHtml)) blad("plansza demo Momentum: brak banera z informacją o danych przykładowych");
  else if (!demoHtml.includes('name="robots" content="noindex"')) blad("plansza demo Momentum: brak noindex");
  else if (/<form|\/login/.test(demoHtml)) blad("plansza demo Momentum: formularz albo link logowania");
  else if (!projektyHtml.includes('href="/projekty/momentum-demo/"')) blad("/projekty/ nie linkuje planszy demo Momentum");
  else {
    const stan = (demoHtml.match(/stan na ([\d-]+ [\d:]+)/) || [])[1];
    ok(`plansza demo Momentum: pliki, baner, noindex, link z /projekty/ (${stan ? `GEM z notowań, stan na ${stan}` : "dane w pełni przykładowe"})`);
  }
}

// Demo Panelu energii (passthrough z demo/energia): build Vite z danymi syntetycznymi.
// Pilnujemy noindex, znacznika demo w danych i linku z /projekty/.
{
  const dir = path.join(SITE, "projekty", "energia-demo");
  const braki = ["index.html", "data/meta.json", "data/dni.json"].filter((p) => !existsSync(path.join(dir, p)));
  if (braki.length) blad(`demo Panelu energii: brak ${braki.join(", ")}`);
  else {
    const html = readFileSync(path.join(dir, "index.html"), "utf8");
    const meta = JSON.parse(readFileSync(path.join(dir, "data", "meta.json"), "utf8"));
    const projektyHtml = readFileSync(path.join(SITE, "projekty", "index.html"), "utf8");
    if (!html.includes('name="robots" content="noindex"')) blad("demo Panelu energii: brak noindex");
    else if (meta.demo !== true) blad("demo Panelu energii: meta.json bez znacznika demo (czy to nie prawdziwe dane?)");
    else if (/Musuł/.test(html)) blad("demo Panelu energii: nazwa miejscowości w HTML");
    else if (/src="\/|href="\/assets/.test(html)) blad("demo Panelu energii: ścieżki bezwzględne (build bez --mode demo?)");
    else if (!projektyHtml.includes('href="/projekty/energia-demo/"')) blad("/projekty/ nie linkuje demo Panelu energii");
    else ok(`demo Panelu energii: noindex, dane syntetyczne ${meta.od.slice(0, 10)} - ${meta.do.slice(0, 10)}, link z /projekty/`);
  }
}

// Demo systemu przypomnień (passthrough z demo/przypomnienia): jeden plik na zmyślonych sprawach.
{
  const plik = path.join(SITE, "projekty", "przypomnienia-demo", "index.html");
  if (!existsSync(plik)) blad("demo przypomnień: brak index.html");
  else {
    const html = readFileSync(plik, "utf8");
    const projektyHtml = readFileSync(path.join(SITE, "projekty", "index.html"), "utf8");
    if (!html.includes('name=robots content="noindex"')) blad("demo przypomnień: brak noindex");
    else if (!html.includes("data-demo=przypomnienia") || !html.includes("Wszystkie sprawy są zmyślone")) blad("demo przypomnień: brak znacznika demo");
    else if (/Musuł|192\.168\.|100\.\d+\.\d+\.\d+|kwietniewscy\.pl/.test(html)) blad("demo przypomnień: prywatny adres w HTML");
    else if (!projektyHtml.includes('href="/projekty/przypomnienia-demo/"')) blad("/projekty/ nie linkuje demo przypomnień");
    else ok("demo przypomnień: noindex, znacznik zmyślonych danych, link z /projekty/");
  }
}

// /blog/ musi listować wszystkie opublikowane wpisy. Łapie regresję typu
// "async w include+for renderuje pustą siatkę" - strona istnieje, kart brak.
const blogHtml = readFileSync(path.join(SITE, "blog", "index.html"), "utf8");
const kartyNaBlogu = (blogHtml.match(/class="karta-wpisu"/g) || []).length;
if (kartyNaBlogu !== opublikowane) blad(`/blog/ ma ${kartyNaBlogu} kart wpisów, oczekiwano ${opublikowane}`);
else ok(`/blog/: ${kartyNaBlogu} kart wpisów`);

// ---------- 2. Odwołania do /media/ i /assets/ wskazują istniejące pliki ----------
function htmlPliki(dir) {
  const wynik = [];
  for (const el of readdirSync(dir)) {
    const pelna = path.join(dir, el);
    if (statSync(pelna).isDirectory()) wynik.push(...htmlPliki(pelna));
    else if (el.endsWith(".html")) wynik.push(pelna);
  }
  return wynik;
}

const html = htmlPliki(SITE);
let brakujaceMedia = 0;
let relatywneMedia = 0;
const sprawdzone = new Set();
for (const plik of html) {
  const tresc = readFileSync(plik, "utf8");
  // relatywne "media/ w atrybutach = przegapione przez rewrite
  if (/\s(?:src|href|poster)="media\//.test(tresc)) {
    blad(`relatywny adres "media/..." w ${plik}`);
    relatywneMedia++;
  }
  const adresy = [...tresc.matchAll(/\s(?:src|href|poster)="(\/(?:media|assets)\/[^"]+)"/g)].map((m) => m[1]);
  const zSrcset = [...tresc.matchAll(/\ssrcset="([^"]*)"/g)].flatMap((m) =>
    m[1].split(",").map((c) => c.trim().split(/\s+/)[0]).filter((u) => u.startsWith("/media/") || u.startsWith("/assets/"))
  );
  for (const adres of [...adresy, ...zSrcset]) {
    const czysty = decodeURIComponent(adres.split("?")[0].split("#")[0]);
    if (sprawdzone.has(czysty)) continue;
    sprawdzone.add(czysty);
    if (!existsSync(path.join(SITE, czysty))) {
      blad(`brak pliku: ${czysty} (użyty m.in. w ${plik})`);
      brakujaceMedia++;
    }
  }
}
if (!brakujaceMedia && !relatywneMedia) ok(`media+assets: ${sprawdzone.size} unikalnych adresów - wszystkie istnieją`);

// ---------- 3. Sanity 1:1 - charakterystyczne fragmenty treści przeszły przez markdown-it ----------
const sanity = [
  { plik: "pocket/index.html", fragment: "wp-block-paragraph" },
  { plik: "pstryk-czy-taryfa-strefowa/index.html", fragment: "<table" },
  { plik: "tematy/ksiazki/index.html", fragment: "polecana-okladka" },
];
for (const s of sanity) {
  const p = path.join(SITE, s.plik);
  if (!existsSync(p)) { blad(`sanity: brak ${s.plik}`); continue; }
  const tresc = readFileSync(p, "utf8");
  if (!tresc.includes(s.fragment)) blad(`sanity: w ${s.plik} brak fragmentu "${s.fragment}" - treść zmanglowana?`);
}
// wykrycie zmanglowanego HTML: <p> zamienione na code block
let zCodeBlokiem = 0;
for (const plik of html) {
  const tresc = readFileSync(plik, "utf8");
  // article/ul/li: pętle wpisów Kadence z wcięciami (tak rozjechały się dawne /tematy/tipy/ i inne)
  const m = tresc.match(/<pre><code>\s*&lt;(p|div|figure|style|article|ul|li)[\s&]/);
  if (m) { blad(`markdown-it zamienił HTML w code block: ${plik}`); zCodeBlokiem++; }
}
if (!zCodeBlokiem) ok("sanity 1:1 treści przeszło");

// ---------- 4. Feed i sitemap ----------
const feed = readFileSync(path.join(SITE, "feed.xml"), "utf8");
if (!feed.startsWith("<?xml")) blad("feed.xml nie zaczyna się od deklaracji XML");
const itemy = (feed.match(/<item>/g) || []).length;
// Feed bierze take(20) najnowszych opublikowanych - dokładna liczba, nie próg.
const oczekiwaneItemy = Math.min(20, opublikowane);
if (itemy !== oczekiwaneItemy) blad(`feed.xml ma ${itemy} pozycji, oczekiwano ${oczekiwaneItemy}`);
const niedomkniete = (feed.match(/<item>/g) || []).length !== (feed.match(/<\/item>/g) || []).length;
if (niedomkniete) blad("feed.xml: niedomknięte <item>");
if (/&(?!amp;|lt;|gt;|quot;|apos;|#)/.test(feed)) blad("feed.xml: niezaescapowany znak & - XML może się nie parsować");
ok(`feed.xml: ${itemy} pozycji`);

const sitemapa = readFileSync(path.join(SITE, "sitemap.xml"), "utf8");
const loce = (sitemapa.match(/<loc>/g) || []).length;
const oczekiwaneLoce = opublikowane + (stronyPliki.length - 1) + 8 + 5; // bez noindex dziekuje-bardzo, + 8 widoków + 5 kategorii
if (!sitemapa.includes("<loc>https://tomaszkwietniewski.pl/polecam/</loc>")) blad("sitemap.xml: brak /polecam/");
if (loce < oczekiwaneLoce) blad(`sitemap.xml ma ${loce} adresów, oczekiwano co najmniej ${oczekiwaneLoce}`);
else ok(`sitemap.xml: ${loce} adresów`);

// Higiena SEO: 404 z noindex i bez canonicala, brak .svg w og:image, komplet obrazków na /projekty/
const html404 = readFileSync(path.join(SITE, "404.html"), "utf8");
if (!html404.includes('name="robots" content="noindex"')) blad("404.html: brak noindex");
if (html404.includes('rel="canonical"')) blad("404.html: nie powinien mieć rel=canonical");
let ogSvg = 0;
for (const plik of html) {
  const tresc = readFileSync(plik, "utf8");
  if (/property="og:image" content="[^"]+\.svg"/.test(tresc)) { blad(`og:image wskazuje na SVG w ${plik}`); ogSvg++; }
}
const projektyHtmlSpr = readFileSync(path.join(SITE, "projekty", "index.html"), "utf8");
const oknoImg = (projektyHtmlSpr.match(/class="okno-podgladu__obrazek/g) || []).length;
if (oknoImg !== 15) blad(`/projekty/: wyrenderowano ${oknoImg} obrazków w oknach podglądu, oczekiwano 15`);
if (!ogSvg && oknoImg === 15) ok("SEO i /projekty/: 404 noindex, brak SVG w og:image, 15/15 obrazków w oknach podglądu");

// ---------- 5. Pagefind ----------
if (!existsSync(path.join(SITE, "pagefind", "pagefind-ui.js"))) blad("brak indeksu Pagefind (uruchom npm run build, nie sam eleventy)");
else ok("indeks Pagefind obecny");

// ---------- Wynik ----------
if (bledy) {
  console.error(`\n${bledy} błędów weryfikacji.`);
  process.exit(1);
}
console.log("\nWeryfikacja builda: wszystko OK.");
