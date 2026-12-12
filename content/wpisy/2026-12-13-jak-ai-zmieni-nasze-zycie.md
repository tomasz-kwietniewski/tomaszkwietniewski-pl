---
title: "Jak AI zmieni nasze życie?"
slug: jak-ai-zmieni-nasze-zycie
date: "2026-12-13T20:00:00"
kategorie:
  - Technologie i dom
  - Ciekawostki / świat
excerpt: "Nie znam odpowiedzi, ale dużo o tym myślę. Złożyłem w całość kilka filmów i podcast o AI, historię kolei, silnika elektrycznego i samochodu oraz własne doświadczenia z pracy z agentami AI. Kto płaci za tę zmianę, kto na niej zarabia i co zostaje człowiekowi."
miniatura: /media/2026/12/jak-ai-zmieni-nasze-zycie.jpg
typ: wpis
---
Nie znam odpowiedzi na pytanie z tytułu, ale dużo o tym myślę. To ciekawe i trudne do przewidzenia. Wydaje mi się jednak, że zmiana będzie ogromna. Wezbrała wielka fala, na której już płyniemy, ale nie wiadomo jeszcze, co ona spowoduje: co zmiecie, co się ostanie, co trzeba będzie odbudować, a co całkiem przebudować. Dzisiejsze modele AI w chmurze (duże modele językowe, jak ChatGPT, Claude czy Gemini) są potężnymi i tanimi narzędziami, które mogą przejąć dużą część pracy biurowej wielu ludzi. Myślę, że stanie się to niedługo. Warto wdrażać je rozsądnie i pamiętać o ludziach, dla których trzeba będzie znaleźć nowe role. Jednocześnie można dziś zrobić wiele rzeczy, które do tej pory były niedostępne albo za drogie.

<style>
/* Wpis "Jak AI zmieni nasze zycie?": moduly wizualne zscopowane pod .fala. Sklada narzedzia/zloz.py. */
/* Paleta pod daltonizm: niebieski + bursztyn + szarosci, zero czerwieni i zieleni. Kolor nigdy nie jest jedynym nosnikiem informacji. */
.fala{--n1:#E8EFFE;--n2:#BFD2FA;--n3:#5F8BEA;--n4:#1E56D6;--n5:#123A96;--b1:#FFF4DA;--b2:#F2B53A;--b3:#7A4E00;--sz:#65728B;--sz-l:#F2F5FB;margin:8px 0 32px;font-size:15px;line-height:1.55;color:var(--tekst-tresc)}
.fala *{box-sizing:border-box}
.fala-karta{background:#fff;border:1px solid var(--border);border-radius:14px;padding:20px 22px;box-shadow:0 2px 10px rgba(19,26,38,.04)}
.fala-tyt{font-family:var(--naglowki);font-size:18px;font-weight:700;line-height:1.25;color:var(--tekst)}
.fala-pod{font-size:13.5px;color:var(--wyciszony);margin:4px 0 16px}
.fala-zrodlo{font-size:12.5px;color:var(--wyciszony);margin-top:14px}
.tresc h2[id]{scroll-margin-top:96px}

/* 1. Spis tresci */
.fala.spis{background:var(--sz-l);border:1px solid var(--border);border-radius:14px;padding:18px 22px 16px}
.fala.spis ol{margin:10px 0 0;padding:0;list-style:none;counter-reset:s;columns:2;column-gap:28px}
.fala.spis li{counter-increment:s;break-inside:avoid;margin:0 0 7px;padding-left:30px;position:relative}
.fala.spis li::before{content:counter(s);position:absolute;left:0;top:1px;width:21px;height:21px;border-radius:50%;background:var(--n4);color:#fff;font-size:12px;font-weight:700;line-height:21px;text-align:center}
.fala.spis a{text-decoration:none;color:var(--tekst)}
.fala.spis a:hover{text-decoration:underline}

/* 2. Lejek Karpathy'ego */
.lejek-pietra{display:flex;flex-direction:column;align-items:center;gap:6px}
.pietro{display:flex;justify-content:center;align-items:baseline;gap:10px;flex-wrap:wrap;border:3px solid transparent;border-radius:10px;padding:11px 14px;font:inherit;cursor:pointer;text-align:center;transition:transform .15s,border-color .15s}
.pietro:hover{transform:scale(1.015)}
.pietro:focus-visible{outline:3px solid var(--n5);outline-offset:2px}
.pietro b{font-family:var(--naglowki);font-size:19px;white-space:nowrap}
.pietro span{font-size:14px}
.pietro.p1{width:100%;background:var(--n1);color:var(--tekst)}
.pietro.p2{width:80%;background:var(--n2);color:var(--tekst)}
.pietro.p3{width:60%;background:var(--n3);color:#fff}
.pietro.p4{width:40%;background:var(--n5);color:#fff}
.pietro[aria-pressed="true"]{border-color:var(--b2);box-shadow:0 0 0 2px #fff inset}
.pietro[aria-pressed="true"]::after{content:"Tu jesteś";flex-basis:100%;font-size:12px;font-weight:700;letter-spacing:.03em;text-transform:uppercase;color:inherit}
.lejek-komentarz{margin-top:16px;padding:14px 16px;border-left:4px solid var(--b2);background:var(--b1);border-radius:0 10px 10px 0;color:var(--tekst);min-height:52px}
.lejek-komentarz[hidden]{display:none}

/* 3. Os czasu analogii */
.fala .os{list-style:none;margin:0;padding:0;position:relative}
.fala .os::before{content:"";position:absolute;left:65px;top:6px;bottom:6px;width:2px;background:var(--n2)}
.fala .os>li{display:grid;grid-template-columns:52px 1fr;gap:24px;margin:0 0 14px;position:relative}
.os-rok{font-family:var(--naglowki);font-weight:700;font-size:14px;color:var(--n5);text-align:right;padding-top:13px;line-height:1.2}
.os-rok::after{content:"";position:absolute;left:57px;top:14px;width:12px;height:12px;border-radius:50%;background:#fff;border:3px solid var(--n4)}
.os-karta{background:#fff;border:1px solid var(--border);border-radius:12px;padding:12px 16px}
.os-nazwa{font-family:var(--naglowki);font-weight:700;font-size:16.5px;color:var(--tekst);margin-bottom:6px}
.os-wiersz{display:grid;grid-template-columns:88px 1fr;gap:8px;font-size:14px;margin:3px 0}
.os-wiersz>span:first-child{font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;padding-top:2px}
.os-placi>span:first-child{color:var(--sz)}
.os-zysk>span:first-child{color:var(--b3)}
.os-karta details{margin-top:8px;font-size:14px}
.os-karta summary{cursor:pointer;color:var(--n4);font-weight:600;font-size:13.5px}
.os-karta details p{margin:6px 0 0}
.fala .os>li.os-dzis .os-karta{border:2px dashed var(--n3);background:var(--n1)}
.fala .os>li.os-dzis .os-rok::after{background:var(--b2);border-color:var(--n5)}

/* 4. Dwa etapy */
.etapy{display:grid;grid-template-columns:1fr 34px 1fr;align-items:stretch}
.etap{background:#fff;border:1px solid var(--border);border-radius:12px;padding:14px 16px}
.etap-nr{font-size:11.5px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:var(--n4)}
.etap-tyt{font-family:var(--naglowki);font-weight:700;font-size:16px;color:var(--tekst);margin:2px 0 10px;line-height:1.3}
.aktor{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 0;border-top:1px solid var(--border);font-size:14px}
.aktor>b{color:var(--tekst);font-weight:600}
.stan{font-size:12.5px;padding:3px 10px;border-radius:10px;text-align:right;white-space:normal}
.stan-plus{background:var(--b2);color:#2B1B00;font-weight:700}
.stan-plus::before{content:"+ "}
.stan-zero{background:var(--sz-l);color:var(--sz);border:1px dashed #B9C3D6}
.stan-mniej{background:#fff;color:var(--tekst);border:1.5px solid var(--n4)}
.etapy-strzalka{display:flex;align-items:center;justify-content:center}
.etapy-strzalka svg{width:26px;height:26px}

/* 5. Dwie liczby */
.liczby{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.liczba{background:#fff;border:1px solid var(--border);border-radius:14px;padding:18px 20px;border-top:4px solid var(--n4)}
.liczba-duza{font-family:var(--naglowki);font-size:44px;font-weight:700;letter-spacing:-.02em;line-height:1;color:var(--n5)}
.liczba-opis{font-size:14px;margin:8px 0 14px;color:var(--tekst)}
.pasek-w{margin:6px 0}
.pasek-w>div:first-child{display:flex;justify-content:space-between;font-size:12.5px;color:var(--wyciszony);margin-bottom:3px}
.pasek-w .tor{height:14px;border-radius:7px;background:var(--sz-l);border:1px solid var(--border);overflow:hidden}
.pasek-w .tor i{display:block;height:100%;background:var(--n4)}
.pasek-w .tor i.jasny{background:repeating-linear-gradient(135deg,var(--n2) 0 6px,var(--n1) 6px 12px)}

/* 6. Nota o powstaniu tekstu */
.fala.nota{margin-top:36px;padding-top:18px;border-top:1px solid var(--border);font-size:14.5px;line-height:1.65;color:var(--grafit)}
.fala.nota h3{font-size:16px;margin:0 0 6px;color:var(--tekst)}
.fala.nota p{margin:0}

@media (max-width:700px){
.fala.spis ol{columns:1}
.pietro.p2{width:88%}.pietro.p3{width:76%}.pietro.p4{width:64%}
.pietro b{font-size:17px}
.etapy{grid-template-columns:1fr}
.etapy-strzalka{height:36px}
.etapy-strzalka svg{transform:rotate(90deg)}
.liczby{grid-template-columns:1fr}
.fala .os::before{left:53px}
.fala .os>li{grid-template-columns:40px 1fr;gap:22px}
.os-rok{font-size:12.5px}
.os-rok::after{left:45px}
.os-wiersz{grid-template-columns:1fr;gap:0}
}
</style>

Podobnego obrazu użyła w styczniu w Davos szefowa Międzynarodowego Funduszu Walutowego Kristalina Georgiewa. Powiedziała, że AI uderza w rynek pracy „jak tsunami”, a większość krajów i firm nie jest na to przygotowana. Najmocniej mają to odczuć młodzi.

W ostatnich tygodniach sporo o tym słuchałem: pięć odcinków kanału „Zgodnie z procesem”, podcast SPEKTRUM Online i trzy filmy Mikołaja Abramczuka i Paula Crowa. Wszystkie linki zbieram na końcu, bo warto je obejrzeć w całości. Poniżej to, co z nich złożyłem w jedną opowieść, i to, co dodałbym od siebie.

<nav class="fala spis" aria-label="Spis treści"><div class="fala-tyt">W tym wpisie</div><ol><li><a href="#gdzie-jestesmy-dzis">Gdzie jesteśmy dziś</a></li><li><a href="#lekcje-z-historii-kto-placi-za-tory-a-kto-nimi-jedzie">Lekcje z historii: kto płaci za tory, a kto nimi jedzie</a></li><li><a href="#kto-zbiera-korzysc-gdy-ai-pracuje-samo">Kto zbiera korzyść, gdy AI pracuje samo</a></li><li><a href="#znikajace-drzwi-wejsciowe">Znikające drzwi wejściowe</a></li><li><a href="#rachunek-w-glowie">Rachunek w głowie</a></li><li><a href="#chmura-gigantow-i-modele-lokalne">Chmura gigantów i modele lokalne</a></li><li><a href="#czego-ai-nie-zrobi-za-nas">Czego AI nie zrobi za nas</a></li><li><a href="#na-koniec">Na koniec</a></li></ol></nav>

<h2 id="gdzie-jestesmy-dzis">Gdzie jesteśmy dziś</h2>

W październiku Andrej Karpathy (współzałożyciel OpenAI, wcześniej szef AI w Tesli) podzielił ludzi na cztery grupy według tego, jak korzystają z AI. Około 6 miliardów ludzi prawie się z nim nie zetknęło. Od 1 do 2 miliardów od czasu do czasu rozmawia z czatem: zadaje pytanie, dostaje odpowiedź, czasem zrobi zabawny obrazek. Około 20 milionów pracuje z AI zawodowo, głównie w programowaniu i obliczeniach, coraz częściej z agentami, które same wykonują zadania. Na szczycie jest około 5 tysięcy osób w laboratoriach, które mają dostęp do najnowszych modeli przed resztą świata. Sam Karpathy przyznaje, że to szacunki „na serwetce”, niepoparte badaniami.

<div class="fala lejek fala-karta" data-lejek><div class="fala-tyt">Lejek Karpathy'ego: cztery piętra</div><div class="fala-pod" data-lejek-podpowiedz hidden>Kliknij piętro, na którym jesteś dziś.</div><div class="lejek-pietra"><button type="button" class="pietro p1" data-p="1" aria-pressed="false" data-komentarz="Tu jest większość ludzi na świecie. Na początek wystarczy jedna prosta próba: poproś czat o streszczenie długiego maila albo o plan zakupów na tydzień."><b>ok. 6 mld</b><span>prawie bez kontaktu z AI</span></button><button type="button" class="pietro p2" data-p="2" aria-pressed="false" data-komentarz="Pytanie, odpowiedź, kopiuj, wklej. Tu zaczynałem i ja. Człowiek jest w tej grupie przekazywaczem: sam zbiera informacje i przenosi je między czatem a resztą świata. Kolejny krok to dać AI dostęp do jednego źródła, na przykład kalendarza albo folderu z plikami."><b>1-2 mld</b><span>czat od czasu do czasu</span></button><button type="button" class="pietro p3" data-p="3" aria-pressed="false" data-komentarz="To grupa, która „odjeżdża”, i tu jestem od kilku miesięcy. AI ma dostęp do plików i kalendarza, a agenci sami wykonują zadania. Zysk jest duży, a koszty (zmęczona głowa, dane w chmurze) opisuję niżej."><b>ok. 20 mln</b><span>praca z AI na co dzień, coraz częściej z agentami</span></button><button type="button" class="pietro p4" data-p="4" aria-pressed="false" data-komentarz="Ludzie, którzy widzą najnowsze modele przed resztą świata. Jeśli tu jesteś, napisz do mnie, chętnie posłucham, jak to wygląda z Twojego piętra."><b>ok. 5 tys.</b><span>laboratoria, które budują modele</span></button></div><div class="lejek-komentarz" aria-live="polite" hidden></div><div class="fala-zrodlo">Szerokość pięter jest umowna, bo prawdziwych proporcji (6 miliardów do 5 tysięcy) nie da się narysować. Liczby: Andrej Karpathy, październik 2026, szacunki „na serwetce”.</div></div>

Prowadzący podcast SPEKTRUM zwracają uwagę na jedną rzecz: przepaść między drugą a trzecią grupą rośnie. Te 20 milionów „odjeżdża”. Różnica polega głównie na sposobie pracy. W drugiej grupie człowiek jest przekazywaczem: sam zbiera informacje, wkleja je do czatu, pilnuje, czy niczego nie pominął, i przepisuje wynik z powrotem. W trzeciej AI ma dostęp do kalendarza, poczty i plików, więc wystarczy zapytać: „co mam dziś do zrobienia?” albo „co robię trzeciego dnia wyjazdu?”.

Z czatem zaczynałem jak większość: pytanie, odpowiedź, kopiuj, wklej. Od kilku miesięcy pracuję inaczej. Agent AI ma dostęp do moich plików, notatek i kalendarza, sam pisze i uruchamia kod, a ja sprawdzam wynik. To spora różnica, ale ma swoją cenę, do której wrócę niżej: żeby to działało, AI musi widzieć dużo z mojego życia. Zgodziłem się na to świadomie.

<h2 id="lekcje-z-historii-kto-placi-za-tory-a-kto-nimi-jedzie">Lekcje z historii: kto płaci za tory, a kto nimi jedzie</h2>

Pięć odcinków „Zgodnie z procesem” bierze na warsztat dawne zmiany technologiczne i przykłada je do AI. Do tego dołożyłbym jeszcze samochód, o którym opowiada Paul Crow.

**Kolej.** W latach 40. XIX wieku Brytyjczycy oszaleli na punkcie akcji kolejowych. Po krachu w 1847 roku akcje straciły większość wartości, a ponad 200 spółek upadło. Tory jednak zostały i służyły gospodarce przez następne sto lat. Dziś pięć największych firm technologicznych wydaje na infrastrukturę AI 600-700 mld dolarów rocznie, a przychody z samych usług AI są na razie wielokrotnie mniejsze.

**Światłowód.** Pod koniec lat 90. firmy telekomunikacyjne zakopały w ziemi tysiące kilometrów kabli. Po 2001 roku ponad 60 z nich zbankrutowało, a z położonych kabli korzystano w kilku procentach. Reszta leżała „ciemna”: nikt nie podłączył do niej sprzętu, więc nie płynęło przez nią światło. Inni kupili te kable za ułamek kosztów i dzięki temu hurtowy transfer danych potaniał w ciągu kilkunastu lat ponad dwieście razy. Na tym zbudowali się YouTube i Netflix, który do 2007 roku wysyłał klientom płyty DVD pocztą, bo koperta ze znaczkiem była tańsza od internetu. Autor robi tu uczciwą poprawkę do porównania z koleją: światłowód leżał w ziemi dekadami, a karty graficzne w centrach danych starzeją się w kilka lat. Bliżej im do lokomotywy niż do toru.

**Silnik elektryczny.** Przez około 30 lat fabryki wymieniały maszynę parową na jeden duży silnik elektryczny i podpinały go pod stary wał z pasami. Oszczędzały na węglu, ale wydajność prawie nie rosła. Skok przyszedł dopiero wtedy, gdy ktoś zaprojektował fabrykę od nowa. Henry Ford dał każdej maszynie osobny silnik i ustawił je w kolejności pracy. W 1913 roku montaż Forda T skrócił się z 728 do 93 minut. Dziś wiele firm robi z AI to samo co tamci fabrykanci: wstawia nowe narzędzie w stary obieg dokumentów i dziwi się, że nic się nie zmienia.

**Terminal płatniczy.** W 2019 roku autor nie zapłacił polską kartą w restauracji pod Herxheim w Niemczech. Właściciel liczył rozsądnie: abonament i prowizje kosztowały jego, a wygodę miał klient. Polska przeskoczyła Niemcy w płatnościach bezgotówkowych, bo ktoś zdjął ten koszt z przedsiębiorców: ustawa obniżyła prowizje, a program Polska Bezgotówkowa udostępnił firmom około 700 tysięcy darmowych terminali. W firmach z AI dzieje się to samo. Pracownik uczy się nowego narzędzia po godzinach i ryzykuje wpadkę, a korzyść trafia do firmy i poprawia wyniki jego przełożonych. Nic dziwnego, że pilotaż powoli gaśnie. Jest jeszcze „pan Zbyszek” od firmowego arkusza w Excelu, który w praktyce broni swojej pozycji w firmie.

**Zegarki.** W latach 70. tanie zegarki kwarcowe zabrały szwajcarskim zegarmistrzom powtarzalną pracę przy zegarkach dla klasy średniej. Zatrudnienie w branży spadło w dekadę z 90 do poniżej 47 tysięcy osób, a do szkoły zegarmistrzowskiej w Lozannie zgłaszał się jeden kandydat rocznie. Skutki przyszły po latach: w 2007 roku zabrakło mistrzów z dwudziestoletnim stażem.

**Samochód.** Paul Crow przypomina wyliczenie Ivana Illicha z lat 70.: przeciętny Amerykanin oddawał samochodowi około 1600 godzin rocznie (jazda, stanie w korkach, parkowanie i praca na pieniądze na raty, paliwo i ubezpieczenie) i przejeżdżał za to około 12 tysięcy kilometrów. Wychodzi około 8 km na godzinę, niewiele szybciej niż pieszo. Samochód, podobnie jak wcześniej kolej, pozwolił ludziom dużo szybciej przemieszczać się z miejsca na miejsce, a na początku dawał też wolność i pustą drogę. Potem przyszły korki, spaliny i miasta przecięte autostradami, a ludzie musieli się do tego dostosować, czy chcieli, czy nie. Według Crowa z AI jesteśmy dziś na etapie pustej drogi.

Wszystkie te historie mają wspólny mianownik: **kto inny płaci za zmianę, a kto inny zbiera plony**. Za tory i światłowody zapłacili inwestorzy, którzy stracili pieniądze. Za samochód płacimy wszyscy, czasem i zdrowiem.

<div class="fala fala-karta"><div class="fala-tyt">Kto płacił, a kto zyskał</div><div class="fala-pod">Sześć zmian z tej części w kolejności dat. Rozwiń „Co z tego dla AI”, żeby zobaczyć, jak każda z nich przekłada się na dzisiaj.</div><ol class="os"><li><div class="os-rok">1847</div><div class="os-karta"><div class="os-nazwa">Kolej</div><div class="os-wiersz os-placi"><span>Płacili</span><span>inwestorzy w akcje kolejowe, ponad 200 spółek upadło</span></div><div class="os-wiersz os-zysk"><span>Zyskali</span><span>gospodarka, która jeździła po tych torach przez następne sto lat</span></div><details><summary>Co z tego dla AI</summary><p>Pięć największych firm technologicznych wydaje na infrastrukturę AI 600-700 mld dolarów rocznie, a przychody z usług AI są wielokrotnie mniejsze.</p></details></div></li><li><div class="os-rok">1913</div><div class="os-karta"><div class="os-nazwa">Silnik elektryczny</div><div class="os-wiersz os-placi"><span>Płacili</span><span>fabrykanci, którzy przez ok. 30 lat podpinali nowy silnik pod stary wał</span></div><div class="os-wiersz os-zysk"><span>Zyskali</span><span>ci, którzy zaprojektowali fabrykę od nowa (u Forda montaż skrócił się z 728 do 93 minut)</span></div><details><summary>Co z tego dla AI</summary><p>Nowe narzędzie wstawione w stary obieg dokumentów niewiele zmienia.</p></details></div></li><li><div class="os-rok">lata 70.</div><div class="os-karta"><div class="os-nazwa">Zegarki</div><div class="os-wiersz os-placi"><span>Płacili</span><span>szwajcarscy zegarmistrzowie (zatrudnienie spadło z 90 do poniżej 47 tys. osób)</span></div><div class="os-wiersz os-zysk"><span>Zyskali</span><span>producenci i kupujący tanie zegarki kwarcowe</span></div><details><summary>Co z tego dla AI</summary><p>Gdy nikt nie uczy nowicjuszy, po latach brakuje doświadczonych ludzi. W 2007 roku zabrakło mistrzów z dwudziestoletnim stażem.</p></details></div></li><li><div class="os-rok">lata 70.</div><div class="os-karta"><div class="os-nazwa">Samochód</div><div class="os-wiersz os-placi"><span>Płacili</span><span>wszyscy, czasem i zdrowiem: korki, spaliny, ok. 1600 godzin rocznie na samochód</span></div><div class="os-wiersz os-zysk"><span>Zyskali</span><span>ludzie, którzy mogli dużo szybciej przemieszczać się z miejsca na miejsce, a na początku mieli też pustą drogę</span></div><details><summary>Co z tego dla AI</summary><p>Według Paula Crowa z AI jesteśmy dziś na etapie pustej drogi.</p></details></div></li><li><div class="os-rok">2001</div><div class="os-karta"><div class="os-nazwa">Światłowód</div><div class="os-wiersz os-placi"><span>Płacili</span><span>ponad 60 zbankrutowanych firm telekomunikacyjnych</span></div><div class="os-wiersz os-zysk"><span>Zyskali</span><span>ci, którzy kupili kable za ułamek kosztów, a potem YouTube i Netflix</span></div><details><summary>Co z tego dla AI</summary><p>Karty graficzne w centrach danych starzeją się w kilka lat, więc bliżej im do lokomotywy niż do toru.</p></details></div></li><li><div class="os-rok">2019</div><div class="os-karta"><div class="os-nazwa">Terminal płatniczy</div><div class="os-wiersz os-placi"><span>Płacili</span><span>najpierw przedsiębiorcy (abonament i prowizje), potem państwo (ok. 700 tys. darmowych terminali)</span></div><div class="os-wiersz os-zysk"><span>Zyskali</span><span>klienci płacący kartą</span></div><details><summary>Co z tego dla AI</summary><p>Pracownik uczy się AI po godzinach i ryzykuje wpadkę, a korzyść trafia do firmy.</p></details></div></li><li class="os-dzis"><div class="os-rok">dziś</div><div class="os-karta"><div class="os-nazwa">AI</div><div class="os-wiersz os-placi"><span>Płacą</span><span>na razie inwestorzy i akcjonariusze wielkich firm technologicznych, a w firmach także pracownicy, którzy uczą się po godzinach</span></div><div class="os-wiersz os-zysk"><span>Zyskają</span><span>to jeszcze otwarte pytanie, o nim jest dalsza część wpisu</span></div></div></li></ol></div>

Jedna uwaga od strony inwestowania (luźna obserwacja, nie porada inwestycyjna). Dzisiejsi giganci technologiczni różnią się od spółek kolejowych i telekomów z 2000 roku. Tamte były zadłużone i nie miały innego biznesu, więc po krachu po prostu upadały. Microsoft, Alphabet czy Amazon mają duże, zyskowne biznesy poza AI. Nawet jeśli przeinwestują, większym ryzykiem dla akcjonariuszy jest kilkanaście lat stojącego kursu (jak w Microsofcie po 2000 roku) niż bankructwo.

<h2 id="kto-zbiera-korzysc-gdy-ai-pracuje-samo">Kto zbiera korzyść, gdy AI pracuje samo</h2>

W podcaście SPEKTRUM pada obserwacja, która dobrze pokazuje ten mechanizm na dzisiejszym przykładzie. Dopóki agent AI działa na laptopie programisty, korzyść zostaje u programisty. Pisze kod kilka razy szybciej, a firma i klient nie przyspieszają w tym samym tempie, więc zostaje mu wolny czas. Prowadzący mówi wprost, że to był „komfort i raj na ziemi”.

Potem ktoś zauważył, że ten sam agent może pracować bez człowieka: w chmurze, całą dobę, także w weekendy. Według prowadzącego zespół, który tylko utrzymuje i poprawia istniejący kod, można dziś zastąpić „pół programistą i takim potokiem”, a firma programistyczna przychodzi do klienta z ofertą za połowę dotychczasowej ceny. Na tym etapie korzyść przechodzi od pracownika do firmy i jej klienta.

<div class="fala fala-karta"><div class="fala-tyt">Gdzie trafia korzyść z agenta AI</div><div class="fala-pod">Dwa etapy opisane w podcaście SPEKTRUM Online, na przykładzie firmy programistycznej.</div><div class="etapy"><div class="etap"><div class="etap-nr">Etap 1</div><div class="etap-tyt">Agent pracuje na laptopie programisty</div><div class="aktor"><b>Programista</b><span class="stan stan-plus">zyskuje wolny czas</span></div><div class="aktor"><b>Firma</b><span class="stan stan-zero">bez większej zmiany</span></div><div class="aktor"><b>Klient</b><span class="stan stan-zero">bez większej zmiany</span></div></div><div class="etapy-strzalka" aria-hidden="true"><svg viewBox="0 0 26 26"><path d="M4 13h16M14 6l7 7-7 7" fill="none" stroke="#1E56D6" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div class="etap"><div class="etap-nr">Etap 2</div><div class="etap-tyt">Agent pracuje sam w chmurze, całą dobę</div><div class="aktor"><b>Programista</b><span class="stan stan-mniej">potrzebny w mniejszej liczbie</span></div><div class="aktor"><b>Firma</b><span class="stan stan-plus">robi to samo mniejszym zespołem</span></div><div class="aktor"><b>Klient</b><span class="stan stan-plus">dostaje ofertę za połowę ceny</span></div></div></div></div>

Paul Crow mówi to samo bardziej ogólnie: firma z AI zrobi więcej tymi samymi albo mniejszą liczbą ludzi, a różnica trafia do właściciela. Dlatego tak przekonały mnie cztery zasady z odcinka o terminalu, które firma może przyjąć przed startem pilotażu:

1. Czas na naukę nowego narzędzia wpisać w zwykły grafik, zamiast liczyć na wieczory pracowników.
2. Szef bierze na siebie odpowiedzialność za ewentualną porażkę pilotażu i jest na miejscu w pierwszych dniach.
3. Zaoszczędzony czas zostaje przez pierwsze miesiące u pracownika, zamiast od razu wypełnić się nowymi zadaniami.
4. Doświadczony ekspert (taki „pan Zbyszek”) dostaje nową rolę, na przykład sprawdzającego wyniki AI albo opiekuna procesu, zanim straci starą.

Dla nas, zwykłych ludzi, jedną z odpowiedzi jest posiadanie choć kawałka tego kapitału, na przykład przez szeroki fundusz indeksowy. Crow przytomnie dodaje, że żeby w bessie kupować, trzeba mieć pracę i poduszkę finansową. A bessa i kłopoty na rynku pracy lubią przychodzić razem.

<h2 id="znikajace-drzwi-wejsciowe">Znikające drzwi wejściowe</h2>

Na razie nie widać masowej fali zwolnień. Widać coś innego: znikają ogłoszenia na stanowiska dla początkujących. Paul Crow ujął to jednym zdaniem: „Kuby nie trzeba w ogóle zwalniać, po prostu się go nie zatrudnia”.

Liczby to potwierdzają. Według badania Stanforda z sierpnia 2026 roku zatrudnienie ludzi w wieku 22-25 lat w zawodach najbardziej wystawionych na AI jest o 19% niższe, niż byłoby bez tej zmiany, a starszych pracowników w tych samych zawodach to nie dotknęło. Przyczyną są głównie wstrzymane rekrutacje. W Polsce w pierwszej połowie 2026 roku tylko 4,8% ofert pracy w IT na portalu justjoin.it było skierowanych do juniorów. W latach 2021-2022 było to około 12%.

<div class="fala liczby"><div class="liczba"><div class="liczba-duza">-19%</div><div class="liczba-opis">tyle mniej osób w wieku 22-25 lat pracuje w zawodach najbardziej wystawionych na AI, niż pracowałoby bez tej zmiany</div><div class="pasek-w"><div><span>Gdyby nie AI</span><span>100</span></div><div class="tor"><i class="jasny" style="width:100%"></i></div></div><div class="pasek-w"><div><span>Stan faktyczny</span><span>81</span></div><div class="tor"><i style="width:81%"></i></div></div><div class="fala-zrodlo">Stanford Digital Economy Lab, sierpień 2026</div></div><div class="liczba"><div class="liczba-duza">4,8%</div><div class="liczba-opis">ofert pracy w IT na justjoin.it było skierowanych do juniorów w pierwszej połowie 2026 roku, wobec ok. 12% w latach 2021-2022</div><div class="pasek-w"><div><span>Lata 2021-2022</span><span>ok. 12%</span></div><div class="tor"><i class="jasny" style="width:12%"></i></div></div><div class="pasek-w"><div><span>I połowa 2026</span><span>4,8%</span></div><div class="tor"><i style="width:4.8%"></i></div></div><div class="fala-zrodlo">Raport „Junior na rynku pracy 2026”, justjoin.it i rocketjobs.pl</div></div></div>

Rachunek pojedynczej firmy jest prosty. Skoro doświadczony pracownik z AI robi więcej niż kiedyś, po co zatrudniać nowicjusza i płacić mu przez pół roku za naukę? Taka ściana blokuje dwudziestolatków po studiach i tak samo każdego, kto po latach chce zmienić branżę.

W dłuższym terminie to krótkowzroczne. Jeśli firmy przez kilka lat przestaną uczyć nowych ludzi, za dekadę zabraknie doświadczonych specjalistów, tak jak w Szwajcarii zabrakło zegarmistrzów. Crow pyta wprost: skąd wezmą się seniorzy? Firmy myślące dalej niż dwa kwartały mogą traktować szkolenie początkujących jak inwestycję w przyszłą kadrę i zmienić sposób ich wdrażania. Nowa osoba może szybciej wejść w sprawdzanie wyników AI, testowanie, obsługę wyjątków i kontakt z klientem, gdy AI przejmuje przepisywanie danych. Badania przytaczane w odcinku o zegarkach pokazują zresztą, że podpowiedzi AI najmocniej przyspieszają właśnie początkujących. Drugi krok to większa otwartość na ludzi zmieniających branżę. Ktoś z doświadczeniem z innej dziedziny często szybciej bierze odpowiedzialność za proces, nawet jeśli narzędzi uczy się od zera.

Ta sama zmiana ma też drugą stronę. Prowadzący podcast SPEKTRUM opisuje, jak AI zmieniło pracę generalistów. Jeśli znasz temat w 70%, brakujące 30% możesz uzupełnić z AI, i to w każdej dziedzinie, której wcześniej dotknąłeś. Jego firma przestała odrzucać przetargi tylko dlatego, że nie znała systemu klienta. Zamiast wybierać dwie oferty z czterech, przygotowuje wszystkie cztery, a próbną integrację robi w godzinę zamiast w tydzień. Szerokie doświadczenie plus AI to dziś mocna kombinacja.

<h2 id="rachunek-w-glowie">Rachunek w głowie</h2>

Najmniej mówi się o koszcie, który płacimy sami. Paul Crow porównuje pracę z kilkoma agentami do kasjerki przy kasach samoobsługowych: maszyny robią swoje, a jeden człowiek biega między sześcioma stanowiskami, zatwierdza, poprawia i odblokowuje. Agenci kończą zadania szybciej, niż człowiek nadąża sprawdzać. Prowadzący SPEKTRUM mówi o tym samym: pięć otwartych sesji, głowa pęka, a wąskim gardłem jest człowiek.

Znam to z własnego biurka. Kilka okien z agentami, każdy coś skończył, każdy czeka na moją decyzję. Lista rzeczy, które da się zrobić, rośnie szybciej, niż je kończę. AI skraca pojedyncze zadania, ale tych zadań robi się coraz więcej.

Jest też koszt w umiejętnościach. Crow przytacza wpis inżyniera, który zauważył u siebie, że „czego nie zrobi agent, tego nie robi wcale”, i przypomina badanie kierowców: ci, którzy więcej jeździli z GPS-em, gorzej radzili sobie z orientacją w terenie. Mikołaj Abramczuk opisuje badanie MIT „Your brain on ChatGPT”. Osoby piszące wypracowanie z ChatGPT miały najsłabszą łączność między obszarami mózgu i nie potrafiły zacytować zdania z własnego tekstu. Najlepiej wypadli ci, którzy najpierw pisali sami, a dopiero potem dostali AI. Badanie objęło tylko 54 osoby, więc to raczej sygnał niż dowód. Jest jeszcze „konsensus wiedzy”: wszyscy pytają tego samego źródła i dostają podobne odpowiedzi, a znikają fora, książki i rozmowy z kolegami, w których zderzały się różne pomysły.

Abramczuk z całego roku pracy z AI wyciąga prostą radę: zadanie twórcze zacznij od siebie. Kartka, czysty dokument, własne myśli, a dopiero potem AI. Crow zmienił rytm dnia. Pracuje od 11 do 15, w weekendy nie koduje, a gdy agent pracuje, on robi obiad albo czyta książkę. Obie rady wydają mi się rozsądne i dość łatwe do wypróbowania u siebie.

<h2 id="chmura-gigantow-i-modele-lokalne">Chmura gigantów i modele lokalne</h2>

Dziś modele w chmurze są o kilka klas lepsze od tego, co uruchomisz na zwykłym komputerze. Sam pobierałem i testowałem kilka modeli lokalnych. Bez mocnej karty graficznej działały wolno i słabo. Tymczasem duże modele chmurowe w programowaniu, pisaniu, analizie danych i raportach dają dziś realną pomoc, a abonamenty są na razie tanie.

Tu robi się ciekawie. Wielkie firmy dotują dziś te ceny, bo walczą o użytkowników. Na centra danych, karty graficzne i prąd wydają setki miliardów dolarów, a zysku z tego na razie nie ma. Rachunek prędzej czy później przyjdzie, w wyższych abonamentach albo ostrzejszych limitach. Prowadzący SPEKTRUM mówi otwarcie: gdyby dostawca podniósł ceny dziesięć razy, czułby się „jak bez ręki”. Najbardziej martwi go to, że te modele są zamknięte i należą do kilku firm, które po wejściu na giełdę będą musiały zacząć zarabiać.

Druga strona to otwarte modele, które można pobrać i uruchomić bez internetu. Dziś barierą jest sprzęt: komputer, który sensownie uciągnie mocny model lokalny, kosztuje 11-30 tys. zł. A modele z najwyższej półki są jeszcze dalej. W podcaście pada żart o „Claude w pudełku” za 350 tysięcy dolarów. Prowadzący kupiłby go od ręki, nawet gdyby musiał zastawić dom, ale realny koszt takiego sprzętu idzie w miliony. Modele lokalne szybko się jednak poprawiają. Twórcy odchudzają je i destylują, więc coraz lżejsze wersje radzą sobie z coraz trudniejszymi zadaniami. Prawdziwą alternatywą staną się wtedy, gdy na zwykłym laptopie będą działać podobnie dobrze jak dzisiejsza chmura. Na razie to jeszcze nie ten etap.

Ten spór ma tło geopolityczne. W USA postawiono na zamknięte modele kilku największych firm. Otwarte modele napędzają dziś w dużej mierze laboratoria z Chin, często destylując odpowiedzi modeli zachodnich wbrew ich regulaminom. Prowadzący SPEKTRUM przekornie nazywa Chiny „naszą jedyną nadzieją” na konkurencję dla amerykańskich gigantów. A Europa? Mamy polskiego Bielika i francuskiego Mistrala, a w podcaście pada przykład francuskiego banku, któremu wolno korzystać tylko z francuskiego modelu. Trudno dziś zgadnąć, co przeważy. Całkiem możliwe, że oba światy będą działać obok siebie: cięższe zadania w chmurze, a codzienna praca i wrażliwe dane lokalnie.

Jest też praktyczna obrona przed uzależnieniem od jednego dostawcy, którą Abramczuk podaje wprost: trzymaj porządek w folderach i pracuj tak, żeby dało się przenieść całą pracę z jednego narzędzia do drugiego. Sam tak pracuję. Instrukcje dla agentów AI i wszystko, co ważne, trzymam w zwykłych plikach na własnym dysku. Na co dzień korzystam z T3 Code, programu, w którym łatwo przełączam się między modelami różnych dostawców. Zdarzyło mi się przerzucić zadanie w połowie z jednego modelu do drugiego i praca szła dalej bez straty. Jeśli któryś dostawca podniesie ceny, zmienię narzędzie, a moja wiedza i pliki zostaną u mnie.

<h2 id="czego-ai-nie-zrobi-za-nas">Czego AI nie zrobi za nas</h2>

Paul Crow przywołuje obraz pilota. Samolot pasażerski przez większość lotu leci sam, a mimo to nikt nie zwolnił pilotów. Gdy przychodzi burza, awaria albo coś, czego nie ma w instrukcji, ktoś musi przejąć stery i odpowiadać za wynik. Crow mówi o „pieczątce”: lekarz, elektryk czy prawnik, który sprawdzi poradę przygotowaną przez AI i się pod nią podpisze, ma za co wziąć pieniądze. Wiedza staje się łatwo dostępna, a odpowiedzialność za wynik dalej jest po stronie człowieka.

Druga rzecz to dane. W odcinku o zegarkach pada przykład pracownika korporacji, któremu model za 20 dolarów miesięcznie czyta skrzynkę, pliki i rozmowy, a potem pomaga wszystkiego pilnować. Brzmi wygodnie, ale w europejskiej firmie wpuszczenie poczty i danych klientów do chmurowego modelu bez umowy i zabezpieczeń to prosta droga do kłopotów z RODO i do wycieku. Prowadzący SPEKTRUM też to widzi: podłączenie AI do wszystkiego daje najwięcej, ale wymaga oddania mu dużej części swojego życia. Każdy musi sam zdecydować, ile chce oddać.

Ja zdecydowałem się pokazać agentowi AI swoje prywatne pliki i archiwa, bo pomaga mi je porządkować. Dziś są w dużo lepszym stanie niż kiedyś, łatwiej mi nimi zarządzać i wiem, co gdzie leży. Ceną jest to, że te pliki są przetwarzane na serwerach dostawców. W ustawieniach zawsze wyłączam zgodę na trenowanie modeli na moich danych. To zabezpieczenie częściowe, ale warto je ustawić.

Trzecia to utrzymanie. Najbardziej praktyczna dla mnie myśl z całego cyklu to podział z odcinka o Netfliksie: w dobrze zbudowanym narzędziu około 90% pracy wykonuje zwykły kod, a model AI dostaje pytanie w jednym miejscu, tam gdzie na wejściu jest bałagan (zdjęcie faktury, zapytanie od klienta w dziwnym formacie). Wynik i tak zatwierdza człowiek. Tak zbudowałem z pomocą AI kilka własnych narzędzi i to się sprawdza. Ale napisanie działającej wersji w kilka wieczorów to początek. Potem przychodzą testy, dziwne przypadki brzegowe i zmiany po drugiej stronie, na przykład nowy format danych u dostawcy. Abramczuk opisuje to na przykładzie własnej aplikacji, która nie podbiła świata: zakodowanie jej z AI było proste, ale do tego dochodzi bezpieczeństwo, RODO, monitoring, sprzedaż i słuchanie klientów. Jego zdaniem budowanie aplikacji z AI to „nie hop siup”.

Czwarta to wiedza ukryta w procesach. Prowadzący SPEKTRUM w pewnym momencie mówi, że on i jego AI mogliby zastąpić wielu ludzi z pracy biurowej, i od razu dodaje, że może to być arogancja, bo nie widzi tego, co jest „pod spodem”. Tę ostrożność biorę za trafną. Przy każdym wdrożeniu wychodzą wyjątki, które zna tylko „pan Zbyszek”.

<h2 id="na-koniec">Na koniec</h2>

Nie mam szklanej kuli. Nie wiem, czy bańka AI pęknie za rok, czy za pięć lat, ani czy przeważy chmura, czy modele na naszych laptopach. Z tych materiałów i własnych prób biorę dla siebie kilka prostych zasad. Patrzeć, kto płaci za zmianę, a kto na niej zarabia. Świadomie decydować, co pokazuję AI, wyłączać trenowanie modeli na moich danych i trzymać pracę w plikach, które mogę zabrać ze sobą. Zaczynać od samodzielnego myślenia, a dopiero potem otwierać AI. Pracować w rytmie, który da się utrzymać dłużej niż przez miesiąc. I pamiętać, że pod każdym wynikiem ktoś musi się podpisać.

Ciekawy jestem, jak Ty to widzisz. Na którym piętrze lejka Karpathy'ego jesteś dziś i co AI już zmieniło w Twojej pracy? ;-)

<h2 id="zrodla">Źródła</h2>

Kanał „Zgodnie z procesem”:

1. [Bańka AI pęknie. Ale kolej w 1840 nauczyła nas, co zostanie](https://www.youtube.com/watch?v=Ls8qncWkyqQ)
2. [Czy AI powtórzy 30 straconych lat silnika elektrycznego?](https://www.youtube.com/watch?v=ZXj62kdzRc8)
3. [Niemcy odrzucili moją kartę. Twoja firma odrzuci AI](https://www.youtube.com/watch?v=vaLbhdO2k3g)
4. [Dlaczego AI daje Ci limit? Netflix przerabiał to w 2007](https://www.youtube.com/watch?v=pbvJehUYdMo)
5. [Kto będzie pracował za 20 lat?](https://www.youtube.com/watch?v=XIlqBrRvHJw)

Podcast i pozostałe filmy:

- SPEKTRUM Online: [20 milionów ludzi odjeżdża. Lejek Karpathy'ego i praca z agentami AI](https://www.youtube.com/watch?v=GO9NngNZ-S8)
- Mikołaj Abramczuk: [Czego nauczył mnie rok z AI (9 szczerych lekcji)](https://www.youtube.com/watch?v=w7s00_6f8RU)
- Paul Crow: [AI przepaliło mi mózg. Co zrobiłem, żeby to zatrzymać?](https://www.youtube.com/watch?v=4kRgp9utO_4)
- Paul Crow: [Czy AI zabierze ci pracę? Tak będzie wyglądał rynek w 2036](https://www.youtube.com/watch?v=Sx4CYs4frUI)

Dane: Stanford Digital Economy Lab, [Canaries in the Coal Mine?](https://digitaleconomy.stanford.edu/publication/canaries-in-the-coal-mine-six-facts-about-the-recent-employment-effects-of-artificial-intelligence/) (aktualizacja z sierpnia 2026), oraz raport justjoin.it i rocketjobs.pl [Junior na rynku pracy 2026](https://rocketjobs.com/raport-junior-2026/raport) (omówienie w [money.pl](https://www.money.pl/gospodarka/coraz-trudniej-o-pierwsza-prace-w-branzy-it-sztuczna-inteligencja-zmienia-wymagania-wobec-juniorow-7357619352545504a.html)).

<div class="fala nota"><h3>Jak powstał ten tekst</h3><p>Ten wpis powstał tak, jak opisuję pracę z agentami. Temat i pomysł są moje. Wybrałem filmy i podcast, napisałem wstęp, powiedziałem, co ma się znaleźć w tekście, dopisałem własne doświadczenia, czytałem i komentowałem każdą wersję i decydowałem, co zostaje. Agenci AI (Claude i Gemini) pobrali transkrypcje filmów, streścili je, sprawdzili liczby w źródłach, zaproponowali kompozycję i grafiki. Myśli z filmów należą do ich autorów, linki są wyżej. Ile procent jest czyje, trudno mi policzyć. Podpisuję się pod całością ja. Ilustrację na górze wygenerowałem z pomocą AI.</p></div>

<script>
(function(){var l=document.querySelector('[data-lejek]');if(!l)return;
var k=l.querySelector('.lejek-komentarz'),b=l.querySelectorAll('.pietro');l.querySelector('[data-lejek-podpowiedz]').hidden=false;
b.forEach(function(x){x.addEventListener('click',function(){b.forEach(function(y){y.setAttribute('aria-pressed',y===x?'true':'false')});k.textContent=x.dataset.komentarz;k.hidden=false;});});})();
</script>
