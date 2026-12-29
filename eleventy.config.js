import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import path from "node:path";
import { SLUGI } from "./lib/kategorie.js";
import { odmianaWpisow } from "./lib/zrodla.js";
import {
  metadaneObrazka,
  htmlObrazka,
  wyczyscAktywneObrazki,
  aktywnePlikiObrazkow,
} from "./lib/obrazki.js";

export default function (eleventyConfig) {
  // Treść i media pozostają nietknięte w repo; do wyjścia kopiujemy tylko to, co publiczne.
  eleventyConfig.addPassthroughCopy({ "media": "media" });
  // Zasoby frontowe jawnie - bez kopiowania ciężkich oryginałów PNG/JPG (hormon-feature.png,
  // pilkarze-kolaz.png, thumb1.png, portret.jpg), z których strona korzysta wyłącznie
  // przez warianty WebP w /media/opt/. plaza.jpg zostaje jako fallback og:image.
  eleventyConfig.addPassthroughCopy({ "src/assets/css": "assets/css" });
  eleventyConfig.addPassthroughCopy({ "src/assets/fonts": "assets/fonts" });
  eleventyConfig.addPassthroughCopy({ "src/assets/js": "assets/js" });
  eleventyConfig.addPassthroughCopy({ "src/assets/img/*.svg": "assets/img" });
  eleventyConfig.addPassthroughCopy({ "src/assets/img/plaza.jpg": "assets/img/plaza.jpg" });
  eleventyConfig.addPassthroughCopy({ "src/assets/img/projekty/*.webp": "assets/img/projekty" });
  // Miniatury YouTube pobrane w trakcie builda (lib/miniatury.js).
  eleventyConfig.addPassthroughCopy({ "_yt-cache": "media/yt" });

  // Warianty WebP wygenerowane przez @11ty/eleventy-img - cache poza _site,
  // żeby czyszczenie _site nie wymuszało ponownego przetwarzania (CI cache'uje katalog).
  // Kopiowanie po buildzie wyłącznie aktywnych plików, a przy pełnym buildzie sprzątanie
  // osieroconych plików z _img-cache, żeby nie puchły w cache CI i na GitHub Pages.
  eleventyConfig.on("eleventy.before", () => {
    wyczyscAktywneObrazki();
  });
  eleventyConfig.on("eleventy.after", ({ runMode }) => {
    if (!existsSync("_img-cache")) return;
    const aktywne = aktywnePlikiObrazkow();
    mkdirSync("_site/media/opt", { recursive: true });
    if (aktywne.size === 0) {
      cpSync("_img-cache", "_site/media/opt", { recursive: true });
      return;
    }
    for (const plik of aktywne) {
      const zrodlo = path.join("_img-cache", plik);
      if (existsSync(zrodlo)) cpSync(zrodlo, path.join("_site/media/opt", plik));
    }
    if (runMode === "build") {
      for (const plik of readdirSync("_img-cache")) {
        if (!aktywne.has(plik)) rmSync(path.join("_img-cache", plik), { force: true });
      }
    }
  });

  // Plansza demo aplikacji Momentum Strategy (statyczny HTML na danych przykładowych).
  // Generowana w repo momentum-strategy: scripts/build_demo.py --out demo/momentum.
  // Leży poza src/, żeby Eleventy nie przetwarzał jej jako szablonu - nie edytować ręcznie.
  eleventyConfig.addPassthroughCopy({ "demo/momentum": "projekty/momentum-demo" });
  // Demo Panelu energii domu na danych SYNTETYCZNYCH (prawdziwy panel jest prywatny).
  // Build z prywatnego repo zuzycie-pradu: python panel/demo/generuj_dane.py, potem
  // panel/web: npm run build:demo i kopia panel/demo/dist do demo/energia - nie edytować ręcznie.
  eleventyConfig.addPassthroughCopy({ "demo/energia": "projekty/energia-demo" });
  // Demo systemu przypomnień na ZMYŚLONYCH sprawach (prawdziwy rejestr jest prywatny). Generuje prywatne repo
  // synology-nas: python -X utf8 przypomnienia/demo/zbuduj_demo.py <repo>/demo/przypomnienia - nie edytować ręcznie.
  eleventyConfig.addPassthroughCopy({ "demo/przypomnienia": "projekty/przypomnienia-demo" });
  // Materiały tylko dla czytelników newslettera (/newsletter/RRRR-MM/<temat>/): samodzielne
  // strony noindex z PDF-em obok. Bez data-pagefind-body i poza sitemapą, więc nie ma ich
  // w wyszukiwarce ani na blogu - wejście wyłącznie z linku w mailu. PDF generowany lokalnie
  // z tego samego HTML (skill dokument-html-pdf) i commitowany razem z nim.
  eleventyConfig.addPassthroughCopy({ "materialy/newsletter": "newsletter" });
  // Domena własna dla GitHub Pages - plik CNAME w katalogu opublikowanej strony.
  eleventyConfig.addPassthroughCopy({ "CNAME.gotowy": "CNAME" });

  // Responsywny obrazek: warianty WebP + srcset + width/height (bez CLS).
  // Oryginały z WP na listach ważyły po 0,5-1,2 MB przy kaflu 180 px wysokości.
  // SVG (placeholdery) i adresy zewnętrzne przechodzą bez przetwarzania.
  // UWAGA: NIE działa wewnątrz {% include %}/{% macro %} w pętli (async w Nunjucks renderuje
  // się pusto) - tam używać filtrów kartaObrazek / oknoObrazek (dane liczone w src/_data/).
  eleventyConfig.addNunjucksAsyncShortcode("obrazek", async (src, opcje = {}) => {
    const atrybuty = {
      alt: opcje.alt || "",
      loading: opcje.loading || "lazy",
      decoding: "async",
    };
    if (opcje.klasa) atrybuty.class = opcje.klasa;
    if (opcje.styl) atrybuty.style = opcje.styl;
    if (opcje.fetchpriority) atrybuty.fetchpriority = opcje.fetchpriority;
    const metadata = await metadaneObrazka(src, opcje.szerokosci || [320, 480, 800]);
    if (!metadata) return htmlObrazka(null, src, atrybuty);
    return htmlObrazka(metadata, src, { ...atrybuty, sizes: opcje.sizes || "100vw" });
  });

  // Miniatura na karcie wpisu - synchroniczny filtr korzystający z metadanych
  // policzonych w src/_data/wpisy.js (obejście ograniczenia async w include+for).
  eleventyConfig.addFilter("kartaObrazek", (wpis) =>
    htmlObrazka(wpis.obrazekKarty, wpis.miniatura, {
      alt: "",
      class: "karta-wpisu__obrazek",
      sizes: "(max-width: 700px) calc(100vw - 48px), 400px",
      loading: "lazy",
      decoding: "async",
    })
  );

  // Zrzut w interaktywnym oknie podglądu na /projekty/ - metadane policzone w src/_data/projektyOkna.js.
  eleventyConfig.addFilter("oknoObrazek", (slajd) =>
    htmlObrazka(slajd.obrazek, slajd.src, {
      alt: slajd.alt || "",
      class: slajd.cale ? "okno-podgladu__obrazek okno-podgladu__obrazek--cale" : "okno-podgladu__obrazek",
      sizes: "(max-width: 1024px) calc(100vw - 64px), 600px",
      loading: "lazy",
      decoding: "async",
    })
  );

  // timeZone jawnie: bez tego data wyświetlana zależałaby od strefy procesu (runner CI = UTC).
  eleventyConfig.addFilter("dataPL", (d) =>
    new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Warsaw" }).format(new Date(d))
  );
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString());
  eleventyConfig.addFilter("rfc822", (d) => new Date(d).toUTCString());
  // Absolutny URL produkcyjny; encodeURI odtwarza formę %CC%A8 dla slugów ze znakami NFD.
  eleventyConfig.addFilter("absUrl", (p, base) => new URL(encodeURI(p), base || "https://tomaszkwietniewski.pl").href);
  eleventyConfig.addFilter("slugKategorii", (nazwa) => SLUGI[nazwa] || "");
  eleventyConfig.addFilter("odmianaWpisow", odmianaWpisow);
  // Wpisy z danej kategorii (strony /blog/temat/<slug>/)
  eleventyConfig.addFilter("wTemacie", (wpisy, slug) => wpisy.filter((w) => w.kategorieSlugi.includes(slug)));
  eleventyConfig.addFilter("take", (tablica, n) => (tablica || []).slice(0, n));

  // 3 powiązane wpisy: najpierw ta sama kategoria główna, dopełnienie najnowszymi.
  eleventyConfig.addFilter("powiazane", (wpisy, slug) => {
    const aktualny = wpisy.find((w) => w.slug === slug);
    const glowna = aktualny ? aktualny.kategorieNowe[0] : null;
    const inne = wpisy.filter((w) => w.slug !== slug);
    const zTejKategorii = new Set(inne.filter((w) => glowna && w.kategorieNowe.includes(glowna)));
    const reszta = inne.filter((w) => !zTejKategorii.has(w));
    return [...zTejKategorii, ...reszta].slice(0, 3);
  });

  // content/ i lib/ leżą poza input (src/), a wpisy czytamy readdirSync w _data -
  // bez jawnego watch npm run dev nie widziałby edycji treści.
  eleventyConfig.addWatchTarget("content/");
  eleventyConfig.addWatchTarget("lib/");

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: false,
  };
}
