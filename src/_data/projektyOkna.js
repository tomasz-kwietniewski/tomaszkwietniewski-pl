import { metadaneObrazka } from "../../lib/obrazki.js";

// Slajdy interaktywnych okien podglądu na /projekty/.
// Metadane WebP (srcset, width, height) są liczone w warstwie danych, bo async
// shortcode w makrze Nunjucks z pętlą {% for %} potrafi renderować się pusto.
const OKNA = {
  finanse: {
    nazwa: "Finanse z sensem",
    slajdy: [
      { etykieta: "Start", adres: "finansezsensem.pl", src: "/assets/img/projekty/proj-finanse.webp", alt: "Strona główna serwisu finansezsensem.pl", podpis: "Strona główna z pełnym menu działów wiedzy i interaktywnym kalkulatorem procentu składanego." },
      { etykieta: "Kredyt", adres: "finansezsensem.pl/kredyt-hipoteczny.html", src: "/assets/img/projekty/proj-finanse-kredyt.webp", alt: "Kalkulator nadpłaty kredytu hipotecznego na finansezsensem.pl", podpis: "Kalkulator nadpłaty kredytu: porównanie krótszego okresu ze zmniejszeniem raty i budowaniem bufora." },
      { etykieta: "Wypłaty COI", adres: "finansezsensem.pl/wyplaty-z-portfela.html", src: "/assets/img/projekty/proj-finanse-drabinka.webp", alt: "Kalkulator drabinki obligacji COI na finansezsensem.pl", podpis: "Kalkulator drabinki 4-letnich obligacji COI: miesięczna wypłata realna od 13. miesiąca." },
      { etykieta: "IKE i IKZE", adres: "finansezsensem.pl/wiedza-ike-ikze.html", src: "/assets/img/projekty/proj-finanse-ike.webp", alt: "Baza wiedzy o IKE, IKZE i OIPE na finansezsensem.pl", podpis: "Otwarta baza o IKE, IKZE i OIPE: aktualne limity wpłat oraz porównanie kosztów z dokumentów KID." },
    ],
  },
  budzet: {
    nazwa: "Budżet z sensem",
    slajdy: [
      { etykieta: "Podział", adres: "budzet.finansezsensem.pl - Podział budżetu", src: "/assets/img/projekty/proj-budzet.webp", alt: "Budżet z sensem - podział budżetu 60/20/10/10 na przykładowych danych", podpis: "Podział wpływów wobec wzorca 60/20/10/10 z dobroczynnością z wierzchu i kreską celu na paskach (dane przykładowe)." },
      { etykieta: "Miesiąc", adres: "budzet.finansezsensem.pl - Miesiąc", src: "/assets/img/projekty/proj-budzet-miesiac.webp", alt: "Budżet z sensem - widok miesiąca na przykładowych danych", podpis: "Podsumowanie miesiąca: wpływy, wydatki, odłożone, porównanie grup z typowym miesiącem i operacje od największej kwoty." },
      { etykieta: "Trend", adres: "budzet.finansezsensem.pl - Trend 24 miesięcy", src: "/assets/img/projekty/proj-budzet-trend.webp", alt: "Budżet z sensem - wykres trendu 24 miesięcy na przykładowych danych", podpis: "Wykres wpływów, wydatków i odłożonych w czasie (paleta przyjazna dla daltonisty) oraz tabela lat." },
      { etykieta: "Z automatu", adres: "budzet.finansezsensem.pl - Z automatu", src: "/assets/img/projekty/proj-budzet-automat.webp", alt: "Budżet z sensem - wykryte płatności powtarzalne", podpis: "Automatycznie wykryte subskrypcje i rachunki cykliczne z kosztem miesięcznym i rocznym." },
    ],
  },
  mada: {
    nazwa: "Strona Fundacji Misja MADA",
    slajdy: [
      { etykieta: "Start", adres: "misjamada.pl", src: "/assets/img/projekty/proj-mada.webp", szer: 988, wys: 683, alt: "Strona główna serwisu misjamada.pl", podpis: "Strona główna Fundacji Misja MADA w trzech wersjach językowych (PL, EN, FR)." },
      { etykieta: "Płatności PL/FR", adres: "misjamada.pl - darowizny PayU", src: "/media/2026/10/mada-darowizna-pl-fr.webp", szer: 1264, wys: 814, alt: "Formularz darowizn PayU po polsku i francusku", podpis: "Formularz darowizn jednorazowych i cyklicznych PayU - po polsku i po francusku." },
      { etykieta: "Panel wpłat", adres: "misjamada.pl - panel Adopcji Serca", src: "/media/2026/10/mada-macierz-wplat.webp", szer: 990, wys: 780, alt: "Macierz wpłat Adopcji Serca na przykładowych danych", podpis: "Panel Adopcji Serca: macierz wpłat z importem wyciągu z banku (dane fikcyjne)." },
      { etykieta: "Strefa darczyńcy", adres: "misjamada.pl - strefa darczyńcy", src: "/media/2026/10/mada-strefa-adopcje.webp", szer: 688, wys: 815, cale: true, alt: "Strefa darczyńcy z listą adopcji na przykładowych danych", podpis: "Strefa darczyńcy z logowaniem jednorazowym linkiem z maila: adopcje i historia wpłat (dane fikcyjne)." },
    ],
  },
  przeglad: {
    nazwa: "Bezpieczeństwo cyfrowe z sensem",
    slajdy: [
      { etykieta: "Start", adres: "przeglad.tomaszkwietniewski.pl", src: "/assets/img/projekty/proj-przeglad.webp", alt: "Bezpieczeństwo cyfrowe z sensem - strona główna", podpis: "Strona główna usługi z formularzem zgłoszeniowym PDF i zasadą bez zobowiązań." },
      { etykieta: "Jak to działa", adres: "przeglad.tomaszkwietniewski.pl#jak", src: "/assets/img/projekty/proj-przeglad-kroki.webp", alt: "Trzy kroki wstępnego przeglądu bezpieczeństwa", podpis: "Trzy kroki bezpłatnego wstępnego przeglądu OSINT i cztery obszary sprawdzane w raporcie." },
      { etykieta: "Trzy etapy", adres: "przeglad.tomaszkwietniewski.pl - etapy", src: "/assets/img/projekty/proj-przeglad-zakres.webp", alt: "Trzy etapy przeglądu i wdrożenia systemu bezpieczeństwa", podpis: "Droga od bezpłatnej diagnozy przez pełny przegląd na żywo po wdrożenie menedżera haseł, 2FA i kopii." },
    ],
  },
};

export default async function () {
  const wynik = {};
  for (const [klucz, okno] of Object.entries(OKNA)) {
    const slajdy = await Promise.all(
      okno.slajdy.map(async (s) => ({
        ...s,
        obrazek: await metadaneObrazka(s.src, [480, 760, 1200]),
      }))
    );
    wynik[klucz] = { nazwa: okno.nazwa, slajdy };
  }
  return wynik;
}
