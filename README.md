# Klupa

Verzija za **GRK Varaždin** (1. HRL Sjever). Prvenstvene utakmice dolaze iz službenog HRS rasporeda; u kalendar se ručno dodaju treninzi, kup i prijateljske utakmice.

Aplikacija za rukometne trenere: momčad, utakmice uživo, statistika, taktika i polazi, treninzi, kondicija i kalendar sezone.

Ovo je **prototip** u jednoj HTML datoteci, bez build koraka i bez ovisnosti.

## Što radi

- **Utakmica uživo**
  - sat (2 × 30 min), rezultat, poluvrijeme
  - tko je na terenu (ulazi i izlazi) i minutaža za svakog igrača
  - time-outovi za obje ekipe (najviše 3)
  - unos dodirom na igrača: gol, promašaj, obrana ili primljen gol, sa zonom šuta (krilo, 6 m, 9 m, 7 m, kontra) i dijelom gola (mreža 3 × 3, pogled iz polja; kod promašaja još pored/preko, okvir, blok)
  - asistencija, tehnička greška, ukradena lopta, blok, izboren i skrivljen 7 m, 2 minute (s odbrojavanjem), žuti i crveni karton
  - isključenje protivnika ("2′ protivnik"), pa semafor pokazuje brojčano stanje (npr. 6:5)
  - gol protivnika se upisuje golmanu koji je na terenu, s brojem protivničkog strijelca
- **Izvještaj utakmice:** rezultat i poluvrijeme, igrači s minutama, golmani, zone, tijek rezultata po 10 minuta, strijelci protivnika. Tekst se kopira za poruku.
- **Kalendar:** mjesečni kalendar s grbom protivnika na danu utakmice (i rezultatom kad je odigrana) i točkicama za treninge. Klik na dan otvara sve detalje utakmice ili treninga. Grb kluba se dodaje kao slika; bez slike se prikazuje znak s inicijalima. Planirane utakmice i treninzi (datum, vrijeme, dvorana). Utakmica se iz kalendara pokreće jednim dodirom, a trening se iz kalendara upisuje. Pregled sezone: pobjede, neriješene, porazi, gol razlika, sljedeća utakmica.
- **Momčad:** igrači se unose po poziciji i imenu, bez brojeva. Igrači su svugdje grupirani po pozicijama. Nedostupni igrači su označeni.
- **Profil igrača:**
  - dostupnost: ozljeda, bolest, suspenzija ili odsutnost, s očekivanim povratkom i poviješću
  - bilješke trenera
  - statistika po utakmicama i šut-karta gola
  - kondicija, dolaznost i opterećenje po tjednima
- **Statistika:** odvojeno za prvenstvo (HRS), kup i prijateljske (ili sve zajedno), po utakmici ili za sezonu; isto u profilu igrača
  - šut po igraču i zoni, 7 m
  - obrane golmana (po zonama i po dijelovima gola)
  - šut-karta gola za naš šut i za golmane
  - strijelci protivnika
  - napadi: učinkovitost, pozicijski napad i kontra, napad protivnika
  - brojčano stanje: jednak broj igrača, igrač više, igrač manje
  - plus/minus po igraču (gol razlika dok je na terenu)
  - ocjena igrača po utakmici i **najboljih 7** po pozicijama; igrač utakmice u izvještaju
- **Taktika i polazi:**
  - ploča s terenom: napad, obrana 6:0, 5:1, 3:2:1 ili 4:2, golman
  - lopta je uvijek kod igrača i ide s njim; dodavanje je prebacuje primatelju
  - strelice za kretanje, dodavanje i šut; više koraka po polazu i animacija
  - postava iz vlastite momčadi po pozicijama
  - igrač više ili manje automatski makne jednog obrambenog igrača ili napadača
  - vidi se na koliko je treninga polaz uvježban
- **Treninzi:**
  - tip, trajanje, intenzitet (RPE) za ekipu ili za svakog igrača posebno, prisutnost (nedostupni nisu unaprijed označeni)
  - sadržaj treninga: vježbe iz biblioteke i polazi
  - pregled po tipu i tjedno opterećenje
  - **opterećenje svakog igrača:** zadnjih 7 dana u odnosu na prosjek zadnja 4 tjedna, s upozorenjem na nagli skok (omjer > 1,5). Računa se tek s barem 3 tjedna podataka.
  - dolaznost
- **Biblioteka vježbi:** naziv, tip, trajanje i opis. Vježbe se jednim dodirom dodaju u trening.
- **Kondicija:** visina, težina, masno tkivo, BMI, sprint 20/30 m, CMJ, skok u dalj, beep test, yo-yo IR1, T-test, bench i čučanj 1RM. Prikazuje se povijest i napredak, prosjek ekipe i po skupinama pozicija (golmani, krila, vanjski, pivoti), mjesto igrača u ekipi te upozorenje **Pad forme** kad je zadnje mjerenje osjetno slabije od prethodnog (sprint/T-test ≥ 3 %, skok u dalj ≥ 4 %, CMJ ≥ 6 %, bench/čučanj ≥ 7 %, yo-yo ≥ 10 %, beep ≥ pola razine, masno tkivo +2). U profilu igrača kondicija i opterećenje su zajedno.

## HRS: raspored, rezultati i ljestvica

Službeni podaci 1. HRL Sjever preuzimaju se s HRS-a (Sportinfo centar, `natjecanje2005.js`), istim postupkom kao na web stranici kluba (`Zrianc/grk-varazdin`).

- `scripts/hrs-sync.mjs` preuzme natjecanje, izdvoji utakmice GRK Varaždina, izračuna ljestvicu (2-1-0, međusobni susreti, gol razlika) i preuzme grbove klubova.
- `scripts/crests.py` smanji grbove na 96 px, da `hrs.json` ostane malen.
- `.github/workflows/hrs.yml` to radi svaka 3 sata, a vikendom navečer svaki sat. Rezultat je `hrs.json` u repozitoriju.
- Aplikacija čita `hrs.json`: utakmice i rezultati u kalendaru (s kolom, vremenom i dvoranom), ljestvica, grbovi i sljedeća utakmica na ekranu utakmice. Utakmica s HRS-a pokreće se jednim dodirom i povezana je sa službenim podacima.
- **Nova sezona:** HRS otvara novo natjecanje s novim brojem. Promijeni `natjecanje` u `CFG` na vrhu `scripts/hrs-sync.mjs` (broj s adrese `hrs.hr/natjecanje/?natjecanje=…`).

## Pokretanje

Otvori `index.html` u pregledniku.

Za instalaciju na mobitel i rad bez interneta poslužuj mapu preko HTTPS-a, npr. GitHub Pages ili bilo koji statični hosting. Zatim u pregledniku na mobitelu odaberi "Dodaj na početni zaslon". `sw.js` sprema aplikaciju za rad bez interneta, a `manifest.webmanifest` i ikone omogućuju instalaciju.

Lokalno testiranje:

```sh
python3 -m http.server 8000
# zatim otvori http://localhost:8000
```

## Spremanje podataka

- **Kao Claude artifact:** podaci idu u bazu koju claude.ai daje uz stranicu (`claude.use("db")`) i dijele se među uređajima.
- **Samostalno:** podaci ostaju u `localStorage` preglednika, samo na tom uređaju.

Model podataka:

```
team/players     { list: [{ id, name, pos, note }] }
team/injuries    { list: [{ id, pid, kind: inj|ill|sus|oth, what, from, to, note, done, back }] }
team/trainings   { list: [{ id, date, type, dur, rpe, prpe: { pid: rpe }, note, present: [pid], drills: [id], plays: [id] }] }
team/drills      { list: [{ id, name, type, dur, desc }] }
clubs/<ključ>    { name, crest }   (grb kao mala slika, ključ = normalizirano ime kluba)
team/calendar    { list: [{ id, kind: m|t, date, time, title, home, place, note, doneId }] }
team/fitness     { entries: [{ id, pid, date, v: { h, w, fat, s20, s30, cmj, beep, yoyo, lj, tt, bp, sq } }] }
                 (beep = razina + dionica/100, npr. 11/7 → 11.07)
team/plays       { list: [{ id, name, cat, form, note, out: [ključ], missA, lineup: { a1..a6: pid },
                   frames: [{ pos: { a1..a6, d1..d6, g }, hold, ball: [x,y], arrows: [{ t, from, to?, x1, y1, x2, y2 }] }] }] }
                 (teren 200 × 200 = pola terena 20 × 20 m, gol na y = 0)
matches/<id>     { id, opp, date, home, clock, ended, rpe,
                   events: [{ id, t, type, pid, zone?, spot?, on? }] }
```

Tipovi događaja (`type`): `goal`, `miss`, `save`, `conc`, `opp`, `ast`, `tf`, `st`, `blk`, `s7w`, `s7c`, `two`, `yel`, `red`, `o2`, `in`, `out`, `to`, `oto`.

Ocjena igrača: gol +1, asistencija i ukradena lopta +0,7, blok i izboren 7 m +0,5, obrana +1; promašaj −0,5, primljeni gol (golman) −0,4, tehnička i 2 minute −1, skrivljen 7 m −0,5, crveni −2.
`spot` je 0–8 (mreža gola 3 × 3, red po red, pogled iz polja) ili `out`, `post`, `blk`. `on` je broj protivničkog igrača.

## Plan

- [x] Momčad po pozicijama, utakmica uživo, statistika
- [x] Taktika i polazi
- [x] Treninzi, vježbe, opterećenje i upozorenja
- [x] Kondicija
- [x] Profil igrača, ozljede i dostupnost
- [x] Šut-karta gola, minutaža, time-outovi, protivnik
- [x] Izvještaj utakmice, kalendar
- [x] Instalacija i rad bez interneta (PWA)
- [ ] Vlastiti backend (npr. Supabase, EU regija): računi, klubovi, više ekipa, sigurnosne kopije
- [ ] Uloge: glavni, pomoćni i kondicijski trener; pristup za igrače (vlastiti profil, RPE nakon treninga, potvrda dolaska)
- [ ] GDPR: privole, posebno za maloljetne igrače i zdravstvene podatke
- [ ] Podjela koda u više datoteka kad prototip preraste jednu stranicu
