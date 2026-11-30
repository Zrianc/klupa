# Klupa

Aplikacija za rukometne trenere: momčad, statistika utakmice uživo, napredak igrača, a kasnije i kondicijska priprema.

Trenutno je ovo **prototip** u jednoj HTML datoteci, bez build koraka i bez ovisnosti.

## Što radi

- **Momčad:** igrači se unose samo po poziciji (golman, krila, vanjski, pivot) i imenu, bez brojeva. Igrači su svugdje grupirani po pozicijama (utakmica, statistika, treninzi, kondicija).
- **Utakmica uživo:** sat (2 × 30 min), rezultat, unos događaja dodirom na igrača:
  - gol, promašaj, obrana i primljen gol, sa zonom (krilo, 6 m, 9 m, 7 m, kontra)
  - asistencija, tehnička greška, ukradena lopta
  - 2 minute (s odbrojavanjem na kartici igrača), žuti i crveni karton
  - poništavanje zadnjeg događaja i brisanje bilo kojeg događaja iz tijeka
- **Statistika:** po utakmici ili za cijelu sezonu. Učinkovitost šuta po igraču i zoni, 7 m, obrane golmana (i po zonama), tehničke greške, isključenja.
- **Taktika i polazi:** ploča s terenom (napad, obrana 6:0/5:1/3:2:1/4:2, golman, lopta). Povlačenje igrača (lopta i strelice idu s njima), strelice za kretanje, dodavanje (lopta prelazi primatelju) i šut, više koraka po polazu i animacija. Postava po pozicijama iz vlastite momčadi (prezimena na ploči). Igrač više: obrana se automatski svede na 5 (5:0); igrač manje: makne se jedan napadač (zadano pivot, može se odabrati). Knjižnica polaza s vrstom (napad, kontra, igrač više/manje, obrana, prekidi) i opisom.
- **Treninzi:** datum, tip (tehnika, taktika, snaga, izdržljivost, brzina/agilnost, golmanski, kombinirani, regeneracija, prijateljska utakmica), trajanje, intenzitet (RPE), bilješka i prisutnost igrača. Pregled zadnjih 30 dana po tipu, tjedno opterećenje (RPE × min) i dolaznost po igraču.
- **Kondicija:** mjerenja po datumu za svakog igrača:
  - tijelo: visina, težina, masno tkivo, BMI (izračunava se)
  - testovi: sprint 20/30 m, skok (CMJ), skok u dalj, beep test (razina/dionica), yo-yo IR1, T-test agilnosti, bench i čučanj 1RM
  - pregled momčadi sa zadnjim vrijednostima i promjenom od prethodnog mjerenja; povijest i trend po igraču

## Pokretanje

Otvori `index.html` u pregledniku. To je sve.

Za testiranje na mobitelu u lokalnoj mreži:

```sh
python3 -m http.server 8000
# zatim na mobitelu otvori http://<IP-računala>:8000
```

## Spremanje podataka

- **Kao Claude artifact:** podaci idu u bazu koju claude.ai daje uz stranicu (`claude.use("db")`) i dijele se među uređajima.
- **Samostalno** (npr. otvoreno iz ovog repozitorija): podaci ostaju u `localStorage` preglednika, samo na tom uređaju.

Model podataka:

```
team/players     { list: [{ id, name, pos }] }
team/plays       { list: [{ id, name, cat, form, note, out: [ključ], missA, lineup: { a1..a6: pid }, frames: [{ pos: { a1..a6, d1..d6, g }, hold, ball: [x,y], arrows: [{ t, from, to?, x1, y1, x2, y2 }] }] }] }
                 (teren 200 × 200 = pola terena 20 × 20 m, gol na y = 0; hold = igrač koji ima loptu, ball = položaj slobodne lopte)
team/trainings   { list: [{ id, date, type, dur, rpe, note, present: [pid] }] }
team/fitness     { entries: [{ id, pid, date, v: { h, w, fat, s20, s30, cmj, beep, yoyo, lj, tt, bp, sq } }] }
                 (beep = razina + dionica/100, npr. 11/7 → 11.07)
matches/<id>     { id, opp, date, home, clock, ended,
                   events: [{ id, t, type, pid, zone? }] }
```

`type` je jedan od: `goal`, `miss`, `save`, `conc`, `opp`, `ast`, `tf`, `st`, `two`, `yel`, `red`.

## Plan

- [x] Kondicijski testovi i mjerenja tijela
- [x] Treninzi, tipovi treninga, dolaznost i opterećenje (RPE × trajanje)
- [ ] RPE po igraču (umjesto jednog za cijeli trening)
- [ ] Evidencija treninga i dolazaka
- [ ] Napredak igrača kroz sezonu (grafovi)
- [ ] Pravi offline način rada (PWA, service worker)
- [ ] Vlastiti backend (npr. Supabase, EU regija): računi, klubovi, više ekipa, uloge (trener, pomoćni, kondicijski, igrač)
- [ ] GDPR: privole, posebno za maloljetne igrače i zdravstvene podatke
