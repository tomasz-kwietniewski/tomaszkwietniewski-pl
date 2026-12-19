---
title: "Polityka prywatności - aplikacja Hormon Wzrostu Dawkowanie"
slug: "hormon-wzrostu-dawkowanie-prywatnosc"
date: "2026-10-06T12:00:00"
modified: "2026-12-19T21:00:00"
url_stara: "https://tomaszkwietniewski.pl/hormon-wzrostu-dawkowanie/polityka-prywatnosci/"
typ: "strona"
---

<p>Polityka dotyczy aplikacji <strong>Hormon Wzrostu Dawkowanie</strong> w dwóch wersjach, wydawanych
przez Z sensem Tomasz Kwietniewski:</p>
<ul>
<li>aplikacji na Androida (<a href="https://play.google.com/store/apps/details?id=pl.hormonwzrostu">Google Play</a>),</li>
<li>wersji webowej na iPhone'a i inne urządzenia pod adresem
<a href="https://hormon.tomaszkwietniewski.pl">hormon.tomaszkwietniewski.pl</a>.</li>
</ul>

<h2>Krótko</h2>

<p>Obie wersje przechowują wszystkie wpisane dane <strong>wyłącznie lokalnie na urządzeniu użytkownika</strong>.
Aplikacja <strong>nie wysyła tych danych</strong> do twórcy ani do osób trzecich, nie zawiera reklam ani
narzędzi analitycznych i nie wymaga konta. Wersja na Androida nie korzysta z internetu. Wersja webowa
pobiera z serwera wyłącznie własne pliki (kod, style, ikony) - szczegóły w osobnej sekcji niżej.</p>

<h2>Jakie dane są przetwarzane</h2>

<p>Dane wpisane przez użytkownika i przechowywane lokalnie (w pamięci aplikacji albo przeglądarki):</p>
<ul>
<li>imię dziecka, nazwa leku, parametry dawkowania (pojemność ampułki, dawka dzienna, data startu),</li>
<li>godzina przypomnienia, oznaczenia podanych i pominiętych dawek w poszczególnych dniach, faktycznie podane dawki (korekty), daty otwarcia nowej ampułki, miejsca wkłucia i opcjonalne komentarze,</li>
<li>wybrany język interfejsu,</li>
<li>w wersji webowej także kilka ustawień technicznych, np. czy ukryto podpowiedź o instalacji i na jaką godzinę dodano przypomnienie do kalendarza.</li>
</ul>

<p>Te dane mogą opuścić urządzenie tylko w trzech sytuacjach:</p>
<ul>
<li>gdy użytkownik <strong>samodzielnie</strong> wyeksportuje kopię zapasową (JSON) albo zestawienie (.xlsx),
pobierając plik albo udostępniając go wybranej aplikacji (np. Dysk Google, poczta, Pliki),</li>
<li>gdy doda przypomnienie do kalendarza synchronizowanego z chmurą (wersja webowa, opis niżej),</li>
<li>w ramach systemowej kopii zapasowej Androida (opis niżej).</li>
</ul>
<p>Miejsce docelowe i bezpieczeństwo takich plików i kopii zależą wtedy od użytkownika i wybranej usługi.</p>

<h2>Kopie zapasowe systemu Android</h2>

<p>Jeśli użytkownik ma włączoną kopię zapasową Androida (Auto Backup), system może skopiować dane
aplikacji na <strong>konto Google użytkownika</strong> zgodnie z polityką prywatności Google. Twórca
aplikacji nie ma do nich dostępu.</p>

<h2>Wersja webowa (iPhone i przeglądarka)</h2>

<ul>
<li><strong>Gdzie są dane.</strong> Wersja webowa zapisuje dane w pamięci przeglądarki (localStorage) na tym
urządzeniu. Każda przeglądarka ma własną pamięć, a na iPhonie osobną pamięć mają też aplikacja dodana
do ekranu głównego i ta sama strona otwarta w karcie Safari. Wyczyszczenie danych witryny albo
usunięcie aplikacji z ekranu głównego usuwa zapisane dane, a w trybie prywatnym znikają one po
zamknięciu karty, dlatego warto regularnie zapisywać kopię zapasową.</li>
<li><strong>Działanie bez internetu.</strong> Pliki aplikacji są zapisywane w pamięci podręcznej przeglądarki
(service worker), żeby aplikacja działała offline. Aplikacja może też poprosić przeglądarkę o trwałe
przechowywanie danych, żeby nie zostały usunięte automatycznie przy braku miejsca. Nie prosi
o uprawnienia do powiadomień, lokalizacji, aparatu, mikrofonu ani kontaktów.</li>
<li><strong>Hosting i logi serwera.</strong> Stronę hormon.tomaszkwietniewski.pl hostuje GitHub, Inc. (USA)
w usłudze GitHub Pages. Przy pierwszym otwarciu przeglądarka pobiera z serwera pliki aplikacji, a przy
kolejnych otwarciach z dostępem do internetu sprawdza, czy jest nowsza wersja. Przy każdym takim
zapytaniu GitHub zapisuje w logach serwera standardowe dane techniczne, w tym adres IP. Dane wpisane
w aplikacji nie są w tych zapytaniach przesyłane. Podstawa: prawnie uzasadniony interes (art. 6 ust. 1
lit. f RODO - bezpieczeństwo i prawidłowe działanie strony). Twórca aplikacji nie ma dostępu do tych
logów; okres ich przechowywania ustala GitHub. Przekazywanie danych do USA odbywa się na podstawie
decyzji Komisji Europejskiej o odpowiednim stopniu ochrony (EU-US Data Privacy Framework), którą GitHub
jest objęty.</li>
<li><strong>Bez cookies i zewnętrznych usług.</strong> Strona nie ustawia plików cookies i nie ładuje
skryptów, czcionek ani innych zasobów z zewnętrznych serwisów.</li>
<li><strong>Przypomnienie w kalendarzu.</strong> Po wybraniu przypomnienia aplikacja tworzy na urządzeniu plik
kalendarza (.ics) z codziennym wydarzeniem, zapisuje go w pamięci podręcznej przeglądarki i stamtąd
przekazuje do Kalendarza. Plik nie jest wysyłany na serwer. Wydarzenie zawiera imię dziecka (jeśli
zostało wpisane) i nazwę „hormon wzrostu”, bez dawki. Po dodaniu do kalendarza wydarzenie podlega
ustawieniom tej aplikacji, np. synchronizacji z iCloud zgodnie z polityką prywatności Apple.</li>
</ul>

<h2>Uprawnienia (wersja na Androida)</h2>

<ul>
<li><strong>Powiadomienia</strong> - do wyświetlania przypomnień o dawce.</li>
<li><strong>Dokładne alarmy (budzik)</strong> - aby przypomnienie pojawiało się punktualnie.</li>
<li><strong>Uruchamianie przy starcie systemu</strong> - aby odtworzyć zaplanowane przypomnienie po ponownym uruchomieniu telefonu.</li>
<li><strong>Wyłączenie optymalizacji baterii</strong> (opcjonalne, tylko za zgodą użytkownika) - aby system nie opóźniał przypomnień.</li>
</ul>

<p>Aplikacja na Androida <strong>nie ma uprawnienia</strong> dostępu do internetu i nie korzysta z lokalizacji,
kontaktów, aparatu ani mikrofonu.</p>

<h2>Dzieci</h2>

<p>Aplikacja jest narzędziem dla rodzica lub opiekuna. Dane dziecka (imię, schemat leczenia) wpisuje
i kontroluje wyłącznie rodzic lub opiekun, lokalnie na swoim urządzeniu.</p>

<h2>Administrator, kontakt i Twoje prawa</h2>

<p>Danych wpisanych w aplikacji twórca nie otrzymuje i nie ma do nich dostępu. Administratorem danych
z korespondencji e-mail oraz danych technicznych związanych z działaniem strony jest Tomasz Kwietniewski,
prowadzący działalność gospodarczą pod firmą Z sensem Tomasz Kwietniewski (NIP 8222195830). Pełne dane
administratora, okresy przechowywania i Twoje prawa, w tym prawo skargi do Prezesa Urzędu Ochrony Danych
Osobowych, opisuje <a href="/polityka-prywatnosci/">polityka prywatności strony</a>.</p>

<p>W sprawach dotyczących tej polityki i aplikacji: <a href="mailto:kontakt@tomaszkwietniewski.pl">kontakt@tomaszkwietniewski.pl</a>.
W wiadomości nie trzeba podawać danych o zdrowiu dziecka - do zgłoszenia problemu wystarczy opis,
co się dzieje w aplikacji.</p>

<hr>

<h2>Privacy Policy - Growth Hormone Dosing (English)</h2>

<p>This policy covers both versions of the app published by Z sensem Tomasz Kwietniewski: the Android
app on <a href="https://play.google.com/store/apps/details?id=pl.hormonwzrostu">Google Play</a> and the
web version for iPhone and other devices at
<a href="https://hormon.tomaszkwietniewski.pl">hormon.tomaszkwietniewski.pl</a>.</p>

<p>Both versions store all entered data <strong>only locally on the device</strong>. The app <strong>does not
send this data</strong> to the developer or third parties, has no ads, no analytics, and requires no account.
The Android app has no internet access. The web version only downloads its own files (code, styles, icons)
from the server.</p>

<p>Data entered by the user (child's name, medicine and dosing parameters, reminder time, records of given
and skipped doses, actual dose corrections, new-ampoule dates, injection sites, optional comments,
language; in the web version also a few technical settings) can leave the device only when the user
<strong>manually</strong> exports a backup (JSON) or a spreadsheet (.xlsx) by downloading or sharing it,
when the user adds the reminder to a cloud-synced calendar, or through Android Auto Backup, which may
copy app data to the user's Google account under Google's privacy policy. The developer has no access
to it.</p>

<p>Web version: data is kept in the browser's local storage on that device. Each browser has separate
storage, and on iPhone the Home Screen app and a Safari tab are separate too; clearing website data or
removing the app deletes it, and in private browsing it is gone when the tab closes, so regular
backups are recommended. App files are
cached by a service worker for offline use, and the app may ask the browser for persistent storage.
It does not request notification, location, camera, microphone or contacts permissions. The site is
hosted by GitHub, Inc. (USA) on GitHub Pages. The first visit downloads the app files and later visits
with an internet connection check for a newer version; GitHub records standard technical data,
including IP addresses, in server logs (legitimate interest under Art. 6(1)(f) GDPR - site security and
proper operation; transfers to the USA under the EU-US Data Privacy Framework). The developer has no
access to these logs. Entered data is never part of these requests. The site sets no cookies and loads
no third-party scripts, fonts or other resources. The calendar reminder is a .ics file created on the
device, kept in the browser cache and never uploaded; the event contains the child's name (if entered)
and "growth hormone", without the dose. Once added to a calendar, it follows that calendar's settings,
such as iCloud sync under Apple's privacy policy.</p>

<p>Android permissions: notifications, exact alarms, run at startup, and optional battery-optimization
exemption (only with the user's consent) - all for on-time reminders. The Android app has no internet
permission and does not use location, contacts, camera or microphone.</p>

<p>Children: the app is a tool for parents and caregivers. A child's data (name, treatment schedule) is
entered and controlled only by the parent or caregiver, locally on their device.</p>

<p>Controller and contact: the developer never receives data entered in the app. The controller of email
correspondence and of technical data related to the website is Tomasz Kwietniewski, trading as Z sensem
Tomasz Kwietniewski (NIP/tax ID 8222195830). Full controller details and your rights, including the
right to lodge a complaint with the Polish supervisory authority (UODO), are in the
<a href="/polityka-prywatnosci/">website privacy policy</a> (in Polish). Contact:
<a href="mailto:kontakt@tomaszkwietniewski.pl">kontakt@tomaszkwietniewski.pl</a>.</p>
