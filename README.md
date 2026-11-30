# Klupa

Aplikacija za rukometne trenere: momčad, statistika utakmice uživo, napredak igrača, a kasnije i kondicijska priprema.

Trenutno je ovo **prototip** u jednoj HTML datoteci, bez build koraka i bez ovisnosti.

## Što radi

- **Momčad:** igrači s brojem, imenom i pozicijom (golman, krila, vanjski, pivot).
- **Utakmica uživo:** sat (2 × 30 min), rezultat, unos događaja dodirom na igrača:
  - gol, promašaj, obrana i primljen gol, sa zonom (krilo, 6 m, 9 m, 7 m, kontra)
  - asistencija, tehnička greška, ukradena lopta
  - 2 minute (s odbrojavanjem na kartici igrača), žuti i crveni karton
  - poništavanje zadnjeg događaja i brisanje bilo kojeg događaja iz tijeka
- **Statistika:** po utakmici ili za cijelu sezonu. Učinkovitost šuta po igraču i zoni, 7 m, obrane golmana u postocima, tehničke greške, isključenja.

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
team/players     { list: [{ id, num, name, pos }] }
matches/<id>     { id, opp, date, home, clock, ended,
                   events: [{ id, t, type, pid, zone? }] }
```

`type` je jedan od: `goal`, `miss`, `save`, `conc`, `opp`, `ast`, `tf`, `st`, `two`, `yel`, `red`.

## Plan

- [ ] Kondicijska priprema: testovi (sprint 20/30 m, skok, yo-yo), praćenje opterećenja (RPE × trajanje)
- [ ] Evidencija treninga i dolazaka
- [ ] Napredak igrača kroz sezonu (grafovi)
- [ ] Pravi offline način rada (PWA, service worker)
- [ ] Vlastiti backend (npr. Supabase, EU regija): računi, klubovi, više ekipa, uloge (trener, pomoćni, kondicijski, igrač)
- [ ] GDPR: privole, posebno za maloljetne igrače i zdravstvene podatke
