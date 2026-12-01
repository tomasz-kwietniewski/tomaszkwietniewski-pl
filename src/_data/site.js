export default {
  url: "https://tomaszkwietniewski.pl",
  autor: "Tomasz Kwietniewski",
  tagline: "Wiarygodne źródła, zero szumu",
  // Krótki title bez słowa "polityka" (decyzja 2026-07-16)
  title: "Tomasz Kwietniewski - wiarygodne źródła, zero szumu",
  description:
    "Bez mitów, bez szumu, z sensem. Inwestowanie pasywne, IKE i IKZE, technologie i tipy - dzielę się tym, co sam przeczytałem, sprawdziłem i przećwiczyłem.",
  // E-mail składany w JS na stronie Kontakt - nie trzymamy go w całości w HTML
  email: { user: "kontakt", domena: "tomaszkwietniewski.pl" },
  // Endpoint z dotychczasowego embedu MailerLite (ta sama lista subskrybentów)
  mailerlite: {
    action: "https://assets.mailerlite.com/jsonp/689059/forms/104814304741557524/subscribe",
  },
  buycoffee: "https://buycoffee.to/tomaszkwietniewski",
  github: "https://github.com/tomasz-kwietniewski",
  rok: new Date().getFullYear(),
  // Wpis to goła domena (tekst = adres) albo obiekt { nazwa, url } gdy adres
  // jest długi/mało czytelny (np. subdomena Substacka) - patrz index.njk.
  blogroll: [
    { nazwa: "52Notatki", url: "https://52notatki.substack.com/" },
    "atlasetf.pl",
    "atlaspasywnegoinwestora.pl",
    "inwestomat.eu",
    "jakoszczedzacpieniadze.pl",
    "marciniwuc.com",
    "stockbroker.pl",
    "systemtrader.pl",
  ],
  // Skład rodzinnego portfela emerytalnego (O mnie: wykres donut, legenda, aria-label).
  // Jedno źródło prawdy - zmiana procentów aktualizuje SVG, animację CSS i legendę naraz.
  portfel: [
    { id: "akcje", nazwa: "Akcje globalne", opis: "VWCE / FWIA", pct: 67, kolor: "#1E56D6", opoznienie: ".2s", czas: "1.2s" },
    { id: "obligacje", nazwa: "Obligacje", opis: "EDO i ROD", pct: 32, kolor: "#8FB0F5", opoznienie: ".5s", czas: "1.2s" },
    { id: "gotowka", nazwa: "Gotówka", opis: "", pct: 1, kolor: "#131A26", opoznienie: ".9s", czas: ".8s" },
  ],
};
