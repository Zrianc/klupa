statusi = ["Neodigrana", "Igra se", "Završena", "Nakon produžetaka", "Nakon penala", ""];
tipoviDogadjaja = ["gol", "žuti karton", "crveni karton", "korner", "ušao", "", "promašen penal"];
//baseDir = "https://coman.seha-league.ru/";
baseDir = "https://www.sportinfocentar2.com/livescore/unistat/";
//baseDir = "http://167.235.162.144/livescore/unistat/";
//baseDir = "";
tbs = [];
var natjecanjeobjekt;
var BrziStatusi = [["", "Igra se", "kr.p.", "Kraj", "Odgođ.", "Prekinuto", "Otkazano", "Poništeno"], ["", "In play", "E.p.", "End", "Postp.", "Interr.", "Cancelled", "Voided"], ["", "Igra se", "kr.p.", "Kraj", "Odgođ.", "Prekinuto", "Otkazano", "Poništeno"], ["", "Igra se", "kr.p.", "Kraj", "Odgođ.", "Prekinuto", "Otkazano", "Poništeno"], ["", "в игре", "ок.п.", "оконч.", "отлож..", "прервано", "отменено", "аннулировано"], ["", "Oyunda", "D.s.", "Bitti", "Ert.", "Yarım kaldı", "İptal edildi", "Geçersiz"], ["", "Se igra", "kr.p.", "Kraj", "Odg.", "Prekinato", "Otkazano", "Poništeno"]];
var prijevodi = [["kr.", ".p.", "K", "Kratka statistika", "O", "Opširna statistika", "D", "Svi događaji", "Ekipa", "Igrač", "Događaji"], ["E.", ".h.", "B", "Basic statistics", "D", "Detailed statistics", "P", "Play-by-play", "Team", "Player", "Play-by-play"], ["kr.", ".p.", "K", "Kratka statistika", "O", "Opširna statistika", "D", "Svi događaji", "Ekipa", "Igrač", "Događaji"], ["kr.", ".p.", "K", "Kratka statistika", "O", "Opširna statistika", "D", "Hronologija", "Ekipa", "Igrač", "Dešavanja"],  ["ок.", ".п.", "Б", "Базовая статистика", "Д", "Детальная статистика", "П", "Ход игры", "Team", "Player", "Ход игры"], ["E.", ".h.", "T", "Temel istatistikler", "D", "Detaylı istatistikler", "Da", "Dakika dakika maç", "Takım", "Oyuncu", "Dakika dakika maç"], ["kr.", ".p.", "K", "Kratka statistika", "O", "Opširna statistika", "D", "Nastani", "Tim", "Igrač", "Nastani"]];



var sviprijevodi = [{preuzmitePDF: "Preuzmite PDF", tablica: "Tablica", rezultati: "Rezultati", raspored: "Raspored", strijelci: "Strijelci", statistika: "Statistika", rezultatiraspored: "Rezultati i raspored", aktualno: "Aktualno",
                     utakmica: "Utakmica", utakmicaK: "U", pobjeda: "Pobjeda", pobjedaK: "P", neodlucenih: "Neodlučenih", neodlucenihK: "N", izgubljenih: "Izgubljenih", izgubljenihK: "I", golrazlika: "Gol-razlika", golrazlikaK: "Gol-raz.", bodova: "Bodova", bodovaK: "B", medjusobne: "Međusobne utakmice (izjednačeni bodovi)", medjusobneK:"Međ.", forma: "Forma", formaK: "Forma", kolo: "kolo", igrac: "Igrač", golman: "Golman", odgodjeno: "Odg.", otkazano: "Otk.", ponisteno: "Pon.", dokumenti: "Dokumenti", teamroster: "Sastav ekipe", sezona: "Sezona", domavani:["D", "G"], suci: "Suci", delegat: "Delegat", sudac: "Sudac", ekipe: "Ekipe", definitivnalista: "Definitivna lista", provlista: "Provisional lista"},
                     {preuzmitePDF: "Download PDF", tablica: "Standings", rezultati: "Results", raspored: "Schedule", strijelci: "Scorers", statistika: "Statistics", rezultatiraspored: "Results and schedule", aktualno: "Current",
                     utakmica: "Games", utakmicaK: "G", pobjeda: "Wins", pobjedaK: "W", neodlucenih: "Draws", neodlucenihK: "D", izgubljenih: "Lost", izgubljenihK: "L", golrazlika: "Goal-difference", golrazlikaK: "GD",  bodova: "Points", bodovaK: "P", medjusobne: "Head to head (tied points)", medjusobneK:"H2H pts", forma: "Form", formaK: "Form", kolo: "round", igrac: "Player", golman: "Goalkeeper", golman: "Golman", odgodjeno: "Pst.", otkazano: "Can.", ponisteno: "Void", dokumenti: "Printable documents", teamroster: "Team roster", sezona: "Season", domavani:["H", "A"], suci: "Referees", delegat: "Observator", sudac: "Referee", ekipe: "Teams", definitivnalista: "Definitive list", provlista: "Provisional list",
                    ime: "Name", prezime: "Surname", drzavljanstvo: "Nationality", datumrodjenja: "Date of birth", tezina: "Weight", kg: "kg", visina: "Height", cm: "cm", pozicija: "Position",
                    sut: "Shooting", sutK: "Sht" , asistencije: "Assists", najboljistrijelac: "Best scorer", obraneprosijek: "Saves Avg.", obranepostotak: "Saves %", rasporedpo: "League by:", datum: "Date", medjusobneranije: "Head to head", sluzbenicidvorana: "Officials &amp; Venue", tvprijenosi: "TV Stations", suci: "Referees", dvorana: "Venue", and: "and"},
                     {preuzmitePDF: "Preuzmite PDF", tablica: "Tabela", rezultati: "Rezultati", raspored: "Raspored", strijelci: "Strijelci", statistika: "Statistika", rezultatiraspored: "Rezultati i raspored", aktualno: "Aktuelno",
                     utakmica: "Utakmica", utakmicaK: "U", pobjeda: "Pobjeda", pobjedaK: "P", neodlucenih: "Neodlučenih", neodlucenihK: "N", izgubljenih: "Izgubljenih", izgubljenihK: "I", golrazlika: "Gol-razlika", golrazlikaK: "Gol-raz.",bodova: "Bodova", bodovaK: "B", medjusobne: "Međusobne utakmice (izjednačeni bodovi)", medjusobneK:"Međ.", forma: "Forma", formaK: "Forma", kolo: "kolo", igrac: "Igrač", golman: "Golman", golman: "Golman", odgodjeno: "Odg.", otkazano: "Otk.", ponisteno: "Pon.", dokumenti: "Dokumenti", teamroster: "Sastav ekipe", sezona: "Sezona", domavani:["D", "G"]},
                     {preuzmitePDF: "Preuzmite PDF", tablica: "Tabela", rezultati: "Rezultati", raspored: "Raspored", strijelci: "Strelci", statistika: "Statistika", rezultatiraspored: "Rezultati i raspored", aktualno: "Aktuelno",
                     utakmica: "Utakmica", utakmicaK: "U", pobjeda: "Pobeda", pobjedaK: "P", neodlucenih: "Nerešenih", neodlucenihK: "N", izgubljenih: "Izgubljenih", izgubljenihK: "I", golrazlika: "Gol-razlika", golrazlikaK: "Gol-raz.", bodova: "Bodova", bodovaK: "B", medjusobne: "Međusobne utakmice (izjednačeni bodovi)", medjusobneK:"Međ.", forma: "Forma", formaK: "Forma", kolo: "kolo", igrac: "Igrač", golman: "Golman", golman: "Golman", odgodjeno: "Odg.", otkazano: "Otk.", ponisteno: "Pon.", dokumenti: "Dokumenti", teamroster: "Sastav ekipe", sezona: "Sezona", domavani:["D", "G"]},
                     {preuzmitePDF: "Скачать PDF", tablica: "Таблица", rezultati: "Результаты", raspored: "Расписание", strijelci: "бомбардиры", statistika: "Статистика", rezultatiraspored: "Расписание и результаты", aktualno: "Актуальный",
                     utakmica: "игра", utakmicaK: "и", pobjeda: "Победы", pobjedaK: "В", neodlucenih: "Ничьи", neodlucenihK: "Н", izgubljenih: "Поражения", izgubljenihK: "П", golrazlika: "разница мячей", golrazlikaK: "раз",  bodova: "Очки", bodovaK: "О", medjusobne: "Вровень / Имеют одинаковое количество очков", medjusobneK:"Вровень", forma: "Форма", formaK: "Форма", kolo: "Тур", igrac: "Игрок", golman: "вратарь", golman: "вратарь", odgodjeno: "отл.", otkazano: "отм.", ponisteno: "анну", dokumenti: "Printable documents", teamroster: "Team roster", sezona: "Сезон", domavani:["д", "г"],
                     ime: "Имя", prezime: "Фамилия", drzavljanstvo: "Гражданство", datumrodjenja: "Дата рождения", tezina: "Вес", kg: "кг", visina: "Рост", cm: "см", pozicija: "Позиция",
                     sut: "бросок", sutK: "бро.", asistencije: "Передачи", najboljistrijelac: "Голы", obraneprosijek: "Сейвов в среднем", obranepostotak: "Процент сейвов", rasporedpo: "Расписание:", datum: "Дата", medjusobneranije: "личные встречи", sluzbenicidvorana: "Официальные лица и место проведения", tvprijenosi: "ТВ-каналы", dvorana: "место проведения", suci: "Арбитры", and: "и"},
                     {preuzmitePDF: "PDF’i indir", tablica: "Puan durumu", rezultati: "Sonuçlar", raspored: "Gelecek maçlar", strijelci: "Scorers", statistika: "İstati̇sti̇kler", rezultatiraspored: "Sonuçlar ve takvim", aktualno: "Geçerli",
                     utakmica: "Maçlar", utakmicaK: "M", pobjeda: "Galibiyet", pobjedaK: "G", neodlucenih: "Beraberlik", neodlucenihK: "B", izgubljenih: "Yenilgi", izgubljenihK: "Y", golrazlika: "Averaj", golrazlikaK: "A",  bodova: "Puan", bodovaK: "P", medjusobne: "Başa baş (eşit puan) (BB)", medjusobneK:"BB", forma: "Form", formaK: "Form", kolo: "hafta", igrac: "Oyuncu", golman: "Goalkeeper", golman: "Kaleci", odgodjeno: "Ert.", otkazano: "Ipt.", ponisteno: "Geç.", dokumenti: "Basılabilir dokümanlar", teamroster: "Takım kadrosu", sezona: "Sezon", domavani:["I", "D"],
                    ime: "Name", prezime: "Surname", drzavljanstvo: "Nationality", datumrodjenja: "Date of birth", tezina: "Weight", kg: "kg", visina: "Height", cm: "cm", pozicija: "Position",
                    sut: "Shooting", sutK: "Sht" , asistencije: "Assists", najboljistrijelac: "Best scorer", obraneprosijek: "Saves Avg.", obranepostotak: "Saves %", rasporedpo: "League by:", datum: "Date", medjusobneranije: "Head to head", sluzbenicidvorana: "Officials &amp; Venue", tvprijenosi: "TV Stations", suci: "Referees", dvorana: "Venue", and: "", ekipe: "Teams", definitivnalista: "Definitve list"}, 
                    {preuzmitePDF: "Prezemi PDF", tablica: "Tabela", rezultati: "Rezultati", raspored: "Raspored", strijelci: "Strelci", statistika: "Statistika", rezultatiraspored: "Rezultati i raspored", aktualno: "Aktuelno",
                    utakmica: "Utakmica", utakmicaK: "U", pobjeda: "Pobeda", pobjedaK: "P", neodlucenih: "Nerešeni", neodlucenihK: "N", izgubljenih: "Izgubeni", izgubljenihK: "I", golrazlika: "Gol-razlika", golrazlikaK: "Gol-raz.",
                    bodova: "Poeni", bodovaK: "P", medjusobne: "Međusobni natprevari (изjednačeni poeni)", medjusobneK: "Međ.", forma: "Forma", formaK: "Forma", kolo: "kolo", igrac: "Igrač", golman: "Golman",
                    odgodjeno: "Odg.", otkazano: "Otk.", ponisteno: "Pon.", dokumenti: "Dokumenti", teamroster: "Sostav na ekipa", sezona: "Sezona", domavani: ["D", "G"], suci: "Sudii", delegat: "Delegat", sudac: "Sudija", ekipe: "Ekipe",
                    ime: "Ime", prezime: "Prezime", drzavljanstvo: "Državjanstvo", datumrodjenja: "Datum na raǵanje", tezina: "Težina", kg: "kg", visina: "Visina", cm: "cm", pozicija: "Pozicija",
                    sut: "Šut", sutK: "Šut", asistencije: "Asistencii", najboljistrijelac: "Najdobar strelac", obraneprosijek: "Prosek na odbrani", obranepostotak: "% na odbrani", rasporedpo: "Liga po:", datum: "Datum",
                    medjusobneranije: "Međusobni", sluzbenicidvorana: "Službeni lica i sala", tvprijenosi: "TV prenosi", dvorana: "Sala", and: "i", ekipe: "Ekipe", provlista: "Provisional list"}
                    ];

var tipovidogadjaja = [["šut",
    "asistencija",
    "izgubljena lopta",
    "osvojena lopta",
    "isključenje",
    "zarađen sedmerac",
    "skrivljen sedmerac",
    "žuti karton",
    "crveni karton",
    "zarađeno isključenje",
    "timeout",
    "plavi karton",
    "blok",
    "asistencija cepelin",
    "na šutautu",
    "4m isključenje",
    "dodavanje za čistu priliku",
"odbijena lopta",
"prekršaj"],
["shot",
    "assist",
    "turnover",
    "steal",
    "suspension",
    "earned penalty",
    "commited foul penalty",
    "yellow card",
    "red card",
    "earned suspension",
    "timeout",
    "blue card",
    "block",
    "assist in-flight",
    "at shoot-out",
    "4m suspension",
    "pass for clear chance",
"rebound",
"foul"],
["šut",
    "asistencija",
    "izgubljena lopta",
    "osvojena lopta",
    "isključenje",
    "zarađen sedmerac",
    "skrivljen sedmerac",
    "žuti karton",
    "crveni karton",
    "zarađeno isključenje",
    "timeout",
    "plavi karton",
    "blok",
    "asistencija cepelin",
    "na šutautu",
    "4m isključenje",
    "dodavanje za čistu priliku",
"odbijena lopta",
"prekršaj"],
["šut",
    "asistencija",
    "izgubljena lopta",
    "osvojena lopta",
    "isključenje",
    "zarađen sedmerac",
    "skrivljen sedmerac",
    "žuti karton",
    "crveni karton",
    "zarađeno isključenje",
    "timeout",
    "plavi karton",
    "blok",
    "asistencija cepelin",
    "na šutautu",
    "4m isključenje",
    "dodavanje za čistu priliku",
"odbijena lopta",
"prekršaj"],
    ["Бросок",
    "Передача",
    "Потеря",
    "Перехват",
    "Удаление",
    "заработанный 7м бросок",
    "совершенный фол с последующим 7м броском",
    "Предупреждение",
    "Дисквалификация",
    "заработанное удаление",
    "Тайм аут",
    "Синяя карточка",
    "Блок",
    "голевая передача в прыжке",
    "at shoot-out",
    "4m suspension",
    "передача для явной голевой ситуации",
"odbijena lopta",
"prekršaj"],
    ["şut",
        "asist",
        "top kaybı",
        "top çalma",
        "ceza",
        "7 metre kazandırma",
        "7 metreye sebep olma",
        "sarı kart",
        "kırmızı kart",
        "2 dakika kazandırma",
        "mola",
        "mavi kart",
        "blok",
        "assist in-flight",
        "at shoot-out",
        "4m suspension",
        "gol olmayan pas",
"odbijena lopta",
"prekršaj"],
["šut",
    "asistencija",
    "izgubena topka",
    "osvoena topka",
    "isklučuvanje",
    "iznuđen sedmerec",
    "predizvikan sedmerec",
    "žolt karton",
    "crven karton",
    "dobieno isklučenje",
    "tajm-aut",
    "sin karton",
    "blok",
    "asistencija cepelin",
    "na šut-aut",
    "4m isklučenje",
    "dodavanje za čista šansa",
    "odbijena topka",
    "prekršok"
  ]
];
var pozicije = [["krilo",
    "izvana (9m)",
    "sa crte (6m)",
    "sedmerac",
    "kontra",
    "prodor",
    "pirueta",
    "cepelin",
    "marker 6m",
    "marker izvana",
    "marker s gola",
    "penal (6m)",
    "za jedan",
    "iz daljine"],
["wing",
    "back (9m)",
    "line (6m)",
    "penalty (7m)",
    "fast break",
    "breakthrough",
    "spinshot",
    "in-flight",
    "spec. 6m",
    "spec. back",
    "spec. from goal",
    "penalty (6m)",
    "one-pointer",
    "long distance"],
["krilo",
    "izvana (9m)",
    "sa crte (6m)",
    "sedmerac",
    "kontra",
    "prodor",
    "pirueta",
    "cepelin",
    "marker 6m",
    "marker izvana",
    "marker s gola",
    "penal (6m)",
    "za jedan",
    "iz daljine"],
    ["krilo",
    "spolja (9m)",
    "sa crte (6m)",
    "sedmerac",
    "kontra",
    "prodor",
    "pirueta",
    "cepelin",
    "marker 6m",
    "marker izvana",
    "marker s gola",
    "penal (6m)",
    "za jedan",
    "iz daljine"],
    ["крайний",
    "линия свободных бросков (9м)",
    "линия площади ворот (6м)",
    "7м штрафной бросок (7м)",
    "быстрая атака",
    "прорыв",
    "spinshot",
    "in-flight",
    "spec. 6m",
    "spec. back",
    "spec. from goal",
    "penalty (6m)",
    "one-pointer",
    "Длинная дистанция"],
    ["kanat",
        "oyun kurucu (9m)",
        "çizgiden (6m)",
        "7 metre",
        "hızlı hücum",
        "Araya girerek atış",
        "spinshot",
        "in-flight",
        "spec. 6m",
        "spec. back",
        "spec. from goal",
        "penalty (6m)",
        "one-pointer",
        "Uzun mesafe"],
    ["krilo",
    "odnadvor (9m)",
    "od linija (6m)",
    "sedmerec",
    "kontra napad",
    "proboj",
    "pirueta",
    "cepelin",
    "marker 6m",
    "marker odnadvor",
    "marker od gol",
    "penal (6m)",
    "za eden poen",
    "od dalecina"
  ]
];

var strane = [["lijevo",
    "sredina",
    "desno"],
["l.",
    "c.",
    "r."],
    ["lijevo",
    "sredina",
    "desno"],
    ["levo",
    "sredina",
    "desno"],
    ["л.",
    "ц.",
    "п."],["sol",
    "orta",
    "sağ"],
   ["levo", "sredina", "desno"]];

var ishodi = [["gol",
    "stativa",
    "pokraj gola",
    "blok",
    "obrana"],
["goal",
    "post",
    "missed",
    "blocked",
    "saved"],
    ["gol",
    "stativa",
    "pokraj gola",
    "blok",
    "obrana"],
    ["gol",
    "stativa",
    "pokraj gola",
    "blok",
    "odbrana"],
    ["гол",
    "стойки ворот (штанги)",
    "бросок мимо ворот",
    "блокирование броска",
    "ловля мяча (сейв вратаря)"],
    ["gol",
    "direk",
    "aut",
    "blok",
    "kurtarılan"],
    ["gol", "stativa", "promasaj", "blokiran", "odbraneto"]];
var pozicijeugolu = ["LG", "SG", "DG", "LP", "SP", "DP", "LD", "SD", "DD", "lob"];
var pozicijeugolunazivi = [["LG", "SG", "DG", "LP", "SP", "DP", "LD", "SD", "DD", "lob"], ["LU", "CU", "RU", "LH", "CH", "RH", "LD", "CD", "RD", "lob"], ["LG", "SG", "DG", "LP", "SP", "DP", "LD", "SD", "DD", "lob"], ["LG", "SG", "DG", "LP", "SP", "DP", "LD", "SD", "DD", "lob"], ["LG", "SG", "DG", "LP", "SP", "DP", "LD", "SD", "DD", "lob"], ["Sol üst", "Orta üst", "Sağ üst", "Sol orta", "Orta", "Sağ orta", "Sağ alt", "Orta alt", "Sol alt", "lob"], ["LG", "SG", "DG", "LP", "SP", "DP", "LD", "SD", "DD", "lob"]];
var koloneRole = [[{ n: ["Šut", "G/A", "Šut", "Šut", "Бросок", "G/G", "Šut"], o: 1, p: "sut" }, { n: ["7m", "7m", "7m", "7m", "7м", "7m", "7m"], o: 0, p: "sut7" }, { n: ["9m", "9m", "9m", "9m", "9м", "9m", "9m"], o: 0, p: "sut9" }, { n: ["6m", "6m", "6m", "6m", "6м", "6m", "6m"], o: 0, p: "sut6" }, { n: ["Krl.", "Wng.", "Krl.", "Krl.", "края", "Kan.", "Krl."], o: 0, p: "sutk" }, { n: ["Knt.", "FB", "Knt.", "Knt.", "отр", "HH", "Knt."], o: 0, p: "sutkn" }, { n: ["Ast.", "Ast.", "Ast.", "Ast.", "пер", "Ast.", "Ast."], o: 1, p: "asistencija" }, { n: ["I7", "E7", "I7", "I7", "з7", "7K", "I7"], o: 0, p: "izborenihsedmeraca" }, { n: ["Izg.", "Trn.", "Izg.", "Izg.", "Пт.", "TK", "Izg."], o: 0, p: "tehnickih" }, { n: ["Osv.", "Stl.", "Osv.", "Osv.", "отб", "TÇ", "Osv."], o: 0, p: "osvojenih" }, { n: ["2m", "2m", "2m", "2m", "2м", "2dk", "2m"], o: 1, p: "iskljucenja" }, { n: ["Fau", "Fou", "Fau", "Fau", "гря", "", "Fau"], o: 0, p: "faulova", u: "utakmica.faulovi" }, { n: ["Odb", "Reb", "Odb", "Odb", "под", "", "Odb"], o: 0, p: "odbijenih", u: "utakmica.rebounds" }, { n: ["Usp", "Val", "Usp", "Usp", "пол", "DP", "Val"], o: 0, p: "valgolman" }], [],
[{ n: ["Gol", "Gol", "Gol", "Gol", "гол", "Gol", "Gol"], o: 1, p: "sutd" }, { n: ["7m", "7m", "7m", "7m", "7м", "7m", "7m"], o: 1, p: "sut7" }, { n: ["2m", "2m", "2m","2m", "2м", "2m", "2m"], o: 1, p: "iskljucenja" }, { n: ["ŽK", "YC","ŽK", "ŽK", "Пр", "YC", "ŽK"], o: 0, p: "zutih" }, { n: ["CK", "RC","CK", "CK", "Диск", "RC", "CK"], o: 0, p: "crvenih" }, { n: ["PK", "BC","PK","PK", "Син", "BC", "SK"], o: 0, p: "plavih" }]
];
var koloneGolman = [{ n: ["Obr.", "Sav.","Obr.","Obr.", "Св.", "Sav.", "Obr."], o: 1, p: "obrane" }, { n: ["7m", "7m", "7m", "7m", "7м", "7m", "7m"], o: 1, p: "obrane7" }, { n: ["9m", "9m", "9m", "9m", "9м", "9m", "9m"], o: 0, p: "obrane9" }, { n: ["6m", "6m", "6m", "6m", "6м", "6m", "6m"], o: 0, p: "obrane6" }, { n: ["Krl.", "Wng.", "Krl.", "Krl.", "края", "Kan.", "Krl."], o: 0, p: "obranek" }, { n: ["Knt.", "FB","Knt.","Knt.", "ба", "HH", "Knt."], o: 0, p: "obranekn" }, { n: ["Usp", "Val","Usp","Usp", "пол", "DP",  "Val"], o: 1, p: "valgolman" }];

var sveut = [];
var utcis = [];

var dokumentiNazivi = [["", "", "Zapisnik", "Kratka statistika", "Opširna statistika", "Kronologija"], ["", "", "Match report", "Basic statistics", "Detailed statistics", "Play by play"], ["", "", "Zapisnik", "Kratka statistika", "Opširna statistika", "Hronologija"], ["", "", "Zapisnik", "Kratka statistika", "Opširna statistika", "Hronologija"], ["", "", "ОТЧЁТ О МАТЧЕ", "Базовая статистика", "Детальная статистика", "ХОД ИГРЫ"], ["", "", "Maç raporu", "Temel istatistikler", "Detaylı istatistikler", "Dakika dakika maç"], ["", "", "Zapisnik", "Kratka statistika", "Opširna statistika", "Nastani"]] ;
var dokumentiKratice = [["", "", "Z", "K", "O", "K"], ["", "", "R", "B", "D", "P"], ["", "", "Z", "K", "O", "H"], ["", "", "Z", "K", "O", "H"], ["", "", "R", "Б", "Д", "П"], ["", "", "M", "T", "D", "Da"], ["", "", "Z", "K", "O", "N"]] ;
var pozicijeDulje = [["Lijevo krilo", "Lijevi vanjski", "Srednji vanjski", "Desni vanjski", "Desno krilo", "Pivot", "Golman"], ["Left wing", "Left back", "Center back", "Right back", "Right wing", "Pivot", "Goalkeeper"], ["Lijevo krilo", "Lijevi vanjski", "Srednji vanjski", "Desni vanjski", "Desno krilo", "Pivot", "Golman"], ["Levo krilo", "Levi bek", "Srednji bek", "Desni bek", "Desno krilo", "Pivot", "Golman"], ["левый крайний", "левый полусредний", "центральный", "правый полусредний", "правый крайний", "линейный", "вратарь"], ["Sol kanat", "Sol oyun kurucu", "Orta oyun kurucu", "Sağ oyun kurucu", "Sağ kanat", "Pivot", "Kaleci"], ["Levo krilo", "Lev bek", "Sreden bek", "Desen bek", "Desno krilo", "Pivot", "Golman"]];
var pozicijeDuljeMnozina = [["Lijevo krilo", "Lijevi vanjski", "Srednji vanjski", "Desni vanjski", "Desno krilo", "Pivot", "Golman"], ["Left wing", "Left back", "Center back", "Right back", "Right wing", "Pivot", "Goalkeeper"], ["Lijevo krilo", "Lijevi vanjski", "Srednji vanjski", "Desni vanjski", "Desno krilo", "Pivot", "Golman"], ["Levo krilo", "Levi bek", "Srednji bek", "Desni bek", "Desno krilo", "Pivot", "Golman"], ["ЛЕВЫЕ КРАЙНИЕ", "ЛЕВЫЕ ПОЛУСРЕДНИЕ", "РАЗЫГРЫВАЮЩИЕ", "ПРАВЫЕ ПОЛУСРЕДНИЕ", "ПРАВЫЕ КРАЙНИЕ", "ЛИНЕЙНЫЕ", "ВРАТАРИ"], ["Sol kanat", "Sol oyun kurucu", "Orta oyun kurucu", "Sağ oyun kurucu", "Sağ kanat", "Pivot", "Kaleci"], ["Levi krila", "Levi bekovi", "Sredni bekovi", "Desni bekovi", "Desni krila", "Pivoti", "Golmani"]];
var pozicijeKrace = [["LK", "LV", "SV", "DV", "DK", "PV", "GL"], ["LK", "LV", "SV", "DV", "DK", "PV", "GL"], ["LK", "LV", "SV", "DV", "DK", "PV", "GL"], ["LK", "LB", "SB", "DB", "DK", "PV", "GL"], ["LK", "LV", "SV", "DV", "DK", "PV", "GL"], ["LK", "LV", "SV", "DV", "DK", "PV", "GL"], ["LK", "LB", "SB", "DB", "DK", "PV", "GL"]];
var rukapucanja = [["desna", "lijeva"], ["Right", "Left"], ["right", "left"], ["right", "left"], ["right", "left"], ["right", "left"], ["desna", "leva"]];
var livedata = "";
var lv = {};
var natjecanjaspremljeno = {};
var postavljenMenu = false;
var izborAktuelno = 0;
var klijent = {};
var Sezona = 0;
var svanatjecanja = [];
var trenutnonatjecanje = 0;
var nacinprikazarasporeda = 0;
var trenutninatjecanjeobjekt;
var aktivnaCIS = -1;
var tipDohvataCIS = -1;
var natjecanjeCIS = -1;
var pbpCIS = 0;
var desnoCIS = 3;
var desnoCIStabovi = ['dummyPlayerInfo', 'dummyGameInfo', 'dummyCompetitionInfo', 'dummyOverallStats'];
var igracCIS = -1;
var trligaCIS = -1;
var traktivnakatetorijaCIS = [];
var livedata = "";
var prvaKategorijaStatistika = -1;
var trtabEHF = -1;

var PSS = [

   {
  n: ["MVP Toma-soft", "MVP Toma-soft", "MVP Toma-soft", "MVP Toma-soft", "MVP Toma-soft", "MVP Toma-soft", "MVP Toma-soft"],
  mvp: 1,
  k: [
    {
      n: ["Najbolji igrač", "Best player", "Najbolji igrač", "Najbolji igrač", "Best player", "Best player", "Najdobar igrač"],
      tb: [{
        n: ["Najbolji prosijek", "Best average", "Najbolji prosijek", "Najbolji prosek", "Best average", "Best average", "Najdobar prosek"],
        s: "-val",
        max: 50,
        mn: "(x.utki>Math.round(u*0.5))&((x.obrp==null)|(x.obrp<10))",
        tp: 0,
        h: [
          ["Val", "Pro", "Gol", "Utk", "GPr", "Šut", "%", "7m", "Ast", "PŠ", "I7", "I2", "Osv", "2min", "S7", "Izg"],
          ["Val", "Avg", "Gls", "Gms", "GlA", "Sht", "%", "7m", "Ast", "PC", "E7", "E2", "Stl", "2min", "C7", "Trn"],
          ["Val", "Pro", "Gol", "Utk", "GPr", "Šut", "%", "7m", "Ast", "PŠ", "I7", "I2", "Osv", "2min", "S7", "Izg"],
          ["Val", "Pro", "Gol", "Utk", "GPr", "Šut", "%", "7m", "Ast", "PŠ", "I7", "I2", "Osv", "2min", "S7", "Izg"],
          ["Val", "Avg", "Gls", "Gms", "GlA", "Sht", "%", "7m", "Ast", "PC", "E7", "E2", "Stl", "2min", "C7", "Trn"],
          ["Val", "Avg", "Gls", "Gms", "GlA", "Sht", "%", "7m", "Ast", "PC", "E7", "E2", "Stl", "2min", "C7", "Trn"],
          ["Val", "Pro", "Gol", "Ntpv.", "Gl/NP", "Šut", "%", "7m", "Asist.", "DŠ", "I7", "I2", "Osv", "2min", "S7", "Izg"]
        ],
        tt: [
          ["Valorizacija ukupno", "Valorizacija prosijek", "Golovi", "Utakmice", "Prosijek golova", "Šut", "Postotak", "Golovi sedmerac", "Asistencije", "Pas šansa", "Izboreni 7m", "Izborene 2m", "Osvojene lopte", "Isključenja 2 min.", "Skrivljeni sedmerci", "Izgubljene lopte"],
          ["Valorization total", "Valorization per game", "Goals", "Games", "Goals average", "Shooting", "Percentage", "7m goals", "Assists", "Pass clear chance", "Earned 7m", "Earned 2m", "Steals", "2 minute suspensions", "Commited 7m", "Turnovers"],
          ["Valorizacija ukupno", "Valorizacija prosijek", "Golovi", "Utakmice", "Prosijek golova", "Šut", "Postotak", "Golovi sedmerac", "Asistencije", "Pas šansa", "Izboreni 7m", "Izborene 2m", "Osvojene lopte", "Isključenja 2 min.", "Skrivljeni sedmerci", "Izgubljene lopte"],
          ["Valorizacija ukupno", "Valorizacija prosek", "Golovi", "Utakmice", "Prosek golova", "Šut", "Procenat", "Golovi sedmerac", "Asistencije", "Pas šansa", "Izboreni 7m", "Izborene 2m", "Osvojene lopte", "Isključenja 2 min.", "Skrivljeni sedmerci", "Izgubljene lopte"],
          ["Valorization total", "Valorization per game", "Goals", "Games", "Goals average", "Shooting", "Percentage", "7m goals", "Assists", "Pass clear chance", "Earned 7m", "Earned 2m", "Steals", "2 minute suspensions", "Commited 7m", "Turnovers"],
          ["Valorization total", "Valorization per game", "Goals", "Games", "Goals average", "Shooting", "Percentage", "7m goals", "Assists", "Pass clear chance", "Earned 7m", "Earned 2m", "Steals", "2 minute suspensions", "Commited 7m", "Turnovers"],
          ["Vrednuvanje vkupno", "Vrednuvanje po natprevar", "Golovi", "Natprevari", "Prosek golovi", "Šut", "Procent", "Golovi od 7m", "Asistencii", "Dodavanje za čista šansa", "Izboreni 7m", "Izboreni 2m", "Osvoeni topki", "Isklučenja 2 min.", "Napraveni 7m", "Izgubeni topki"]
        ],
        p: ["x.val.toFixed(2)", "x.valp.toFixed(2)", "x.sutd", "x.utk+\" (\"+x.utki+\")\"", "x.prg.toFixed(2)", "x.sutd+\"/\"+x.sutp", "Math.round(x.pt)", "x.s7d+\"/\"+x.s7p", "x.astp", "x.pasp", "x.iz7p", "x.iz2p", "x.osvp", "x.iskp", "x.s7p", "x.tehp"],
        bd: [1,0,0,0,0,0,0,0,0,0]
      }]
    },
    {
      n: ["Najbolji golman", "Best goalkeeper", "Najbolji golman", "Najbolji golman", "Best goalkeeper", "Best goalkeeper", "Najdobar golman"],
      tb: [{
        n: ["Najbolji prosijek", "Best average", "Najbolji prosijek", "Najbolji prosek", "Best average", "Best average", "Najdobar prosek"],
        s: "-val",
        max: 50,
        mn: "(x.utki>Math.round(u*0.1))&((x.obrp>10))",
        tp: 0,
        h: [
          ["Val", "Pro", "Utk", "O/Š", "%", "Krl", "%", "7m", "%", "9m", "%", "6m", "%", "Prd", "%", "Knt", "%"],
          ["Val", "Avg", "Gms", "S/A", "%", "Wng", "%", "7m", "%", "9m", "%", "6m", "%", "Brk", "%", "FB", "%"],
          ["Val", "Pro", "Utk", "O/Š", "%", "Krl", "%", "7m", "%", "9m", "%", "6m", "%", "Prd", "%", "Knt", "%"],
          ["Val", "Pro", "Utk", "O/Š", "%", "Krl", "%", "7m", "%", "9m", "%", "6m", "%", "Prd", "%", "Knt", "%"],
          ["Val", "Avg", "Gms", "S/A", "%", "Wng", "%", "7m", "%", "9m", "%", "6m", "%", "Brk", "%", "FB", "%"],
          ["Val", "Avg", "Gms", "S/A", "%", "Wng", "%", "7m", "%", "9m", "%", "6m", "%", "Brk", "%", "FB", "%"],
          ["Val", "Pro", "Ntpv.", "O/Š", "%", "Krl", "%", "7m", "%", "9m", "%", "6m", "%", "Prd", "%", "Knt", "%"]
        ],
        tt: [
          ["Valorizacija ukupno", "Valorizacija prosijek", "Utakmice", "Obrane/Šutevi", "Obrane krilo", "Postotak", "Obrane 7m", "Postotak", "Obrane 9m", "Postotak", "Obrane 6m", "Postotak", "Prodor", "Postotak", "Kontra", "Postotak"],
          ["Valorization total", "Valorization per game", "Games", "Saves/Shots", "Saves wing", "Percentage", "Saves 7m", "Percentage", "Saves 9m", "Percentage", "Saves 6m", "Percentage", "Breakthrough", "Percentage", "Fastbreak", "Percentage"],
          ["Valorizacija ukupno", "Valorizacija prosijek", "Utakmice", "Obrane/Šutevi", "Obrane krilo", "Postotak", "Obrane 7m", "Postotak", "Obrane 9m", "Postotak", "Obrane 6m", "Postotak", "Prodor", "Postotak", "Kontra", "Postotak"],
          ["Valorizacija ukupno", "Valorizacija prosek", "Utakmice", "Odbrane/Šutevi", "Odbrane krilo", "Procenat", "Odbrane 7m", "Procenat", "Odbrane 9m", "Postotak", "Odbrane 6m", "Procenat", "Prodor", "Procenat", "Kontra", "Procenat"],
          ["Valorization total", "Valorization per game", "Games", "Saves/Shots", "Saves wing", "Percentage", "Saves 7m", "Percentage", "Saves 9m", "Percentage", "Saves 6m", "Percentage", "Breakthrough", "Percentage", "Fastbreak", "Percentage"],
          ["Valorization total", "Valorization per game", "Games", "Saves/Shots", "Saves wing", "Percentage", "Saves 7m", "Percentage", "Saves 9m", "Percentage", "Saves 6m", "Percentage", "Breakthrough", "Percentage", "Fastbreak", "Percentage"],
          ["Vrednuvanje vkupno", "Vrednuvanje po natprevar", "Natprevari", "Odbrani/Šutevi", "Odbrani krilo", "Procent", "Odbrani 7m", "Procent", "Odbrani 9m", "Procent", "Odbrani 6m", "Procent", "Prodor", "Procent", "Kontra", "Procent"]
        ],
        p: ["x.val.toFixed(2)", "x.valp.toFixed(2)", "x.utk+\" (\"+x.utki+\")\"", "x.obrd+\"/\"+x.obrp", "x.opt.toFixed(1)", "x.okd+\"/\"+x.okp", "x.optk.toFixed(1)", "x.o7d+\"/\"+x.o7p", "x.opt7.toFixed(1)", "x.o9d+\"/\"+x.o9p", "x.opt9.toFixed(1)", "x.o6d+\"/\"+x.o6p", "x.opt6.toFixed(1)", "x.opd+\"/\"+x.opp", "x.optp.toFixed(1)", "x.oknd+\"/\"+x.oknp", "x.optkn.toFixed(1)"],
        bd: [1,0,0,0,0,0,0,0,0,0]
      }]
    }
  ]
}
,
   {
  n: ["Igrači šutevi", "Player Shooting", "Igrači šutevi", "Igrači šutevi", "Player Shooting", "Oyuncu atışlar", "Igrači šutevi"],
  k: [
    {
      n: ["Najbolji strijelac", "Best scorer", "Najbolji strijelac", "Najbolji strelac", "Best scorer", "En golcü oyuncular", "Najdobar strelac"],
      tb: [{
        n: ["Najviše golova", "Most goals", "Najviše golova", "Najviše golova", "Most goals", "En golcüler", "Najmnogu golovi"],
        s: "-sutd",
        max: 50,
        mn: "x.sutd>0",
        tp: 0,
        h: [
          ["Gol", "Utk", "Pro", "Šut", "%", "Krl", "7m", "9m", "6m", "Prd", "Knt"],
          ["Gls", "Gms", "Avg", "Sht", "%", "Wng", "7m", "9m", "6m", "Brk", "FB"],
          ["Gol", "Utk", "Pro", "Šut", "%", "Krl", "7m", "9m", "6m", "Prd", "Knt"],
          ["Gol", "Utk", "Pro", "Šut", "%", "Krl", "7m", "9m", "6m", "Prd", "Knt"],
          ["Gls", "Gms", "Avg", "Sht", "%", "Wng", "7m", "9m", "6m", "Brk", "FB"],
          ["Gol", "Maç", "Avg", "Sht", "%", "Kan.", "7m", "9m", "6m", "AG", "HH"],
          ["Gol", "Ntpv.", "Pro", "Šut", "%", "Kr.", "7m", "9m", "6m", "Prod", "Kontr"]
        ],
        tt: [
          ["Golovi", "Utakmice", "Prosijek", "Šut", "Postotak", "Golovi sa krila", "Golovi sedmerac", "Golovi izvana (9m)", "Golovi crta (6m)", "Golovi prodor", "Golovi kontre"],
          ["Goals", "Games", "Average", "Shooting", "Percentage", "Wing goals", "7m goals", "9m goals", "6m goals", "Breakthrough goals", "Fastbreak goals"],
          ["Golovi", "Utakmice", "Prosijek", "Šut", "Postotak", "Golovi sa krila", "Golovi sedmerac", "Golovi izvana (9m)", "Golovi crta (6m)", "Golovi prodor", "Golovi kontre"],
          ["Golovi", "Utakmice", "Prosek", "Šut", "Procenat", "Golovi sa krila", "Golovi sedmerac", "Golovi spolja (9m)", "Golovi crta (6m)", "Golovi prodor", "Golovi kontre"],
          ["Goals", "Games", "Average", "Shooting", "Percentage", "Wing goals", "7m goals", "9m goals", "6m goals", "Breakthrough goals", "Fastbreak goals"],
          ["Goller", "Maç", "Average", "Şut", "Yüzde", "Kanat golleri", "7m golleri", "9m golleri", "6m golleri", "Araya girerek goller", "Hızlı hucüm golleri"],
          ["Golovi", "Natprevari", "Prosek", "Šut", "Procent", "Golovi od krilo", "Golovi od 7m", "Golovi od 9m", "Golovi od 6m", "Golovi prodor", "Golovi kontra"]
        ],
        p: ["x.sutd", "x.utk+\" (\"+x.utki+\")\"", "x.prg.toFixed(2)", "x.sutd+\"/\"+x.sutp", "Math.round(x.pt)", "x.skd", "x.s7d", "x.s9d", "x.s6d", "x.spd", "x.sknd"],
        bd: [1,0,0,0,0,0,0,0,0,0]
      }]
    },

    {
      n: ["Najbolji prosijek", "Best Average", "Najbolji prosijek", "Najbolji prosek", "Best Average", "En iyi ortalamalar", "Najdobar prosek"],
      s: "-prg",
      max: 50,
      mn: "x.utk>=Math.round(u/2)",
      mnz: [
        "\"Min. utk.: \"+Math.round(u/2)",
        "\"Min games: \"+Math.round(u/2)",
        "\"Min. utk.: \"+Math.round(u/2)",
        "\"Min. utk.: \"+Math.round(u/2)",
        "\"Min games: \"+Math.round(u/2)",
        "\"Min. maç: \"+Math.round(u/2)",
        "\"Min. natprevari: \"+Math.round(u/2)"
      ],
      tp: 0,
      h: [
        ["Gol", "Utk", "Pro", "Šut", "%", "Krl", "7m", "9m", "6m", "Pro", "Knt"],
        ["Gls", "Gms", "Avg", "Sht", "%", "Wng", "7m", "9m", "6m", "Brk", "FB"],
        ["Gol", "Utk", "Pro", "Šut", "%", "Krl", "7m", "9m", "6m", "Pro", "Knt"],
        ["Gol", "Utk", "Pro", "Šut", "%", "Krl", "7m", "9m", "6m", "Pro", "Knt"],
        ["Gls", "Gms", "Avg", "Sht", "%", "Wng", "7m", "9m", "6m", "Brk", "FB"],
        ["Gol", "Gms", "Avg", "Sht", "%", "Kan", "7m", "9m", "6m", "AG", "HH"],
        ["Gol", "Ntpv.", "Pro", "Šut", "%", "Kr.", "7m", "9m", "6m", "Prod", "Kontr"]
      ],
      tt: [
        ["Golovi", "Utakmice", "Prosijek", "Šut", "Postotak", "Golovi sa krila", "Golovi sedmerac", "Golovi izvana (9m)", "Golovi crta (6m)", "Golovi prodor", "Golovi kontra"],
        ["Goals", "Games", "Average", "Shooting", "Percentage", "Wing goals", "7m goals", "9m goals", "6m goals", "Breakthrough goals", "Fastbreak goals"],
        ["Golovi", "Utakmice", "Prosijek", "Šut", "Postotak", "Golovi sa krila", "Golovi sedmerac", "Golovi izvana (9m)", "Golovi crta (6m)", "Golovi prodor", "Golovi kontra"],
        ["Golovi", "Utakmice", "Prosek", "Šut", "Procenat", "Golovi sa krila", "Golovi sedmerac", "Golovi spolja (9m)", "Golovi crta (6m)", "Golovi prodor", "Golovi kontra"],
        ["Goals", "Games", "Average", "Shooting", "Percentage", "Wing goals", "7m goals", "9m goals", "6m goals", "Breakthrough goals", "Fastbreak goals"],
        ["Goller", "Maç", "Average", "Şut", "Yüzde", "Kanat golleri", "7m golleri", "9m golleri", "6m golleri", "Araya girerek goller", "Hızlı hucüm golleri"],
        ["Golovi", "Natprevari", "Prosek", "Šut", "Procent", "Golovi od krilo", "Golovi od 7m", "Golovi od 9m", "Golovi od 6m", "Golovi prodor", "Golovi kontra"]
      ],
      p: ["x.sutd", "x.utk+\" (\"+x.utki+\")\"", "x.prg.toFixed(2)", "x.sutd+\"/\"+x.sutp", "Math.round(x.pt)", "(x.skd/x.utk).toFixed(2)", "(x.s7d/x.utk).toFixed(2)", "(x.s9d/x.utk).toFixed(2)", "(x.s6d/x.utk).toFixed(2)", "(x.spd/x.utk).toFixed(2)", "(x.sknd/x.utk).toFixed(2)"],
      bd: [0,0,1,0,0,0,0,0,0,0]
    },

    {
      n: ["Postotak šuta", "Shooting percentage", "Postotak šuta", "Procenat šuta", "Shooting percentage", "Atış yüzdeleri", "Procent na šut"],
      tb: [{
        n: ["Najbolji postotak šuta", "Best shooting percentage", "Najbolji postotak šuta", "Najbolji procenat šuta", "Best shooting percentage", "En iyi atış ortalaması", "Najdobar procent šut"],
        s: "-pt",
        max: 50,
        mn: "x.sutp>=Math.round(u*1.5)",
        mnz: [
          "\"Min. šuteva: \"+Math.round(u*1.5)",
          "\"Min attempts: \"+Math.round(u*1.5)",
          "\"Min. šuteva: \"+Math.round(u*1.5)",
          "\"Min. šuteva: \"+Math.round(u*1.5)",
          "\"Min. attempts: \"+Math.round(u*1.5)",
          "\"Min atış denemesi: \"+Math.round(u*1.5)",
          "\"Min. obidi: \"+Math.round(u*1.5)"
        ],
        tp: 0,
        h: [
          ["Utk", "Šut", "%", "Pro"],
          ["Gms", "Sht", "%", "Avg"],
          ["Utk", "Šut", "%", "Pro"],
          ["Utk", "Šut", "%", "Pro"],
          ["Gms", "Sht", "%", "Avg"],
          ["Maç", "Şut", "%", "Ort"],
          ["Ntpv.", "Šut", "%", "Pro"]
        ],
        tt: [
          ["Utakmica", "Šut", "Postotak", "Prosijek"],
          ["Games", "Shooting", "Percentage", "Average"],
          ["Utakmica", "Šut", "Postotak", "Prosijek"],
          ["Utakmica", "Šut", "Procenat", "Prosek"],
          ["Games", "Shooting", "Percentage", "Average"],
          ["Games", "Şut", "Percentage", "Average"],
          ["Natprevar", "Šut", "Procent", "Prosek"]
        ],
        p: ["x.utk+\" (\"+x.utki+\")\"", "x.sutd+\"/\"+x.sutp", "Math.round(x.pt)", "x.prg.toFixed(2)"],
        bd: [0,0,1,0]
      }]
    },

    {
      n: ["Šut sa krila", "Shooting Wing", "Šut sa krila", "Šut sa krila", "Shooting Wing", "Kanattan atışlar", "Šut krilo"],
      tb: [
        {
          n: ["Najbolji postotak šuta", "Best shooting percentage", "Najbolji postotak šuta", "Najbolji procenat šuta", "Best shooting percentage", "En iyi atış ortalaması", "Najdobar procent šut"],
          s: "-pk",
          max: 50,
          mn: "x.skp>=Math.round(u)",
          mnz: [
            "\"Min. šuteva: \"+Math.round(u)",
            "\"Min attempts: \"+Math.round(u)",
            "\"Min. šuteva: \"+Math.round(u)",
            "\"Min. šuteva: \"+Math.round(u)",
            "\"Min. attempts: \"+Math.round(u*1.5)",
            "\"Min atış denemesi: \"+Math.round(u*1.5)",
            "\"Min. obidi: \"+Math.round(u)"
          ],
          tp: 0,
          h: [
            ["Utk", "Šut", "%", "Pro"],
            ["Gms", "Sht", "%", "Avg"],
            ["Utk", "Šut", "%", "Pro"],
            ["Utk", "Šut", "%", "Pro"],
            ["Gms", "Sht", "%", "Avg"],
            ["Maç", "Şut", "%", "Ort"],
            ["Ntpv.", "Šut", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Šut", "Postotak", "Prosijek"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Utakmica", "Šut", "Postotak", "Prosijek"],
            ["Utakmica", "Šut", "Procenat", "Prosek"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Natprevar", "Šut", "Procent", "Prosek"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.skd+\"/\"+x.skp", "Math.round(x.pk)", "(x.skd/x.utk).toFixed(2)"],
          bd: [0,0,1,0]
        },
        {
          n: ["Najveći prosijek golova", "Most goals average", "Najveći prosijek golova", "Najveći prosek golova", "Most goals average", "En iyi gol ortalaması", "Najgolem prosek golovi"],
          s: "-prk",
          max: 50,
          mn: "x.skp>=Math.round(u)",
          mnz: [
            "\"Min. šuteva: \"+Math.round(u)",
            "\"Min attempts: \"+Math.round(u)",
            "\"Min. šuteva: \"+Math.round(u)",
            "\"Min. šuteva: \"+Math.round(u)",
            "\"Min attempts: \"+Math.round(u)",
            "\"Min. atış denemesi: \"+Math.round(u)",
            "\"Min. obidi: \"+Math.round(u)"
          ],
          tp: 0,
          h: [
            ["Utk", "Šut", "%", "Pro"],
            ["Gms", "Sht", "%", "Avg"],
            ["Utk", "Šut", "%", "Pro"],
            ["Utk", "Šut", "%", "Pro"],
            ["Gms", "Sht", "%", "Avg"],
            ["Maç", "Şut", "%", "Ort"],
            ["Ntpv.", "Šut", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Šut", "Postotak", "Prosijek"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Utakmica", "Šut", "Postotak", "Prosijek"],
            ["Utakmica", "Šut", "Procenat", "Prosek"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Natprevar", "Šut", "Procent", "Prosek"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.skd+\"/\"+x.skp", "Math.round(x.pk)", "(x.skd/x.utk).toFixed(2)"],
          bd: [0,0,0,1]
        },
        {
          n: ["Najviše golova", "Most goals", "Najviše golova", "Najviše golova", "Most goals", "En fazla gol", "Najmnogu golovi"],
          s: "-skd",
          max: 50,
          mn: "x.skp>0",
          tp: 0,
          h: [
            ["Utk", "Gol", "Šut", "%", "Pro"],
            ["Gms", "Gls", "Sht", "%", "Avg"],
            ["Utk", "Gol", "Šut", "%", "Pro"],
            ["Utk", "Gol", "Šut", "%", "Pro"],
            ["Gms", "Gls", "Sht", "%", "Avg"],
            ["Maç", "Gls", "Şut", "%", "Ort"],
            ["Ntpv.", "Gol", "Šut", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Golova", "Šut", "Postotak", "Prosijek"],
            ["Games", "Goals", "Shooting", "Percentage", "Average"],
            ["Utakmica", "Golova", "Šut", "Postotak", "Prosijek"],
            ["Utakmica", "Golova", "Šut", "Procenat", "Prosek"],
            ["Games", "Goals", "Shooting", "Percentage", "Average"],
            ["Games", "Goals", "Shooting", "Percentage", "Average"],
            ["Natprevar", "Golovi", "Šut", "Procent", "Prosek"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.skd", "x.skd+\"/\"+x.skp", "Math.round(x.pk)", "(x.skd/x.utk).toFixed(2)"],
          bd: [0,1,0,0,0]
        },
        {
          n: ["Najviše šuteva", "Most attempts", "Najviše šuteva", "Najviše šuteva", "Most attempts", "En fazla atış denemesi", "Najmnogu obidi"],
          s: "-skp",
          max: 50,
          mn: "x.skp>0",
          mnz: "",
          tp: 0,
          h: [
            ["Utk", "Pok", "Šut", "%", "Pro"],
            ["Gms", "Att", "Sht", "%", "Avg"],
            ["Utk", "Pok", "Šut", "%", "Pro"],
            ["Utk", "Pok", "Šut", "%", "Pro"],
            ["Gms", "Att", "Sht", "%", "Avg"],
            ["Gms", "Att", "Sht", "%", "Avg"],
            ["Ntpv.", "Ob.", "Šut", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Pokušaja", "Šut", "Postotak", "Prosijek"],
            ["Games", "Attempts", "Shooting", "Percentage", "Average"],
            ["Utakmica", "Pokušaja", "Šut", "Postotak", "Prosijek"],
            ["Utakmica", "Pokušaja", "Šut", "Procenat", "Prosek"],
            ["Games", "Attempts", "Shooting", "Percentage", "Average"],
            ["Games", "Attempts", "Shooting", "Percentage", "Average"],
            ["Natprevar", "Obidi", "Šut", "Procent", "Prosek"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.skp", "x.skd+\"/\"+x.skp", "Math.round(x.pk)", "(x.skd/x.utk).toFixed(2)"],
          bd: [0,1,0,0,0]
        }
      ]
    },

    {
      n: ["Šut sedmerac", "Shooting 7m", "Šut sedmerac", "Šut sedmerac", "Shooting 7m", "7m’den atışlar", "Šut 7m"],
      tb: [
        {
          n: ["Najbolji postotak šuta", "Best shooting percentage", "Najbolji postotak šuta", "Najbolji procenat šuta", "Best shooting percentage", "En iyi atış ortalaması", "Najdobar procent šut"],
          s: "-ps",
          max: 50,
          mn: "x.s7p>=Math.round(u)",
          mnz: [
            "\"Min. šuteva: \"+Math.round(u)",
            "\"Min attempts: \"+Math.round(u)",
            "\"Min. šuteva: \"+Math.round(u)",
            "\"Min. šuteva: \"+Math.round(u)",
            "\"Min attempts: \"+Math.round(u)",
            "\"Min. atış denemesi: \"+Math.round(u)",
            "\"Min. obidi: \"+Math.round(u)"
          ],
          tp: 0,
          h: [
            ["Utk", "Šut", "%", "Pro"],
            ["Gms", "Sht", "%", "Avg"],
            ["Utk", "Šut", "%", "Pro"],
            ["Utk", "Šut", "%", "Pro"],
            ["Gms", "Sht", "%", "Avg"],
            ["Maç", "Şut", "%", "Ort"],
            ["Ntpv.", "Šut", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Šut", "Postotak", "Prosijek"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Utakmica", "Šut", "Postotak", "Prosijek"],
            ["Utakmica", "Šut", "Procenat", "Prosek"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Natprevar", "Šut", "Procent", "Prosek"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.s7d+\"/\"+x.s7p", "Math.round(x.ps)", "(x.s7d/x.utk).toFixed(2)"],
          bd: [0,0,1,0]
        },
        {
          n: ["Najveći prosijek golova", "Most goals average", "Najveći prosijek golova", "Najveći prosek golova", "Most goals average", "En iyi gol ortalaması", "Najgolem prosek golovi"],
          s: "-pr7",
          max: 50,
          mn: "x.s7p>=Math.round(u)",
          mnz: [
            "\"Min. šuteva: \"+Math.round(u)",
            "\"Min attempts: \"+Math.round(u)",
            "\"Min. šuteva: \"+Math.round(u)",
            "\"Min. šuteva: \"+Math.round(u)",
            "\"Min attempts: \"+Math.round(u)",
            "\"Min. atış denemesi: \"+Math.round(u)",
            "\"Min. obidi: \"+Math.round(u)"
          ],
          tp: 0,
          h: [
            ["Utk", "Šut", "%", "Pro"],
            ["Gms", "Sht", "%", "Avg"],
            ["Utk", "Šut", "%", "Pro"],
            ["Utk", "Šut", "%", "Pro"],
            ["Gms", "Sht", "%", "Avg"],
            ["Maç", "Şut", "%", "Ort"],
            ["Ntpv.", "Šut", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Šut", "Postotak", "Prosijek"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Utakmica", "Šut", "Postotak", "Prosijek"],
            ["Utakmica", "Šut", "Procenat", "Prosek"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Natprevar", "Šut", "Procent", "Prosek"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.s7d+\"/\"+x.s7p", "Math.round(x.ps)", "(x.s7d/x.utk).toFixed(2)"],
          bd: [0,0,0,1]
        },
        {
          n: ["Najviše golova", "Most goals", "Najviše golova", "Najviše golova", "Most goals", "En fazla gol", "Najmnogu golovi"],
          s: "-s7d",
          max: 50,
          mn: "x.s7p>0",
          tp: 0,
          h: [
            ["Utk", "Gol", "Šut", "%", "Pro"],
            ["Gms", "Gls", "Sht", "%", "Avg"],
            ["Utk", "Gol", "Šut", "%", "Pro"],
            ["Utk", "Gol", "Šut", "%", "Pro"],
            ["Gms", "Gls", "Sht", "%", "Avg"],
            ["Maç", "Gls", "Şut", "%", "Ort"],
            ["Ntpv.", "Gol", "Šut", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Golova", "Šut", "Postotak", "Prosijek"],
            ["Games", "Goals", "Shooting", "Percentage", "Average"],
            ["Utakmica", "Golova", "Šut", "Postotak", "Prosijek"],
            ["Utakmica", "Golova", "Šut", "Procenat", "Prosek"],
            ["Games", "Goals", "Shooting", "Percentage", "Average"],
            ["Games", "Goals", "Shooting", "Percentage", "Average"],
            ["Natprevar", "Golovi", "Šut", "Procent", "Prosek"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.s7d", "x.s7d+\"/\"+x.s7p", "Math.round(x.ps)", "(x.s7d/x.utk).toFixed(2)"],
          bd: [0,1,0,0,0]
        },
        {
          n: ["Najviše šuteva", "Most attempts", "Najviše šuteva", "Najviše šuteva", "Most attempts", "En fazla atış denemesi", "Najmnogu obidi"],
          s: "-s7p",
          max: 50,
          mn: "x.s7p>0",
          mnz: "",
          tp: 0,
          h: [
            ["Utk", "Pok", "Šut", "%", "Pro"],
            ["Gms", "Att", "Sht", "%", "Avg"],
            ["Utk", "Pok", "Šut", "%", "Pro"],
            ["Utk", "Pok", "Šut", "%", "Pro"],
            ["Gms", "Att", "Sht", "%", "Avg"],
            ["Gms", "Att", "Sht", "%", "Avg"],
            ["Ntpv.", "Ob.", "Šut", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Pokušaja", "Šut", "Postotak", "Prosijek"],
            ["Games", "Attempts", "Shooting", "Percentage", "Average"],
            ["Utakmica", "Pokušaja", "Šut", "Postotak", "Prosijek"],
            ["Utakmica", "Pokušaja", "Šut", "Procenat", "Prosek"],
            ["Games", "Attempts", "Shooting", "Percentage", "Average"],
            ["Games", "Attempts", "Shooting", "Percentage", "Average"],
            ["Natprevar", "Obidi", "Šut", "Procent", "Prosek"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.s7p", "x.s7d+\"/\"+x.s7p", "Math.round(x.ps)", "(x.s7d/x.utk).toFixed(2)"],
          bd: [0,1,0,0,0]
        }
      ]
    },

    {
      n: ["Šut izvana (9m)", "Shooting 9m", "Šut izvana (9m)", "Šut spolja (9m)", "Shooting 9m", "9m’den atışlar", "Šut 9m"],
      tb: [
        {
          n: ["Najbolji postotak šuta", "Best shooting percentage", "Najbolji postotak šuta", "Najbolji procenat šuta", "Best shooting percentage", "En iyi atış ortalaması", "Najdobar procent šut"],
          s: "-p9",
          max: 50,
          mn: "x.s9p>=Math.round(u)",
          mnz: [
            "\"Min. šuteva: \"+Math.round(u)",
            "\"Min attempts: \"+Math.round(u)",
            "\"Min. šuteva: \"+Math.round(u)",
            "\"Min. šuteva: \"+Math.round(u)",
            "\"Min attempts: \"+Math.round(u)",
            "\"Min. atış denemesi: \"+Math.round(u)",
            "\"Min. obidi: \"+Math.round(u)"
          ],
          tp: 0,
          h: [
            ["Utk", "Šut", "%", "Pro"],
            ["Gms", "Sht", "%", "Avg"],
            ["Utk", "Šut", "%", "Pro"],
            ["Utk", "Šut", "%", "Pro"],
            ["Gms", "Sht", "%", "Avg"],
            ["Maç", "Şut", "%", "Ort"],
            ["Ntpv.", "Šut", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Šut", "Postotak", "Prosijek"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Utakmica", "Šut", "Postotak", "Prosijek"],
            ["Utakmica", "Šut", "Procenat", "Prosek"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Natprevar", "Šut", "Procent", "Prosek"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.s9d+\"/\"+x.s9p", "Math.round(x.p9)", "(x.s9d/x.utk).toFixed(2)"],
          bd: [0,0,1,0]
        },
        {
          n: ["Najveći prosijek golova", "Most goals average", "Najveći prosijek golova", "Najveći prosek golova", "Most goals average", "En iyi gol ortalaması", "Najgolem prosek golovi"],
          s: "-pr9",
          max: 50,
          mn: "x.s9p>=Math.round(u)",
          mnz: [
            "\"Min. šuteva: \"+Math.round(u)",
            "\"Min attempts: \"+Math.round(u)",
            "\"Min. šuteva: \"+Math.round(u)",
            "\"Min. šuteva: \"+Math.round(u)",
            "\"Min attempts: \"+Math.round(u)",
            "\"Min. atış denemesi: \"+Math.round(u)",
            "\"Min. obidi: \"+Math.round(u)"
          ],
          tp: 0,
          h: [
            ["Utk", "Šut", "%", "Pro"],
            ["Gms", "Sht", "%", "Avg"],
            ["Utk", "Šut", "%", "Pro"],
            ["Utk", "Šut", "%", "Pro"],
            ["Gms", "Sht", "%", "Avg"],
            ["Maç", "Şut", "%", "Ort"],
            ["Ntpv.", "Šut", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Šut", "Postotak", "Prosijek"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Utakmica", "Šut", "Postotak", "Prosijek"],
            ["Utakmica", "Šut", "Procenat", "Prosek"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Natprevar", "Šut", "Procent", "Prosek"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.s9d+\"/\"+x.s9p", "Math.round(x.p9)", "(x.s9d/x.utk).toFixed(2)"],
          bd: [0,0,0,1]
        },
        {
          n: ["Najviše golova", "Most goals", "Najviše golova", "Najviše golova", "Most goals", "En fazla gol", "Najmnogu golovi"],
          s: "-s9d",
          max: 50,
          mn: "x.s9p>0",
          tp: 0,
          h: [
            ["Utk", "Gol", "Šut", "%", "Pro"],
            ["Gms", "Gls", "Sht", "%", "Avg"],
            ["Utk", "Gol", "Šut", "%", "Pro"],
            ["Utk", "Gol", "Šut", "%", "Pro"],
            ["Gms", "Gls", "Sht", "%", "Avg"],
            ["Maç", "Gls", "Şut", "%", "Ort"],
            ["Ntpv.", "Gol", "Šut", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Golova", "Šut", "Postotak", "Prosijek"],
            ["Games", "Goals", "Shooting", "Percentage", "Average"],
            ["Utakmica", "Golova", "Šut", "Postotak", "Prosijek"],
            ["Utakmica", "Golova", "Šut", "Procenat", "Prosek"],
            ["Games", "Goals", "Shooting", "Percentage", "Average"],
            ["Games", "Goals", "Shooting", "Percentage", "Average"],
            ["Natprevar", "Golovi", "Šut", "Procent", "Prosek"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.s9d", "x.s9d+\"/\"+x.s9p", "Math.round(x.p9)", "(x.s9d/x.utk).toFixed(2)"],
          bd: [0,1,0,0,0]
        },
        {
          n: ["Najviše šuteva", "Most attempts", "Najviše šuteva", "Najviše šuteva", "Most attempts", "En fazla atış denemesi", "Najmnogu obidi"],
          s: "-s9p",
          max: 50,
          mn: "x.s9p>0",
          mnz: "",
          tp: 0,
          h: [
            ["Utk", "Pok", "Šut", "%", "Pro"],
            ["Gms", "Att", "Sht", "%", "Avg"],
            ["Utk", "Pok", "Šut", "%", "Pro"],
            ["Utk", "Pok", "Šut", "%", "Pro"],
            ["Gms", "Att", "Sht", "%", "Avg"],
            ["Gms", "Att", "Sht", "%", "Avg"],
            ["Ntpv.", "Ob.", "Šut", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Pokušaja", "Šut", "Postotak", "Prosijek"],
            ["Games", "Attempts", "Shooting", "Percentage", "Average"],
            ["Utakmica", "Pokušaja", "Šut", "Postotak", "Prosijek"],
            ["Utakmica", "Pokušaja", "Šut", "Procenat", "Prosek"],
            ["Games", "Attempts", "Shooting", "Percentage", "Average"],
            ["Games", "Attempts", "Shooting", "Percentage", "Average"],
            ["Natprevar", "Obidi", "Šut", "Procent", "Prosek"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.s9p", "x.s9d+\"/\"+x.s9p", "Math.round(x.p9)", "(x.s9d/x.utk).toFixed(2)"],
          bd: [0,1,0,0,0]
        }
      ]
    },

    {
      n: ["Šut crta (6m)", "Shooting 6m", "Šut crta (6m)", "Šut crta (6m)", "Shooting 6m", "6m’den atışlar", "Šut 6m"],
      tb: [
        {
          n: ["Najbolji postotak šuta", "Best shooting percentage", "Najbolji postotak šuta", "Najbolji procenat šuta", "Best shooting percentage", "En iyi atış ortalaması", "Najdobar procent šut"],
          s: "-p6",
          max: 50,
          mn: "x.s6p>=Math.round(u)",
          mnz: [
            "\"Min. šuteva: \"+Math.round(u)",
            "\"Min attempts: \"+Math.round(u)",
            "\"Min. šuteva: \"+Math.round(u)",
            "\"Min. šuteva: \"+Math.round(u)",
            "\"Min attempts: \"+Math.round(u)",
            "\"Min. atış denemesi: \"+Math.round(u)",
            "\"Min. obidi: \"+Math.round(u)"
          ],
          tp: 0,
          h: [
            ["Utk", "Šut", "%", "Pro"],
            ["Gms", "Sht", "%", "Avg"],
            ["Utk", "Šut", "%", "Pro"],
            ["Utk", "Šut", "%", "Pro"],
            ["Gms", "Sht", "%", "Avg"],
            ["Maç", "Şut", "%", "Ort"],
            ["Ntpv.", "Šut", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Šut", "Postotak", "Prosijek"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Utakmica", "Šut", "Postotak", "Prosijek"],
            ["Utakmica", "Šut", "Procenat", "Prosek"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Natprevar", "Šut", "Procent", "Prosek"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.s6d+\"/\"+x.s6p", "Math.round(x.p6)", "(x.s6d/x.utk).toFixed(2)"],
          bd: [0,0,1,0]
        },
        {
          n: ["Najveći prosijek golova", "Most goals average", "Najveći prosijek golova", "Najveći prosek golova", "Most goals average", "En iyi gol ortalaması", "Najgolem prosek golovi"],
          s: "-pr6",
          max: 50,
          mn: "x.s6p>=Math.round(u)",
          mnz: [
            "\"Min. šuteva: \"+Math.round(u)",
            "\"Min attempts: \"+Math.round(u)",
            "\"Min. šuteva: \"+Math.round(u)",
            "\"Min. šuteva: \"+Math.round(u)",
            "\"Min attempts: \"+Math.round(u)",
            "\"Min. atış denemesi: \"+Math.round(u)",
            "\"Min. obidi: \"+Math.round(u)"
          ],
          tp: 0,
          h: [
            ["Utk", "Šut", "%", "Pro"],
            ["Gms", "Sht", "%", "Avg"],
            ["Utk", "Šut", "%", "Pro"],
            ["Utk", "Šut", "%", "Pro"],
            ["Gms", "Sht", "%", "Avg"],
            ["Maç", "Şut", "%", "Ort"],
            ["Ntpv.", "Šut", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Šut", "Postotak", "Prosijek"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Utakmica", "Šut", "Postotak", "Prosijek"],
            ["Utakmica", "Šut", "Procenat", "Prosek"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Natprevar", "Šut", "Procent", "Prosek"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.s6d+\"/\"+x.s6p", "Math.round(x.p6)", "(x.s6d/x.utk).toFixed(2)"],
          bd: [0,0,0,1]
        },
        {
          n: ["Najviše golova", "Most goals", "Najviše golova", "Najviše golova", "Most goals", "En fazla gol", "Najmnogu golovi"],
          s: "-s6d",
          max: 50,
          mn: "x.s6p>0",
          tp: 0,
          h: [
            ["Utk", "Gol", "Šut", "%", "Pro"],
            ["Gms", "Gls", "Sht", "%", "Avg"],
            ["Utk", "Gol", "Šut", "%", "Pro"],
            ["Utk", "Gol", "Šut", "%", "Pro"],
            ["Gms", "Gls", "Sht", "%", "Avg"],
            ["Maç", "Gls", "Şut", "%", "Ort"],
            ["Ntpv.", "Gol", "Šut", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Golova", "Šut", "Postotak", "Prosijek"],
            ["Games", "Goals", "Shooting", "Percentage", "Average"],
            ["Utakmica", "Golova", "Šut", "Postotak", "Prosijek"],
            ["Utakmica", "Golova", "Šut", "Procenat", "Prosek"],
            ["Games", "Goals", "Shooting", "Percentage", "Average"],
            ["Games", "Goals", "Shooting", "Percentage", "Average"],
            ["Natprevar", "Golovi", "Šut", "Procent", "Prosek"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.s6d", "x.s6d+\"/\"+x.s6p", "Math.round(x.p6)", "(x.s6d/x.utk).toFixed(2)"],
          bd: [0,1,0,0,0]
        },
        {
          n: ["Najviše šuteva", "Most attempts", "Najviše šuteva", "Najviše šuteva", "Most attempts", "En fazla atış denemesi", "Najmnogu obidi"],
          s: "-s6p",
          max: 50,
          mn: "x.s6p>0",
          mnz: "",
          tp: 0,
          h: [
            ["Utk", "Pok", "Šut", "%", "Pro"],
            ["Gms", "Att", "Sht", "%", "Avg"],
            ["Utk", "Pok", "Šut", "%", "Pro"],
            ["Utk", "Pok", "Šut", "%", "Pro"],
            ["Gms", "Att", "Sht", "%", "Avg"],
            ["Gms", "Att", "Sht", "%", "Avg"],
            ["Ntpv.", "Ob.", "Šut", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Pokušaja", "Šut", "Postotak", "Prosijek"],
            ["Games", "Attempts", "Shooting", "Percentage", "Average"],
            ["Utakmica", "Pokušaja", "Šut", "Postotak", "Prosijek"],
            ["Utakmica", "Pokušaja", "Šut", "Procenat", "Prosek"],
            ["Games", "Attempts", "Shooting", "Percentage", "Average"],
            ["Games", "Attempts", "Shooting", "Percentage", "Average"],
            ["Natprevar", "Obidi", "Šut", "Procent", "Prosek"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.s6p", "x.s6d+\"/\"+x.s6p", "Math.round(x.p6)", "(x.s6d/x.utk).toFixed(2)"],
          bd: [0,1,0,0,0]
        }
      ]
    },

    {
      n: ["Šut prodor", "Shooting Breakthrough", "Šut prodor", "Šut prodor", "Shooting Breakthrough", "Araya girerek atışlar", "Šut prodor"],
      tb: [
        {
          n: ["Najbolji postotak šuta", "Best shooting percentage", "Najbolji postotak šuta", "Najbolji procenat šuta", "Best shooting percentage", "En iyi atış ortalaması", "Najdobar procent šut"],
          s: "-pp",
          max: 50,
          mn: "x.spp>=Math.round(u*0.4)",
          mnz: [
            "\"Min. šuteva: \"+Math.round(u*0.4)",
            "\"Min attempts: \"+Math.round(u*0.4)",
            "\"Min. šuteva: \"+Math.round(u*0.4)",
            "\"Min. šuteva: \"+Math.round(u*0.4)",
            "\"Min attempts: \"+Math.round(u*0.4)",
            "\"Min. atış denemesi: \"+Math.round(u*0.4)",
            "\"Min. obidi: \"+Math.round(u*0.4)"
          ],
          tp: 0,
          h: [
            ["Utk", "Šut", "%", "Pro"],
            ["Gms", "Sht", "%", "Avg"],
            ["Utk", "Šut", "%", "Pro"],
            ["Utk", "Šut", "%", "Pro"],
            ["Gms", "Sht", "%", "Avg"],
            ["Maç", "Şut", "%", "Ort"],
            ["Ntpv.", "Šut", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Šut", "Postotak", "Prosijek"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Utakmica", "Šut", "Postotak", "Prosijek"],
            ["Utakmica", "Šut", "Procenat", "Prosek"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Natprevar", "Šut", "Procent", "Prosek"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.spd+\"/\"+x.spp", "Math.round(x.pp)", "(x.spd/x.utk).toFixed(2)"],
          bd: [0,0,1,0]
        },
        {
          n: ["Najveći prosijek golova", "Most goals average", "Najveći prosijek golova", "Najveći prosek golova", "Most goals average", "En iyi gol ortalaması", "Najgolem prosek golovi"],
          s: "-prp",
          max: 50,
          mn: "x.spp>=Math.round(u*0.4)",
          mnz: [
            "\"Min. šuteva: \"+Math.round(u*0.4)",
            "\"Min attempts: \"+Math.round(u*0.4)",
            "\"Min. šuteva: \"+Math.round(u*0.4)",
            "\"Min. šuteva: \"+Math.round(u)",
            "\"Min attempts: \"+Math.round(u*0.4)",
            "\"Min. atış denemesi: \"+Math.round(u*0.4)",
            "\"Min. obidi: \"+Math.round(u*0.4)"
          ],
          tp: 0,
          h: [
            ["Utk", "Šut", "%", "Pro"],
            ["Gms", "Sht", "%", "Avg"],
            ["Utk", "Šut", "%", "Pro"],
            ["Utk", "Šut", "%", "Pro"],
            ["Gms", "Sht", "%", "Avg"],
            ["Maç", "Şut", "%", "Ort"],
            ["Ntpv.", "Šut", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Šut", "Postotak", "Prosijek"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Utakmica", "Šut", "Postotak", "Prosijek"],
            ["Utakmica", "Šut", "Procenat", "Prosek"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Natprevar", "Šut", "Procent", "Prosek"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.spd+\"/\"+x.spp", "Math.round(x.pp)", "(x.spd/x.utk).toFixed(2)"],
          bd: [0,0,0,1]
        },
        {
          n: ["Najviše golova", "Most goals", "Najviše golova", "Najviše golova", "Most goals", "En fazla gol", "Najmnogu golovi"],
          s: "-spd",
          max: 50,
          mn: "x.spp>0",
          tp: 0,
          h: [
            ["Utk", "Gol", "Šut", "%", "Pro"],
            ["Gms", "Gls", "Sht", "%", "Avg"],
            ["Utk", "Gol", "Šut", "%", "Pro"],
            ["Utk", "Gol", "Šut", "%", "Pro"],
            ["Gms", "Gls", "Sht", "%", "Avg"],
            ["Maç", "Gls", "Şut", "%", "Ort"],
            ["Ntpv.", "Gol", "Šut", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Golova", "Šut", "Postotak", "Prosijek"],
            ["Games", "Goals", "Shooting", "Percentage", "Average"],
            ["Utakmica", "Golova", "Šut", "Postotak", "Prosijek"],
            ["Utakmica", "Golova", "Šut", "Procenat", "Prosek"],
            ["Games", "Goals", "Shooting", "Percentage", "Average"],
            ["Games", "Goals", "Shooting", "Percentage", "Average"],
            ["Natprevar", "Golovi", "Šut", "Procent", "Prosek"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.spd", "x.spd+\"/\"+x.spp", "Math.round(x.pp)", "(x.spd/x.utk).toFixed(2)"],
          bd: [0,1,0,0,0]
        },
        {
          n: ["Najviše šuteva", "Most attempts", "Najviše šuteva", "Najviše šuteva", "Most attempts", "En fazla atış denemesi", "Najmnogu obidi"],
          s: "-spp",
          max: 50,
          mn: "x.spp>0",
          mnz: "",
          tp: 0,
          h: [
            ["Utk", "Pok", "Šut", "%", "Pro"],
            ["Gms", "Att", "Sht", "%", "Avg"],
            ["Utk", "Pok", "Šut", "%", "Pro"],
            ["Utk", "Pok", "Šut", "%", "Pro"],
            ["Gms", "Att", "Sht", "%", "Avg"],
            ["Gms", "Att", "Sht", "%", "Avg"],
            ["Ntpv.", "Ob.", "Šut", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Pokušaja", "Šut", "Postotak", "Prosijek"],
            ["Games", "Attempts", "Shooting", "Percentage", "Average"],
            ["Utakmica", "Pokušaja", "Šut", "Postotak", "Prosijek"],
            ["Utakmica", "Pokušaja", "Šut", "Procenat", "Prosek"],
            ["Games", "Attempts", "Shooting", "Percentage", "Average"],
            ["Games", "Attempts", "Shooting", "Percentage", "Average"],
            ["Natprevar", "Obidi", "Šut", "Procent", "Prosek"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.spp", "x.spd+\"/\"+x.spp", "Math.round(x.pp)", "(x.spd/x.utk).toFixed(2)"],
          bd: [0,1,0,0,0]
        }
      ]
    },

    {
      n: ["Šut kontra", "Shooting Fastbreak", "Šut kontra", "Šut kontra", "Shooting Fastbreak", "Hızlı hücumdan atışlar", "Šut kontra"],
      tb: [
        {
          n: ["Najbolji postotak šuta", "Best shooting percentage", "Najbolji postotak šuta", "Najbolji procenat šuta", "Best shooting percentage", "En iyi atış ortalaması", "Najdobar procent šut"],
          s: "-pkn",
          max: 50,
          mn: "x.sknp>=Math.round(u*0.6)",
          mnz: [
            "\"Min. šuteva: \"+Math.round(u*0.6)",
            "\"Min attempts: \"+Math.round(u*0.6)",
            "\"Min. šuteva: \"+Math.round(u*0.6)",
            "\"Min. šuteva: \"+Math.round(u*0.6)",
            "\"Min attempts: \"+Math.round(u*0.6)",
            "\"Min. atış denemesi: \"+Math.round(u*0.6)",
            "\"Min. obidi: \"+Math.round(u*0.6)"
          ],
          tp: 0,
          h: [
            ["Utk", "Šut", "%", "Pro"],
            ["Gms", "Sht", "%", "Avg"],
            ["Utk", "Šut", "%", "Pro"],
            ["Utk", "Šut", "%", "Pro"],
            ["Gms", "Sht", "%", "Avg"],
            ["Maç", "Şut", "%", "Ort"],
            ["Ntpv.", "Šut", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Šut", "Postotak", "Prosijek"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Utakmica", "Šut", "Postotak", "Prosijek"],
            ["Utakmica", "Šut", "Procenat", "Prosek"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Natprevar", "Šut", "Procent", "Prosek"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.sknd+\"/\"+x.sknp", "Math.round(x.pkn)", "(x.sknd/x.utk).toFixed(2)"],
          bd: [0,0,1,0]
        },
        {
          n: ["Najveći prosijek golova", "Most goals average", "Najveći prosijek golova", "Najveći prosek golova", "Most goals average", "En iyi gol ortalaması", "Najgolem prosek golovi"],
          s: "-prkn",
          max: 50,
          mn: "x.sknp>=Math.round(u*0.6)",
          mnz: [
            "\"Min. šuteva: \"+Math.round(u*0.6)",
            "\"Min attempts: \"+Math.round(u*0.6)",
            "\"Min. šuteva: \"+Math.round(u*0.6)",
            "\"Min. šuteva: \"+Math.round(u)",
            "\"Min attempts: \"+Math.round(u*0.6)",
            "\"Min. atış denemesi: \"+Math.round(u*0.6)",
            "\"Min. obidi: \"+Math.round(u*0.6)"
          ],
          tp: 0,
          h: [
            ["Utk", "Šut", "%", "Pro"],
            ["Gms", "Sht", "%", "Avg"],
            ["Utk", "Šut", "%", "Pro"],
            ["Utk", "Šut", "%", "Pro"],
            ["Gms", "Sht", "%", "Avg"],
            ["Maç", "Şut", "%", "Ort"],
            ["Ntpv.", "Šut", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Šut", "Postotak", "Prosijek"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Utakmica", "Šut", "Postotak", "Prosijek"],
            ["Utakmica", "Šut", "Procenat", "Prosek"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Games", "Shooting", "Percentage", "Average"],
            ["Natprevar", "Šut", "Procent", "Prosek"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.sknd+\"/\"+x.sknp", "Math.round(x.pkn)", "(x.sknd/x.utk).toFixed(2)"],
          bd: [0,0,0,1]
        },
        {
          n: ["Najviše golova", "Most goals", "Najviše golova", "Najviše golova", "Most goals", "En fazla gol", "Najmnogu golovi"],
          s: "-sknd",
          max: 50,
          mn: "x.sknp>0",
          tp: 0,
          h: [
            ["Utk", "Gol", "Šut", "%", "Pro"],
            ["Gms", "Gls", "Sht", "%", "Avg"],
            ["Utk", "Gol", "Šut", "%", "Pro"],
            ["Utk", "Gol", "Šut", "%", "Pro"],
            ["Gms", "Gls", "Sht", "%", "Avg"],
            ["Maç", "Gls", "Şut", "%", "Ort"],
            ["Ntpv.", "Gol", "Šut", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Golova", "Šut", "Postotak", "Prosijek"],
            ["Games", "Goals", "Shooting", "Percentage", "Average"],
            ["Utakmica", "Golova", "Šut", "Postotak", "Prosijek"],
            ["Utakmica", "Golova", "Šut", "Procenat", "Prosek"],
            ["Games", "Goals", "Shooting", "Percentage", "Average"],
            ["Games", "Goals", "Shooting", "Percentage", "Average"],
            ["Natprevar", "Golovi", "Šut", "Procent", "Prosek"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.sknd", "x.sknd+\"/\"+x.sknp", "Math.round(x.pkn)", "(x.sknd/x.utk).toFixed(2)"],
          bd: [0,1,0,0,0]
        },
        {
          n: ["Najviše šuteva", "Most attempts", "Najviše šuteva", "Najviše šuteva", "Most attempts", "En fazla atış denemesi", "Najmnogu obidi"],
          s: "-sknp",
          max: 50,
          mn: "x.sknp>0",
          mnz: "",
          tp: 0,
          h: [
            ["Utk", "Pok", "Šut", "%", "Pro"],
            ["Gms", "Att", "Sht", "%", "Avg"],
            ["Utk", "Pok", "Šut", "%", "Pro"],
            ["Utk", "Pok", "Šut", "%", "Pro"],
            ["Gms", "Att", "Sht", "%", "Avg"],
            ["Gms", "Att", "Sht", "%", "Avg"],
            ["Ntpv.", "Ob.", "Šut", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Pokušaja", "Šut", "Postotak", "Prosijek"],
            ["Games", "Attempts", "Shooting", "Percentage", "Average"],
            ["Utakmica", "Pokušaja", "Šut", "Postotak", "Prosijek"],
            ["Utakmica", "Pokušaja", "Šut", "Procenat", "Prosek"],
            ["Games", "Attempts", "Shooting", "Percentage", "Average"],
            ["Games", "Attempts", "Shooting", "Percentage", "Average"],
            ["Natprevar", "Obidi", "Šut", "Procent", "Prosek"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.sknp", "x.sknd+\"/\"+x.sknp", "Math.round(x.pkn)", "(x.sknd/x.utk).toFixed(2)"],
          bd: [0,1,0,0,0]
        }
      ]
    }
  ]
}
,
  {
  n: ["Igrači napad", "Player Offense", "Igrači napad", "Igrači napad", "Player Offense", "Oyuncu hücum", "Igrači napad"],
  k: [
    {
      n: ["Asistencije", "Assists", "Asistencije", "Asistencije", "Assists", "Asist", "Asistencii"],
      tb: [
        {
          n: ["Najviše asistencija", "Most Assists", "Najviše asistencija", "Najviše asistencija", "Most Assists", "En fazla assist", "Najmnogu asistencii"],
          s: "-ast",
          max: 50,
          mn: "x.ast>0",
          mnz: "",
          tp: 0,
          h: [
            ["Ast", "Utk", "Pro"],
            ["Ast", "Gms", "Avg"],
            ["Ast", "Utk", "Pro"],
            ["Ast", "Utk", "Pro"],
            ["Ast", "Gms", "Avg"],
            ["Ast", "Gms", "Avg"],
            ["Ast", "Ntpv.", "Pro"]
          ],
          tt: [
            ["Asistencija", "Utakmica", "Prosijek"],
            ["Assists", "Games", "Average"],
            ["Asistencija", "Utakmica", "Prosijek"],
            ["Asistencija", "Utakmica", "Prosek"],
            ["Assists", "Games", "Average"],
            ["Assists", "Games", "Average"],
            ["Asistencii", "Natprevar", "Prosek"]
          ],
          p: ["x.ast", "x.utk+\" (\"+x.utki+\")\"", "x.astp.toFixed(2)"],
          bd: [1,0,0]
        },
        {
          n: ["Najbolji prosijek", "Best average", "Najbolji prosijek", "Najbolji prosek", "Best average", "En iyi ortalamalar", "Najdobar prosek"],
          s: "-astp",
          max: 50,
          mn: "x.utk>=Math.round(u/2)",
          mnz: [
            "\"Min. utk: \"+Math.round(u/2)",
            "\"Min games: \"+Math.round(u/2)",
            "\"Min. utk: \"+Math.round(u/2)",
            "\"Min. utk: \"+Math.round(u/2)",
            "\"Min games: \"+Math.round(u/2)",
            "\"Min. maç: \"+Math.round(u/2)",
            "\"Min. natprevari: \"+Math.round(u/2)"
          ],
          tp: 0,
          h: [
            ["Ast", "Utk", "Pro"],
            ["Ast", "Gms", "Avg"],
            ["Ast", "Utk", "Pro"],
            ["Ast", "Utk", "Pro"],
            ["Ast", "Gms", "Avg"],
            ["Ast", "Gms", "Avg"],
            ["Ast", "Ntpv.", "Pro"]
          ],
          tt: [
            ["Asistencija", "Utakmica", "Prosijek"],
            ["Assists", "Games", "Average"],
            ["Asistencija", "Utakmica", "Prosijek"],
            ["Asistencija", "Utakmica", "Prosek"],
            ["Assists", "Games", "Average"],
            ["Assists", "Games", "Average"],
            ["Asistencii", "Natprevar", "Prosek"]
          ],
          p: ["x.ast", "x.utk+\" (\"+x.utki+\")\"", "x.astp.toFixed(2)"],
          bd: [0,0,1]
        }
      ]
    },
    {
      n: ["Izgubljene lopte", "Turnovers", "Izgubljene lopte", "Izgubljene lopte", "Turnovers", "Top kaybı", "Izgubeni topki"],
      tb: [
        {
          n: ["Najviše izgubljenih", "Most Turnovers", "Najviše izgubljenih", "Najviše izgubljenih", "Most Turnovers", "En fazla top kaptırma", "Najmnogu izgubleni"],
          s: "-teh",
          max: 50,
          mn: "x.teh>0",
          mnz: "",
          tp: 0,
          h: [
            ["Izg", "Utk", "Pro"],
            ["Trn", "Gms", "Avg"],
            ["Izg", "Utk", "Pro"],
            ["Izg", "Utk", "Pro"],
            ["Trn", "Gms", "Avg"],
            ["TK", "Gms", "Avg"],
            ["Izg", "Ntpv.", "Pro"]
          ],
          tt: [
            ["Izgubljenih", "Utakmica", "Prosijek"],
            ["Turnovers", "Games", "Average"],
            ["Izgubljenih", "Utakmica", "Prosijek"],
            ["Izgubljenih", "Utakmica", "Prosek"],
            ["Turnovers", "Games", "Average"],
            ["Top kaybı", "Games", "Average"],
            ["Izgubeni", "Natprevar", "Prosek"]
          ],
          p: ["x.teh", "x.utk+\" (\"+x.utki+\")\"", "x.tehp.toFixed(2)"],
          bd: [1,0,0]
        },
        {
          n: ["Najbolji prosijek", "Best average", "Najbolji prosijek", "Najbolji prosek", "Best average", "En iyi ortalamalar", "Najdobar prosek"],
          s: "-tehp",
          max: 50,
          mn: "x.utk>=Math.round(u/2)",
          mnz: [
            "\"Min. utk: \"+Math.round(u/2)",
            "\"Min games: \"+Math.round(u/2)",
            "\"Min. utk: \"+Math.round(u/2)",
            "\"Min. utk: \"+Math.round(u/2)",
            "\"Min games: \"+Math.round(u/2)",
            "\"Min. maç: \"+Math.round(u/2)",
            "\"Min. natprevari: \"+Math.round(u/2)"
          ],
          tp: 0,
          h: [
            ["Izg", "Utk", "Pro"],
            ["Trn", "Gms", "Avg"],
            ["Izg", "Utk", "Pro"],
            ["Izg", "Utk", "Pro"],
            ["Trn", "Gms", "Avg"],
            ["TK", "Gms", "Avg"],
            ["Izg", "Ntpv.", "Pro"]
          ],
          tt: [
            ["Izgubljenih", "Utakmica", "Prosijek"],
            ["Turnovers", "Games", "Average"],
            ["Izgubljenih", "Utakmica", "Prosijek"],
            ["Izgubljenih", "Utakmica", "Prosek"],
            ["Turnovers", "Games", "Average"],
            ["Top kaybı", "Games", "Average"],
            ["Izgubeni", "Natprevar", "Prosek"]
          ],
          p: ["x.teh", "x.utk+\" (\"+x.utki+\")\"", "x.tehp.toFixed(2)"],
          bd: [0,0,1]
        }
      ]
    },
    {
      n: ["Izborena isključenja", "Suspensions Drawn (received)", "Izborena isključenja", "Izborena isključenja", "Suspensions Drawn (received)", "Cezalar (aldırma)", "Izboreni isklučenja"],
      tb: [
        {
          n: ["Najviše izborenih isključenja", "Most Suspensions Drawn", "Najviše izborenih isključenja", "Najviše izborenih isključenja", "Most Suspensions Drawn", "En fazla ceza aldırma", "Najmnogu izboreni isklučenja"],
          s: "-iz2",
          max: 50,
          mn: "x.iz2>0",
          mnz: "",
          tp: 0,
          h: [
            ["I2m", "Utk", "Pro"],
            ["SDr", "Gms", "Avg"],
            ["I2m", "Utk", "Pro"],
            ["I2m", "Utk", "Pro"],
            ["SDr", "Gms", "Avg"],
            ["2K", "Gms", "Avg"],
            ["I2m", "Ntpv.", "Pro"]
          ],
          tt: [
            ["Izborena isključenja", "Utakmica", "Prosijek"],
            ["Suspensions drawn (received)", "Games", "Average"],
            ["Izborena isključenja", "Utakmica", "Prosijek"],
            ["Izborena isključenja", "Utakmica", "Prosek"],
            ["Suspensions drawn (received)", "Games", "Average"],
            ["2 dk. kazandırma", "Games", "Average"],
            ["Izboreni isklučenja", "Natprevar", "Prosek"]
          ],
          p: ["x.iz2", "x.utk+\" (\"+x.utki+\")\"", "x.iz2p.toFixed(2)"],
          bd: [1,0,0]
        },
        {
          n: ["Najbolji prosijek", "Best average", "Najbolji prosijek", "Najbolji prosek", "Best average", "En iyi ortalamalar", "Najdobar prosek"],
          s: "-iz2p",
          max: 50,
          mn: "x.utk>=Math.round(u/2)",
          mnz: [
            "\"Min. utk: \"+Math.round(u/2)",
            "\"Min games: \"+Math.round(u/2)",
            "\"Min. utk: \"+Math.round(u/2)",
            "\"Min. utk: \"+Math.round(u/2)",
            "\"Min games: \"+Math.round(u/2)",
            "\"Min. maç: \"+Math.round(u/2)",
            "\"Min. natprevari: \"+Math.round(u/2)"
          ],
          tp: 0,
          h: [
            ["I2m", "Utk", "Pro"],
            ["SDR", "Gms", "Avg"],
            ["I2m", "Utk", "Pro"],
            ["I2m", "Utk", "Pro"],
            ["SDR", "Gms", "Avg"],
            ["2K", "Gms", "Avg"],
            ["I2m", "Ntpv.", "Pro"]
          ],
          tt: [
            ["Izborenih isključenja", "Utakmica", "Prosijek"],
            ["Suspensions drawn (received)", "Games", "Average"],
            ["Izborenih isključenja", "Utakmica", "Prosijek"],
            ["Izborenih isključenja", "Utakmica", "Prosek"],
            ["Suspensions drawn (received)", "Games", "Average"],
            ["2 dk. kazandırma", "Games", "Average"],
            ["Izboreni isklučenja", "Natprevar", "Prosek"]
          ],
          p: ["x.iz2", "x.utk+\" (\"+x.utki+\")\"", "x.iz2p.toFixed(2)"],
          bd: [0,0,1]
        }
      ]
    },
    {
      n: ["Izboreni sedmerci", "7m Drawn (received)", "Izboreni sedmerci", "Izboreni sedmerci", "7m Drawn (received)", "7m kazandırma", "Izboreni sedmerci"],
      tb: [
        {
          n: ["Najviše izborenih sedmeraca", "Most 7m Drawn", "Najviše izborenih sedmeraca", "Najviše izborenih sedmeraca", "Most 7m Drawn", "En fazla 7m kazandırma", "Najmnogu izboreni sedmerci"],
          s: "-iz7",
          max: 50,
          mn: "x.iz7>0",
          mnz: "",
          tp: 0,
          h: [
            ["I7m", "Utk", "Pro"],
            ["7dr", "Gms", "Avg"],
            ["I7m", "Utk", "Pro"],
            ["I7m", "Utk", "Pro"],
            ["7dr", "Gms", "Avg"],
            ["E7", "Gms", "Avg"],
            ["I7m", "Ntpv.", "Pro"]
          ],
          tt: [
            ["Izboreni sedmerci", "Utakmica", "Prosijek"],
            ["7m drawn (received)", "Games", "Average"],
            ["Izboreni sedmerci", "Utakmica", "Prosijek"],
            ["Izboreni sedmerci", "Utakmica", "Prosek"],
            ["7m drawn (received)", "Games", "Average"],
            ["7 metre kazandırma", "Games", "Average"],
            ["Izboreni sedmerci", "Natprevar", "Prosek"]
          ],
          p: ["x.iz7", "x.utk+\" (\"+x.utki+\")\"", "x.iz7p.toFixed(2)"],
          bd: [1,0,0]
        },
        {
          n: ["Najbolji prosijek", "Best average", "Najbolji prosijek", "Najbolji prosek", "Best average", "En iyi ortalamalar", "Najdobar prosek"],
          s: "-iz7p",
          max: 50,
          mn: "x.utk>=Math.round(u/2)",
          mnz: [
            "\"Min. utk: \"+Math.round(u/2)",
            "\"Min games: \"+Math.round(u/2)",
            "\"Min. utk: \"+Math.round(u/2)",
            "\"Min. utk: \"+Math.round(u/2)",
            "\"Min games: \"+Math.round(u/2)",
            "\"Min. maç: \"+Math.round(u/2)",
            "\"Min. natprevari: \"+Math.round(u/2)"
          ],
          tp: 0,
          h: [
            ["I7m", "Utk", "Pro"],
            ["7DR", "Gms", "Avg"],
            ["I7m", "Utk", "Pro"],
            ["I7m", "Utk", "Pro"],
            ["7DR", "Gms", "Avg"],
            ["E7", "Gms", "Avg"],
            ["I7m", "Ntpv.", "Pro"]
          ],
          tt: [
            ["Izborenih sedmeraca", "Utakmica", "Prosijek"],
            ["7m drawn (received)", "Games", "Average"],
            ["Izborenih sedmeraca", "Utakmica", "Prosijek"],
            ["Izborenih sedmeraca", "Utakmica", "Prosek"],
            ["7m drawn (received)", "Games", "Average"],
            ["7 metre kazandırma", "Games", "Average"],
            ["Izboreni sedmerci", "Natprevar", "Prosek"]
          ],
          p: ["x.iz7", "x.utk+\" (\"+x.utki+\")\"", "x.iz7p.toFixed(2)"],
          bd: [0,0,1]
        }
      ]
    }
  ]
}
,
{
  n: ["Igrači obrana", "Player Defense", "Igrači obrana", "Igrači odbrana", "Player Defense", "Oyuncu savunma", "Igrači odbrana"],
  k: [
    {
      n: ["Osvojene lopte", "Steals", "Osvojene lopte", "Osvojene lopte", "Steals", "Top çalma", "Osvoeni topki"],
      tb: [
        {
          n: ["Najviše osvojenih", "Most Steals", "Najviše osvojenih", "Najviše osvojenih", "Most Steals", "En fazla top çalma", "Najmnogu osvoeni"],
          s: "-osv",
          max: 50,
          mn: "x.osv>0",
          mnz: "",
          tp: 0,
          h: [
            ["Osv", "Utk", "Pro"],
            ["Stl", "Gms", "Avg"],
            ["Osv", "Utk", "Pro"],
            ["Osv", "Utk", "Pro"],
            ["Stl", "Gms", "Avg"],
            ["TÇ", "Gms", "Avg"],
            ["Osv", "Ntpv.", "Pro"]
          ],
          tt: [
            ["Osvojene", "Utakmica", "Prosijek"],
            ["Steals", "Games", "Average"],
            ["Osvojene", "Utakmica", "Prosijek"],
            ["Osvojene", "Utakmica", "Prosek"],
            ["Steals", "Games", "Average"],
            ["Steals", "Games", "Average"],
            ["Osvoeni", "Natprevar", "Prosek"]
          ],
          p: ["x.osv", "x.utk+\" (\"+x.utki+\")\"", "x.osvp.toFixed(2)"],
          bd: [1,0,0]
        },
        {
          n: ["Najbolji prosijek", "Best average", "Najbolji prosijek", "Najbolji prosek", "Best average", "En iyi ortalamalar", "Najdobar prosek"],
          s: "-osvp",
          max: 50,
          mn: "x.utk>=Math.round(u/2)",
          mnz: [
            "\"Min. utakmica: \"+Math.round(u/2)",
            "\"Min games: \"+Math.round(u/2)",
            "\"Min. utakmica: \"+Math.round(u/2)",
            "\"Min. utakmica: \"+Math.round(u/2)",
            "\"Min games: \"+Math.round(u/2)",
            "\"Min. maç: \"+Math.round(u/2)",
            "\"Min. natprevari: \"+Math.round(u/2)"
          ],
          tp: 0,
          h: [
            ["Osv", "Utk", "Pro"],
            ["Stl", "Gms", "Avg"],
            ["Osv", "Utk", "Pro"],
            ["Osv", "Utk", "Pro"],
            ["Stl", "Gms", "Avg"],
            ["Stl", "Gms", "Avg"],
            ["Osv", "Ntpv.", "Pro"]
          ],
          tt: [
            ["Osvojene", "Utakmica", "Prosijek"],
            ["Steals", "Games", "Average"],
            ["Osvojene", "Utakmica", "Prosijek"],
            ["Osvojene", "Utakmica", "Prosek"],
            ["Steals", "Games", "Average"],
            ["Steals", "Games", "Average"],
            ["Osvoeni", "Natprevar", "Prosek"]
          ],
          p: ["x.osv", "x.utk+\" (\"+x.utki+\")\"", "x.osvp.toFixed(2)"],
          bd: [0,0,1]
        }
      ]
    },

    {
      n: ["2m isključenja", "2m Suspensions", "2m isključenja", "2m isključenja", "2m Suspensions", "2 dakika cezası", "2m isklučenja"],
      tb: [
        {
          n: ["Najviše isključenja", "Most 2m Suspensions", "Najviše isključenja", "Najviše isključenja", "Most 2m Suspensions", "En fazla 2 dakika cezası alma", "Najmnogu 2m isklučenja"],
          s: "-isk",
          max: 50,
          mn: "x.isk>0",
          mnz: "",
          tp: 0,
          h: [
            ["2m", "Utk", "Pro"],
            ["2m", "Gms", "Avg"],
            ["2m", "Utk", "Pro"],
            ["2m", "Utk", "Pro"],
            ["2m", "Gms", "Avg"],
            ["2dk", "Gms", "Avg"],
            ["2m", "Ntpv.", "Pro"]
          ],
          tt: [
            ["2m isključenja", "Utakmica", "Prosijek"],
            ["2m Suspensions", "Games", "Average"],
            ["2m isključenja", "Utakmica", "Prosijek"],
            ["2m isključenja", "Utakmica", "Prosek"],
            ["2m Suspensions", "Games", "Average"],
            ["2 dakika cezası", "Games", "Average"],
            ["2m isklučenja", "Natprevar", "Prosek"]
          ],
          p: ["x.isk", "x.utk+\" (\"+x.utki+\")\"", "x.iskp.toFixed(2)"],
          bd: [1,0,0]
        },
        {
          n: ["Najbolji prosijek", "Best average", "Najbolji prosijek", "Najbolji prosek", "Best average", "En iyi ortalamalar", "Najdobar prosek"],
          s: "-iskp",
          max: 50,
          mn: "x.utk>=Math.round(u/2)",
          mnz: [
            "\"Min. utakmica: \"+Math.round(u/2)",
            "\"Min games: \"+Math.round(u/2)",
            "\"Min. utakmica: \"+Math.round(u/2)",
            "\"Min. utakmica: \"+Math.round(u/2)",
            "\"Min games: \"+Math.round(u/2)",
            "\"Min. maç: \"+Math.round(u/2)",
            "\"Min. natprevari: \"+Math.round(u/2)"
          ],
          tp: 0,
          h: [
            ["2m", "Utk", "Pro"],
            ["2m", "Gms", "Avg"],
            ["2m", "Utk", "Pro"],
            ["2m", "Utk", "Pro"],
            ["2m", "Gms", "Avg"],
            ["2dk", "Gms", "Avg"],
            ["2m", "Ntpv.", "Pro"]
          ],
          tt: [
            ["2m isključenja", "Utakmica", "Prosijek"],
            ["2m Suspensions", "Games", "Average"],
            ["2m isključenja", "Utakmica", "Prosijek"],
            ["2m isključenja", "Utakmica", "Prosek"],
            ["2m Suspensions", "Games", "Average"],
            ["2 dakika cezası", "Games", "Average"],
            ["2m isklučenja", "Natprevar", "Prosek"]
          ],
          p: ["x.isk", "x.utk+\" (\"+x.utki+\")\"", "x.iskp.toFixed(2)"],
          bd: [0,0,1]
        }
      ]
    },

    {
      n: ["Skrivljeni sedmerci", "7m Commited", "Skrivljeni sedmerci", "Skrivljeni sedmerci", "7m Commited", "7 metre yapma", "Napraveni sedmerci"],
      tb: [
        {
          n: ["Najviše skrivljenih sedmeraca", "Most 7m Commited", "Najviše skrivljenih sedmeraca", "Najviše skrivljenih sedmeraca", "Most 7m Commited", "En fazla 7m’ye sebep olma", "Najmnogu napraveni sedmerci"],
          s: "-sk7",
          max: 50,
          mn: "x.sk7>0",
          mnz: "",
          tp: 0,
          h: [
            ["Sk7m", "Utk", "Pro"],
            ["7mc", "Gms", "Avg"],
            ["Sk7m", "Utk", "Pro"],
            ["Sk7m", "Utk", "Pro"],
            ["7mc", "Gms", "Avg"],
            ["7Y", "Gms", "Avg"],
            ["Sk7m", "Ntpv.", "Pro"]
          ],
          tt: [
            ["Skrivljenih sedmeraca", "Utakmica", "Prosijek"],
            ["7m Commited", "Games", "Average"],
            ["Skrivljenih sedmeraca", "Utakmica", "Prosijek"],
            ["Skrivljenih sedmeraca", "Utakmica", "Prosek"],
            ["7m Commited", "Games", "Average"],
            ["7 metre yapma", "Games", "Average"],
            ["Napraveni sedmerci", "Natprevar", "Prosek"]
          ],
          p: ["x.sk7", "x.utk+\" (\"+x.utki+\")\"", "x.sk7p.toFixed(2)"],
          bd: [1,0,0]
        },
        {
          n: ["Najbolji prosijek", "Best average", "Najbolji prosijek", "Najbolji prosek", "Best average", "En iyi ortalamalar", "Najdobar prosek"],
          s: "-sk7p",
          max: 50,
          mn: "x.utk>=Math.round(u/2)",
          mnz: [
            "\"Min. utakmica: \"+Math.round(u/2)",
            "\"Min games: \"+Math.round(u/2)",
            "\"Min. utakmica: \"+Math.round(u/2)",
            "\"Min. utakmica: \"+Math.round(u/2)",
            "\"Min games: \"+Math.round(u/2)",
            "\"Min. maç: \"+Math.round(u/2)",
            "\"Min. natprevari: \"+Math.round(u/2)"
          ],
          tp: 0,
          h: [
            ["Sk7m", "Utk", "Pro"],
            ["7mc", "Gms", "Avg"],
            ["Sk7m", "Utk", "Pro"],
            ["Sk7m", "Utk", "Pro"],
            ["7mc", "Gms", "Avg"],
            ["7Y", "Gms", "Avg"],
            ["Sk7m", "Ntpv.", "Pro"]
          ],
          tt: [
            ["Skrivljenih sedmeraca", "Utakmica", "Prosijek"],
            ["7m Commited", "Games", "Average"],
            ["Skrivljenih sedmeraca", "Utakmica", "Prosijek"],
            ["Skrivljenih sedmeraca", "Utakmica", "Prosek"],
            ["7m Commited", "Games", "Average"],
            ["7 metre yapma", "Games", "Average"],
            ["Napraveni sedmerci", "Natprevar", "Prosek"]
          ],
          p: ["x.sk7", "x.utk+\" (\"+x.utki+\")\"", "x.sk7p.toFixed(2)"],
          bd: [0,0,1]
        }
      ]
    },

    {
      n: ["Žuti kartoni", "Yellow Cards", "Žuti kartoni", "Žuti kartoni", "Yellow Cards", "Sarı kart", "Žolti kartoni"],
      tb: [
        {
          n: ["Najviše žutih kartona", "Most Yellow Cards", "Najviše žutih kartona", "Najviše žutih kartona", "Most Yellow Cards", "En fazla sarı kart", "Najmnogu žolti kartoni"],
          s: "-zut",
          max: 50,
          mn: "x.zut>0",
          mnz: "",
          tp: 0,
          h: [
            ["ŽK", "Utk", "Pro"],
            ["YC", "Gms", "Avg"],
            ["ŽK", "Utk", "Pro"],
            ["ŽK", "Utk", "Pro"],
            ["YC", "Gms", "Avg"],
            ["SK", "Gms", "Avg"],
            ["ŽK", "Ntpv.", "Pro"]
          ],
          tt: [
            ["Žutih kartona", "Utakmica", "Prosijek"],
            ["Yellow Cards", "Games", "Average"],
            ["Žutih kartona", "Utakmica", "Prosijek"],
            ["Žutih kartona", "Utakmica", "Prosek"],
            ["Yellow Cards", "Games", "Average"],
            ["Sarı kart", "Games", "Average"],
            ["Žolti kartoni", "Natprevar", "Prosek"]
          ],
          p: ["x.zut", "x.utk+\" (\"+x.utki+\")\"", "x.zutp.toFixed(2)"],
          bd: [1,0,0]
        },
        {
          n: ["Najbolji prosijek", "Best average", "Najbolji prosijek", "Najbolji prosek", "Best average", "En iyi ortalamalar", "Najdobar prosek"],
          s: "-zutp",
          max: 50,
          mn: "x.utk>=Math.round(u/2)",
          mnz: [
            "\"Min. utakmica: \"+Math.round(u/2)",
            "\"Min games: \"+Math.round(u/2)",
            "\"Min. utakmica: \"+Math.round(u/2)",
            "\"Min. utakmica: \"+Math.round(u/2)",
            "\"Min games: \"+Math.round(u/2)",
            "\"Min. maç: \"+Math.round(u/2)",
            "\"Min. natprevari: \"+Math.round(u/2)"
          ],
          tp: 0,
          h: [
            ["ŽK", "Utk", "Pro"],
            ["YC", "Gms", "Avg"],
            ["ŽK", "Utk", "Pro"],
            ["ŽK", "Utk", "Pro"],
            ["YC", "Gms", "Avg"],
            ["SK", "Gms", "Avg"],
            ["ŽK", "Ntpv.", "Pro"]
          ],
          tt: [
            ["Žutih kartona", "Utakmica", "Prosijek"],
            ["Yellow Cards", "Games", "Average"],
            ["Žutih kartona", "Utakmica", "Prosijek"],
            ["Žutih kartona", "Utakmica", "Prosek"],
            ["Yellow Cards", "Games", "Average"],
            ["Sarı kart", "Games", "Average"],
            ["Žolti kartoni", "Natprevar", "Prosek"]
          ],
          p: ["x.zut", "x.utk+\" (\"+x.utki+\")\"", "x.zutp.toFixed(2)"],
          bd: [0,0,1]
        }
      ]
    },

    {
      n: ["Crveni kartoni", "Red Cards", "Crveni kartoni", "Crveni kartoni", "Red Cards", "Kırmızı kart", "Crveni kartoni"],
      tb: [
        {
          n: ["Najviše crvenih kartona", "Most Red Cards", "Najviše crvenih kartona", "Najviše crvenih kartona", "Most Red Cards", "En fazla kırmızı kart", "Najmnogu crveni kartoni"],
          s: "-crv",
          max: 50,
          mn: "x.crv>0",
          mnz: "",
          tp: 0,
          h: [
            ["CK", "Utk", "Pro"],
            ["RC", "Gms", "Avg"],
            ["CK", "Utk", "Pro"],
            ["CK", "Utk", "Pro"],
            ["RC", "Gms", "Avg"],
            ["KK", "Gms", "Avg"],
            ["CK", "Ntpv.", "Pro"]
          ],
          tt: [
            ["Crvenih kartona", "Utakmica", "Prosijek"],
            ["Red Cards", "Games", "Average"],
            ["Crvenih kartona", "Utakmica", "Prosijek"],
            ["Crvenih kartona", "Utakmica", "Prosek"],
            ["Red Cards", "Games", "Average"],
            ["Kırmızı kart", "Games", "Average"],
            ["Crveni kartoni", "Natprevar", "Prosek"]
          ],
          p: ["x.crv", "x.utk+\" (\"+x.utki+\")\"", "x.crvp.toFixed(2)"],
          bd: [1,0,0]
        },
        {
          n: ["Najbolji prosijek", "Best average", "Najbolji prosijek", "Najbolji prosek", "Best average", "En iyi ortalamalar", "Najdobar prosek"],
          s: "-crvp",
          max: 50,
          mn: "(x.utk>=Math.round(u/2))&&(x.crv>0)",
          mnz: [
            "\"Min. utakmica: \"+Math.round(u/2)",
            "\"Min games: \"+Math.round(u/2)",
            "\"Min. utakmica: \"+Math.round(u/2)",
            "\"Min. utakmica: \"+Math.round(u/2)",
            "\"Min games: \"+Math.round(u/2)",
            "\"Min. maç: \"+Math.round(u/2)",
            "\"Min. natprevari: \"+Math.round(u/2)"
          ],
          tp: 0,
          h: [
            ["CK", "Utk", "Pro"],
            ["RC", "Gms", "Avg"],
            ["CK", "Utk", "Pro"],
            ["CK", "Utk", "Pro"],
            ["RC", "Gms", "Avg"],
            ["KK", "Gms", "Avg"],
            ["CK", "Ntpv.", "Pro"]
          ],
          tt: [
            ["Crvenih kartona", "Utakmica", "Prosijek"],
            ["Red Cards", "Games", "Average"],
            ["Crvenih kartona", "Utakmica", "Prosijek"],
            ["Crvenih kartona", "Utakmica", "Prosek"],
            ["Red Cards", "Games", "Average"],
            ["Kırmızı kart", "Games", "Average"],
            ["Crveni kartoni", "Natprevar", "Prosek"]
          ],
          p: ["x.crv", "x.utk+\" (\"+x.utki+\")\"", "x.crvp.toFixed(2)"],
          bd: [0,0,1]
        }
      ]
    }
  ]
}
,
  {
  n: ["Golmani obrane", "Goalkeeper Saves", "Golmani obrane", "Golmani odbrane", "Goalkeeper Saves", "Kaleci kurtarışlar", "Golmani odbrani"],
  k: [
    {
      n: ["Ukupno", "Total", "Ukupno", "Ukupno", "Total", "Toplam", "Vkupno"],
      tb: [
        {
          n: ["Najbolji postotak obrana", "Best Saves Percentage", "Najbolji postotak obrana", "Najbolji procenat odbrana", "Best Saves Percentage", "En iyi kurtarma yüzdesi", "Najdobar procent odbrani"],
          s: "-opt",
          max: 50,
          mn: "x.obrp>=u*2",
          mnz: [
            "\"Min šuteva: \"+(u*2)",
            "\"Min shot attempts: \"+(u*2)",
            "\"Min šuteva: \"+(u*2)",
            "\"Min šuteva: \"+(u*2)",
            "\"Min shot attempts: \"+(u*2)",
            "\"Min. atış denemesi: \"+(u*2)",
            "\"Min. šutevi: \"+(u*2)"
          ],
          tp: 0,
          h: [
            ["Utk", "O/Š", "%", "Pro"],
            ["Gms", "S/A", "%", "Avg"],
            ["Utk", "O/Š", "%", "Pro"],
            ["Utk", "O/Š", "%", "Pro"],
            ["Gms", "S/A", "%", "Avg"],
            ["Gms", "S/A", "%", "Avg"],
            ["Ntpv.", "O/Š", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Utakmica", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Utakmica", "Odbrana/Šuteva", "Procenat", "Prosek obrana"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Natprevar", "Odbrani/Šutevi", "Procent", "Prosek odbrani"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.obrd+\"/\"+x.obrp", "x.opt.toFixed(1)", "x.op.toFixed(2)"],
          bd: [0,0,1,0]
        },
        {
          n: ["Prosijek obrana", "Saves Average", "Prosijek obrana", "Prosek odbrana", "Saves Average", "Ortalama kurtarış", "Prosek odbrani"],
          s: "-op",
          max: 50,
          mn: "(x.obrd>0)&&(x.utk>=Math.round(u/2))",
          mnz: [
            "\"Min utakmica: \"+Math.round(u/2)",
            "\"Min games: \"+Math.round(u/2)",
            "\"Min utakmica: \"+Math.round(u/2)",
            "\"Min utakmica: \"+Math.round(u/2)",
            "\"Min games: \"+Math.round(u/2)",
            "\"Min. maç: \"+Math.round(u/2)",
            "\"Min. natprevari: \"+Math.round(u/2)"
          ],
          tp: 0,
          h: [
            ["Utk", "O/Š", "%", "Pro"],
            ["Gms", "S/A", "%", "Avg"],
            ["Utk", "O/Š", "%", "Pro"],
            ["Utk", "O/Š", "%", "Pro"],
            ["Gms", "S/A", "%", "Avg"],
            ["Gms", "S/A", "%", "Avg"],
            ["Ntpv.", "O/Š", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Utakmica", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Utakmica", "Odbrana/Šuteva", "Procena", "Prosek odbrana"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Natprevar", "Odbrani/Šutevi", "Procent", "Prosek odbrani"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.obrd+\"/\"+x.obrp", "x.opt.toFixed(1)", "x.op.toFixed(2)"],
          bd: [0,0,0,1]
        },
        {
          n: ["Najviše obrana", "Saves Total", "Najviše obrana", "Najviše odbrana", "Saves Total", "Toplam kurtarış", "Najmnogu odbrani"],
          s: "-obrd",
          max: 50,
          mn: "(x.obrd>0)",
          tp: 0,
          h: [
            ["Utk", "Obr", "O/Š", "%", "Pro"],
            ["Gms", "Sav", "S/A", "%", "Avg"],
            ["Utk", "Obr", "O/Š", "%", "Pro"],
            ["Utk", "Odb", "O/Š", "%", "Pro"],
            ["Gms", "Sav", "S/A", "%", "Avg"],
            ["Gms", "Sav", "S/A", "%", "Avg"],
            ["Ntpv.", "Odb", "O/Š", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Obrana", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Games", "Saves", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Utakmica", "Obrana", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Utakmica", "Odbrana", "Odbrana/Šuteva", "Procenat", "Prosek odbrana"],
            ["Games", "Saves", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Games", "Saves", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Natprevar", "Odbrani", "Odbrani/Šutevi", "Procent", "Prosek odbrani"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.obrd", "x.obrd+\"/\"+x.obrp", "x.opt.toFixed(1)", "x.op.toFixed(2)"],
          bd: [0,1,0,0,0]
        }
      ]
    },

    {
      n: ["Krilo", "Wing", "Krilo", "Krilo", "Wing", "Kanat", "Krilo"],
      tb: [
        {
          n: ["Najbolji postotak obrana", "Best Saves Percentage", "Najbolji postotak obrana", "Najbolji procenat odbrana", "Best Saves Percentage", "En iyi kurtarma yüzdesi", "Najdobar procent odbrani"],
          s: "-optk",
          max: 50,
          mn: "x.okp>=u",
          mnz: [
            "\"Min šuteva: \"+u",
            "\"Min shot attempts: \"+u",
            "\"Min šuteva: \"+u",
            "\"Min šuteva: \"+u",
            "\"Min shot attempts: \"+u",
            "\"Min. atış denemesi: \"+u",
            "\"Min. šutevi: \"+u"
          ],
          tp: 0,
          h: [
            ["Utk", "O/Š", "%", "Pro"],
            ["Gms", "S/A", "%", "Avg"],
            ["Utk", "O/Š", "%", "Pro"],
            ["Utk", "O/Š", "%", "Pro"],
            ["Gms", "S/A", "%", "Avg"],
            ["Gms", "S/A", "%", "Avg"],
            ["Ntpv.", "O/Š", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Utakmica", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Utakmica", "Odbrana/Šuteva", "Procenat", "Prosek obrana"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Natprevar", "Odbrani/Šutevi", "Procent", "Prosek odbrani"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.okd+\"/\"+x.okp", "x.optk.toFixed(1)", "x.opk.toFixed(2)"],
          bd: [0,0,1,0]
        },
        {
          n: ["Prosijek obrana", "Saves Average", "Prosijek obrana", "Prosek odbrana", "Saves Average", "Ortalama kurtarış", "Prosek odbrani"],
          s: "-opk",
          max: 50,
          mn: "(x.okd>0)&&(x.utk>=Math.round(u/2))",
          mnz: [
            "\"Min utakmica: \"+Math.round(u/2)",
            "\"Min games: \"+Math.round(u/2)",
            "\"Min utakmica: \"+Math.round(u/2)",
            "\"Min utakmica: \"+Math.round(u/2)",
            "\"Min games: \"+Math.round(u/2)",
            "\"Min. maç: \"+Math.round(u/2)",
            "\"Min. natprevari: \"+Math.round(u/2)"
          ],
          tp: 0,
          h: [
            ["Utk", "O/Š", "%", "Pro"],
            ["Gms", "S/A", "%", "Avg"],
            ["Utk", "O/Š", "%", "Pro"],
            ["Utk", "O/Š", "%", "Pro"],
            ["Gms", "S/A", "%", "Avg"],
            ["Gms", "S/A", "%", "Avg"],
            ["Ntpv.", "O/Š", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Utakmica", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Utakmica", "Odbrana/Šuteva", "Procena", "Prosek obrana"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Natprevar", "Odbrani/Šutevi", "Procent", "Prosek odbrani"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.okd+\"/\"+x.okp", "x.optk.toFixed(1)", "x.opk.toFixed(2)"],
          bd: [0,0,0,1]
        },
        {
          n: ["Najviše obrana", "Saves Total", "Najviše obrana", "Najviše odbrana", "Saves Total", "Toplam kurtarış", "Najmnogu odbrani"],
          s: "-okd",
          max: 50,
          mn: "(x.okd>0)",
          tp: 0,
          h: [
            ["Utk", "Obr", "O/Š", "%", "Pro"],
            ["Gms", "Sav", "S/A", "%", "Avg"],
            ["Utk", "Obr", "O/Š", "%", "Pro"],
            ["Utk", "Odb", "O/Š", "%", "Pro"],
            ["Gms", "Sav", "S/A", "%", "Avg"],
            ["Gms", "Sav", "S/A", "%", "Avg"],
            ["Ntpv.", "Odb", "O/Š", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Obrana", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Games", "Saves", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Utakmica", "Obrana", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Utakmica", "Odbrana", "Odbrana/Šuteva", "Procenat", "Prosek odbrana"],
            ["Games", "Saves", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Games", "Saves", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Natprevar", "Odbrani", "Odbrani/Šutevi", "Procent", "Prosek odbrani"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.okd", "x.okd+\"/\"+x.okp", "x.optk.toFixed(1)", "x.opk.toFixed(2)"],
          bd: [0,1,0,0,0]
        }
      ]
    },

    {
      n: ["Sedmerci", "7m", "Sedmerci", "Sedmerci", "7m", "7m", "Sedmerci"],
      tb: [
        {
          n: ["Najbolji postotak obrana", "Best Saves Percentage", "Najbolji postotak obrana", "Najbolji procenat odbrana", "Best Saves Percentage", "En iyi kurtarma yüzdesi", "Najdobar procent odbrani"],
          s: "-opt7",
          max: 50,
          mn: "x.o7p>=u",
          mnz: [
            "\"Min šuteva: \"+u",
            "\"Min shot attempts: \"+u",
            "\"Min šuteva: \"+u",
            "\"Min šuteva: \"+u",
            "\"Min shot attempts: \"+u",
            "\"Min. atış denemesi: \"+u",
            "\"Min. šutevi: \"+u"
          ],
          tp: 0,
          h: [
            ["Utk", "O/Š", "%", "Pro"],
            ["Gms", "S/A", "%", "Avg"],
            ["Utk", "O/Š", "%", "Pro"],
            ["Utk", "O/Š", "%", "Pro"],
            ["Gms", "S/A", "%", "Avg"],
            ["Gms", "S/A", "%", "Avg"],
            ["Ntpv.", "O/Š", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Utakmica", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Utakmica", "Odbrana/Šuteva", "Procenat", "Prosek obrana"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Natprevar", "Odbrani/Šutevi", "Procent", "Prosek odbrani"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.o7d+\"/\"+x.o7p", "x.opt7.toFixed(1)", "x.op7.toFixed(2)"],
          bd: [0,0,1,0]
        },
        {
          n: ["Prosijek obrana", "Saves Average", "Prosijek obrana", "Prosek odbrana", "Saves Average", "Ortalama kurtarış", "Prosek odbrani"],
          s: "-op7",
          max: 50,
          mn: "(x.o7d>0)&&(x.utk>=Math.round(u/2))",
          mnz: [
            "\"Min utakmica: \"+Math.round(u/2)",
            "\"Min games: \"+Math.round(u/2)",
            "\"Min utakmica: \"+Math.round(u/2)",
            "\"Min utakmica: \"+Math.round(u/2)",
            "\"Min games: \"+Math.round(u/2)",
            "\"Min. maç: \"+Math.round(u/2)",
            "\"Min. natprevari: \"+Math.round(u/2)"
          ],
          tp: 0,
          h: [
            ["Utk", "O/Š", "%", "Pro"],
            ["Gms", "S/A", "%", "Avg"],
            ["Utk", "O/Š", "%", "Pro"],
            ["Utk", "O/Š", "%", "Pro"],
            ["Gms", "S/A", "%", "Avg"],
            ["Gms", "S/A", "%", "Avg"],
            ["Ntpv.", "O/Š", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Utakmica", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Utakmica", "Odbrana/Šuteva", "Procena", "Prosek obrana"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Natprevar", "Odbrani/Šutevi", "Procent", "Prosek odbrani"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.o7d+\"/\"+x.o7p", "x.opt7.toFixed(1)", "x.op7.toFixed(2)"],
          bd: [0,0,0,1]
        },
        {
          n: ["Najviše obrana", "Saves Total", "Najviše obrana", "Najviše odbrana", "Saves Total", "Toplam kurtarış", "Najmnogu odbrani"],
          s: "-o7d",
          max: 50,
          mn: "(x.o7d>0)",
          tp: 0,
          h: [
            ["Utk", "Obr", "O/Š", "%", "Pro"],
            ["Gms", "Sav", "S/A", "%", "Avg"],
            ["Utk", "Obr", "O/Š", "%", "Pro"],
            ["Utk", "Odb", "O/Š", "%", "Pro"],
            ["Gms", "Sav", "S/A", "%", "Avg"],
            ["Gms", "Sav", "S/A", "%", "Avg"],
            ["Ntpv.", "Odb", "O/Š", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Obrana", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Games", "Saves", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Utakmica", "Obrana", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Utakmica", "Odbrana", "Odbrana/Šuteva", "Procenat", "Prosek odbrana"],
            ["Games", "Saves", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Games", "Saves", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Natprevar", "Odbrani", "Odbrani/Šutevi", "Procent", "Prosek odbrani"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.o7d", "x.o7d+\"/\"+x.o7p", "x.opt7.toFixed(1)", "x.op7.toFixed(2)"],
          bd: [0,1,0,0,0]
        }
      ]
    },

    {
      n: ["Izvana (9m)", "9m", "Izvana (9m)", "Spolja (9m)", "9m", "9m", "Od nadvor (9m)"],
      tb: [
        {
          n: ["Najbolji postotak obrana", "Best Saves Percentage", "Najbolji postotak obrana", "Najbolji procenat odbrana", "Best Saves Percentage", "En iyi kurtarma yüzdesi", "Najdobar procent odbrani"],
          s: "-opt9",
          max: 50,
          mn: "x.o9p>=u",
          mnz: [
            "\"Min šuteva: \"+u",
            "\"Min shot attempts: \"+u",
            "\"Min šuteva: \"+u",
            "\"Min šuteva: \"+u",
            "\"Min shot attempts: \"+u",
            "\"Min. atış denemesi: \"+u",
            "\"Min. šutevi: \"+u"
          ],
          tp: 0,
          h: [
            ["Utk", "O/Š", "%", "Pro"],
            ["Gms", "S/A", "%", "Avg"],
            ["Utk", "O/Š", "%", "Pro"],
            ["Utk", "O/Š", "%", "Pro"],
            ["Gms", "S/A", "%", "Avg"],
            ["Gms", "S/A", "%", "Avg"],
            ["Ntpv.", "O/Š", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Utakmica", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Utakmica", "Odbrana/Šuteva", "Procenat", "Prosek obrana"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Natprevar", "Odbrani/Šutevi", "Procent", "Prosek odbrani"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.o9d+\"/\"+x.o9p", "x.opt9.toFixed(1)", "x.op9.toFixed(2)"],
          bd: [0,0,1,0]
        },
        {
          n: ["Prosijek obrana", "Saves Average", "Prosijek obrana", "Prosek odbrana", "Saves Average", "Ortalama kurtarış", "Prosek odbrani"],
          s: "-op9",
          max: 50,
          mn: "(x.o9d>0)&&(x.utk>=Math.round(u/2))",
          mnz: [
            "\"Min utakmica: \"+Math.round(u/2)",
            "\"Min games: \"+Math.round(u/2)",
            "\"Min utakmica: \"+Math.round(u/2)",
            "\"Min utakmica: \"+Math.round(u/2)",
            "\"Min games: \"+Math.round(u/2)",
            "\"Min. maç: \"+Math.round(u/2)",
            "\"Min. natprevari: \"+Math.round(u/2)"
          ],
          tp: 0,
          h: [
            ["Utk", "O/Š", "%", "Pro"],
            ["Gms", "S/A", "%", "Avg"],
            ["Utk", "O/Š", "%", "Pro"],
            ["Utk", "O/Š", "%", "Pro"],
            ["Gms", "S/A", "%", "Avg"],
            ["Gms", "S/A", "%", "Avg"],
            ["Ntpv.", "O/Š", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Utakmica", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Utakmica", "Odbrana/Šuteva", "Procena", "Prosek obrana"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Natprevar", "Odbrani/Šutevi", "Procent", "Prosek odbrani"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.o9d+\"/\"+x.o9p", "x.opt9.toFixed(1)", "x.op9.toFixed(2)"],
          bd: [0,0,0,1]
        },
        {
          n: ["Najviše obrana", "Saves Total", "Najviše obrana", "Najviše odbrana", "Saves Total", "Toplam kurtarış", "Najmnogu odbrani"],
          s: "-o9d",
          max: 50,
          mn: "(x.o9d>0)",
          tp: 0,
          h: [
            ["Utk", "Obr", "O/Š", "%", "Pro"],
            ["Gms", "Sav", "S/A", "%", "Avg"],
            ["Utk", "Obr", "O/Š", "%", "Pro"],
            ["Utk", "Odb", "O/Š", "%", "Pro"],
            ["Gms", "Sav", "S/A", "%", "Avg"],
            ["Gms", "Sav", "S/A", "%", "Avg"],
            ["Ntpv.", "Odb", "O/Š", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Obrana", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Games", "Saves", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Utakmica", "Obrana", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Utakmica", "Odbrana", "Odbrana/Šuteva", "Procenat", "Prosek odbrana"],
            ["Games", "Saves", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Games", "Saves", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Natprevar", "Odbrani", "Odbrani/Šutevi", "Procent", "Prosek odbrani"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.o9d", "x.o9d+\"/\"+x.o9p", "x.opt9.toFixed(1)", "x.op9.toFixed(2)"],
          bd: [0,1,0,0,0]
        }
      ]
    },

    {
      n: ["Sa crte (6m)", "6m", "Sa crte (6m)", "Sa crte (6m)", "6m", "6m", "Od crta (6m)"],
      tb: [
        {
          n: ["Najbolji postotak obrana", "Best Saves Percentage", "Najbolji postotak obrana", "Najbolji procenat odbrana", "Best Saves Percentage", "En iyi kurtarma yüzdesi", "Najdobar procent odbrani"],
          s: "-opt6",
          max: 50,
          mn: "x.o6p>=u",
          mnz: [
            "\"Min šuteva: \"+u",
            "\"Min shot attempts: \"+u",
            "\"Min šuteva: \"+u",
            "\"Min šuteva: \"+u",
            "\"Min shot attempts: \"+u",
            "\"Min. atış denemesi: \"+u",
            "\"Min. šutevi: \"+u"
          ],
          tp: 0,
          h: [
            ["Utk", "O/Š", "%", "Pro"],
            ["Gms", "S/A", "%", "Avg"],
            ["Utk", "O/Š", "%", "Pro"],
            ["Utk", "O/Š", "%", "Pro"],
            ["Gms", "S/A", "%", "Avg"],
            ["Gms", "S/A", "%", "Avg"],
            ["Ntpv.", "O/Š", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Utakmica", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Utakmica", "Odbrana/Šuteva", "Procenat", "Prosek obrana"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Natprevar", "Odbrani/Šutevi", "Procent", "Prosek odbrani"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.o6d+\"/\"+x.o6p", "x.opt6.toFixed(1)", "x.op6.toFixed(2)"],
          bd: [0,0,1,0]
        },
        {
          n: ["Prosijek obrana", "Saves Average", "Prosijek obrana", "Prosek odbrana", "Saves Average", "Ortalama kurtarış", "Prosek odbrani"],
          s: "-op6",
          max: 50,
          mn: "(x.o6d>0)&&(x.utk>=Math.round(u/2))",
          mnz: [
            "\"Min utakmica: \"+Math.round(u/2)",
            "\"Min games: \"+Math.round(u/2)",
            "\"Min utakmica: \"+Math.round(u/2)",
            "\"Min utakmica: \"+Math.round(u/2)",
            "\"Min games: \"+Math.round(u/2)",
            "\"Min. maç: \"+Math.round(u/2)",
            "\"Min. natprevari: \"+Math.round(u/2)"
          ],
          tp: 0,
          h: [
            ["Utk", "O/Š", "%", "Pro"],
            ["Gms", "S/A", "%", "Avg"],
            ["Utk", "O/Š", "%", "Pro"],
            ["Utk", "O/Š", "%", "Pro"],
            ["Gms", "S/A", "%", "Avg"],
            ["Gms", "S/A", "%", "Avg"],
            ["Ntpv.", "O/Š", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Utakmica", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Utakmica", "Odbrana/Šuteva", "Procena", "Prosek obrana"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Natprevar", "Odbrani/Šutevi", "Procent", "Prosek odbrani"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.o6d+\"/\"+x.o6p", "x.opt6.toFixed(1)", "x.op6.toFixed(2)"],
          bd: [0,0,0,1]
        },
        {
          n: ["Najviše obrana", "Saves Total", "Najviše obrana", "Najviše odbrana", "Saves Total", "Toplam kurtarış", "Najmnogu odbrani"],
          s: "-o6d",
          max: 50,
          mn: "(x.o6d>0)",
          tp: 0,
          h: [
            ["Utk", "Obr", "O/Š", "%", "Pro"],
            ["Gms", "Sav", "S/A", "%", "Avg"],
            ["Utk", "Obr", "O/Š", "%", "Pro"],
            ["Utk", "Odb", "O/Š", "%", "Pro"],
            ["Gms", "Sav", "S/A", "%", "Avg"],
            ["Gms", "Sav", "S/A", "%", "Avg"],
            ["Ntpv.", "Odb", "O/Š", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Obrana", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Games", "Saves", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Utakmica", "Obrana", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Utakmica", "Odbrana", "Odbrana/Šuteva", "Procenat", "Prosek odbrana"],
            ["Games", "Saves", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Games", "Saves", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Natprevar", "Odbrani", "Odbrani/Šutevi", "Procent", "Prosek odbrani"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.o6d", "x.o6d+\"/\"+x.o6p", "x.opt6.toFixed(1)", "x.op6.toFixed(2)"],
          bd: [0,1,0,0,0]
        }
      ]
    },

    {
      n: ["Prodor", "Breakthrough", "Prodor", "Prodor", "Breakthrough", "Araya girme", "Prodor"],
      tb: [
        {
          n: ["Najbolji postotak obrana", "Best Saves Percentage", "Najbolji postotak obrana", "Najbolji procenat odbrana", "Best Saves Percentage", "En iyi kurtarma yüzdesi", "Najdobar procent odbrani"],
          s: "-optp",
          max: 50,
          mn: "x.opp>=Math.round(u/2)",
          mnz: [
            "\"Min šuteva: \"+Math.round(u/2)",
            "\"Min shot attempts: \"+Math.round(u/2)",
            "\"Min šuteva: \"+Math.round(u/2)",
            "\"Min šuteva: \"+Math.round(u/2)",
            "\"Min shot attempts: \"+Math.round(u/2)",
            "\"Min. atış denemesi: \"+Math.round(u/2)",
            "\"Min. šutevi: \"+Math.round(u/2)"
          ],
          tp: 0,
          h: [
            ["Utk", "O/Š", "%", "Pro"],
            ["Gms", "S/A", "%", "Avg"],
            ["Utk", "O/Š", "%", "Pro"],
            ["Utk", "O/Š", "%", "Pro"],
            ["Gms", "S/A", "%", "Avg"],
            ["Gms", "S/A", "%", "Avg"],
            ["Ntpv.", "O/Š", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Utakmica", "Odbrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Utakmica", "Obrana/Šuteva", "Procenat", "Prosek obrana"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Games", "Shots/Attempts", "Percentage", "Ortalama kurtarış"],
            ["Natprevar", "Odbrani/Šutevi", "Procent", "Prosek odbrani"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.opd+\"/\"+x.opp", "x.optp.toFixed(1)", "x.oppp.toFixed(2)"],
          bd: [0,0,1,0]
        },
        {
          n: ["Prosijek obrana", "Saves Average", "Prosijek obrana", "Prosek odbrana", "Saves Average", "Ortalama kurtarış", "Prosek odbrani"],
          s: "-oppp",
          max: 50,
          mn: "(x.opd>0)&&(x.utk>=Math.round(u/2))",
          mnz: [
            "\"Min utakmica: \"+Math.round(u/2)",
            "\"Min games: \"+Math.round(u/2)",
            "\"Min utakmica: \"+Math.round(u/2)",
            "\"Min utakmica: \"+Math.round(u/2)",
            "\"Min games: \"+Math.round(u/2)",
            "\"Min games: \"+Math.round(u/2)",
            "\"Min. natprevari: \"+Math.round(u/2)"
          ],
          tp: 0,
          h: [
            ["Utk", "O/Š", "%", "Pro"],
            ["Gms", "S/A", "%", "Avg"],
            ["Utk", "O/Š", "%", "Pro"],
            ["Utk", "O/Š", "%", "Pro"],
            ["Gms", "S/A", "%", "Avg"],
            ["Gms", "S/A", "%", "Avg"],
            ["Ntpv.", "O/Š", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Utakmica", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Utakmica", "Odbrana/Šuteva", "Procena", "Prosek obrana"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Natprevar", "Odbrani/Šutevi", "Procent", "Prosek odbrani"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.opd+\"/\"+x.opp", "x.optp.toFixed(1)", "x.oppp.toFixed(2)"],
          bd: [0,0,0,1]
        },
        {
          n: ["Najviše obrana", "Saves Total", "Najviše obrana", "Najviše odbrana", "Saves Total", "Toplam kurtarış", "Najmnogu odbrani"],
          s: "-opd",
          max: 50,
          mn: "(x.opd>0)",
          tp: 0,
          h: [
            ["Utk", "Obr", "O/Š", "%", "Pro"],
            ["Gms", "Sav", "S/A", "%", "Avg"],
            ["Utk", "Obr", "O/Š", "%", "Pro"],
            ["Utk", "Odb", "O/Š", "%", "Pro"],
            ["Gms", "Sav", "S/A", "%", "Avg"],
            ["Gms", "Sav", "S/A", "%", "Avg"],
            ["Ntpv.", "Odb", "O/Š", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Obrana", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Games", "Saves", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Utakmica", "Obrana", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Utakmica", "Odbrana", "Odbrana/Šuteva", "Procenat", "Prosek odbrana"],
            ["Games", "Saves", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Games", "Saves", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Natprevar", "Odbrani", "Odbrani/Šutevi", "Procent", "Prosek odbrani"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.opd", "x.opd+\"/\"+x.opp", "x.optp.toFixed(1)", "x.oppp.toFixed(2)"],
          bd: [0,1,0,0,0]
        }
      ]
    },

    {
      n: ["Kontre", "Fastbreak", "Kontre", "Kontre", "Fastbreak", "Hızlı hücum", "Kontri"],
      tb: [
        {
          n: ["Najbolji postotak obrana", "Best Saves Percentage", "Najbolji postotak obrana", "Najbolji procenat odbrana", "Best Saves Percentage", "En iyi kurtarma yüzdesi", "Najdobar procent odbrani"],
          s: "-optkn",
          max: 50,
          mn: "x.oknp>=u",
          mnz: [
            "\"Min šuteva: \"+u",
            "\"Min shot attempts: \"+u",
            "\"Min šuteva: \"+u",
            "\"Min šuteva: \"+u",
            "\"Min shot attempts: \"+u",
            "\"Min. atış denemesi: \"+u",
            "\"Min. šutevi: \"+u"
          ],
          tp: 0,
          h: [
            ["Utk", "O/Š", "%", "Pro"],
            ["Gms", "S/A", "%", "Avg"],
            ["Utk", "O/Š", "%", "Pro"],
            ["Utk", "O/Š", "%", "Pro"],
            ["Gms", "S/A", "%", "Avg"],
            ["Gms", "S/A", "%", "Avg"],
            ["Ntpv.", "O/Š", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Utakmica", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Utakmica", "Odbrana/Šuteva", "Procenat", "Prosek obrana"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Natprevar", "Odbrani/Šutevi", "Procent", "Prosek odbrani"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.oknd+\"/\"+x.oknp", "x.optkn.toFixed(1)", "x.opkn.toFixed(2)"],
          bd: [0,0,1,0]
        },
        {
          n: ["Prosijek obrana", "Saves Average", "Prosijek obrana", "Prosek odbrana", "Saves Average", "Ortalama kurtarış", "Prosek odbrani"],
          s: "-opkn",
          max: 50,
          mn: "(x.oknd>0)&&(x.utk>=Math.round(u/2))",
          mnz: [
            "\"Min utakmica: \"+Math.round(u/2)",
            "\"Min games: \"+Math.round(u/2)",
            "\"Min utakmica: \"+Math.round(u/2)",
            "\"Min utakmica: \"+Math.round(u/2)",
            "\"Min games: \"+Math.round(u/2)",
            "\"Min. maç: \"+Math.round(u/2)",
            "\"Min. natprevari: \"+Math.round(u/2)"
          ],
          tp: 0,
          h: [
            ["Utk", "O/Š", "%", "Pro"],
            ["Gms", "S/A", "%", "Avg"],
            ["Utk", "O/Š", "%", "Pro"],
            ["Utk", "O/Š", "%", "Pro"],
            ["Gms", "S/A", "%", "Avg"],
            ["Gms", "S/A", "%", "Avg"],
            ["Ntpv.", "O/Š", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Utakmica", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Utakmica", "Odbrana/Šuteva", "Procenat", "Prosek obrana"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Games", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Natprevar", "Odbrani/Šutevi", "Procent", "Prosek odbrani"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.oknd+\"/\"+x.oknp", "x.optkn.toFixed(1)", "x.opkn.toFixed(2)"],
          bd: [0,0,0,1]
        },
        {
          n: ["Najviše obrana", "Saves Total", "Najviše obrana", "Najviše odbrana", "Saves Total", "Toplam kurtarış", "Najmnogu odbrani"],
          s: "-oknd",
          max: 50,
          mn: "(x.oknd>0)",
          tp: 0,
          h: [
            ["Utk", "Obr", "O/Š", "%", "Pro"],
            ["Gms", "Sav", "S/A", "%", "Avg"],
            ["Utk", "Obr", "O/Š", "%", "Pro"],
            ["Utk", "Odb", "O/Š", "%", "Pro"],
            ["Gms", "Sav", "S/A", "%", "Avg"],
            ["Gms", "Sav", "S/A", "%", "Avg"],
            ["Ntpv.", "Odb", "O/Š", "%", "Pro"]
          ],
          tt: [
            ["Utakmica", "Obrana", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Games", "Saves", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Utakmica", "Obrana", "Obrana/Šuteva", "Postotak", "Prosijek obrana"],
            ["Utakmica", "Odbrana", "Odbrana/Šuteva", "Procenat", "Prosek odbrana"],
            ["Games", "Saves", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Games", "Saves", "Shots/Attempts", "Percentage", "Saves Average"],
            ["Natprevar", "Odbrani", "Odbrani/Šutevi", "Procent", "Prosek odbrani"]
          ],
          p: ["x.utk+\" (\"+x.utki+\")\"", "x.oknd", "x.oknd+\"/\"+x.oknp", "x.optkn.toFixed(1)", "x.opkn.toFixed(2)"],
          bd: [0,1,0,0,0]
        }
      ]
    }
  ]
}
,
   {
  "n": ["Usporedba ekipa", "Teams Comparison", "Usporedba ekipa", "Poređenje ekipa", "Teams Comparison", "Takım karşılaştırma", "Sporedba na timovi"],
  "k": [
    {
      "n": ["Golovi", "Goals", "Golovi", "Golovi", "Goals", "Goller", "Golovi"],
      "tb": [
        {
          "n": ["Postignuti golovi", "Goals Scored", "Postignuti golovi", "Postignuti golovi", "Goals Scored", "Attığı goller", "Postignati golovi"],
          "s": "-prg",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Gol", "Pro"], ["Gms", "Gl", "Avg"], ["Utk", "Gol", "Pro"], ["Utk", "Gol", "Pro"], ["Gms", "Gl", "Avg"], ["Gms", "Gl", "Avg"], ["Utk", "Gol", "Pro"]],
          "tt": [["Utakmica", "Golova", "Prosijek"], ["Games", "Goals", "Average"], ["Utakmica", "Golova", "Prosijek"], ["Utakmica", "Golova", "Prosek"], ["Games", "Goals", "Average"], ["Games", "Goals", "Average"], ["Natprevar", "Golovi", "Prosek"]],
          "p": ["x.utk", "x.sutd", "x.prg.toFixed(2)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Primljeni golovi", "Goals Received", "Primljeni golovi", "Primljeni golovi", "Goals Received", "Yediği goller", "Primeni golovi"],
          "s": "primp",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Gol", "Pro"], ["Gms", "Gl", "Avg"], ["Utk", "Gol", "Pro"], ["Utk", "Gol", "Pro"], ["Gms", "Gl", "Avg"], ["Gms", "Gl", "Avg"], ["Utk", "Gol", "Pro"]],
          "tt": [["Utakmica", "Golova", "Prosijek"], ["Games", "Goals", "Average"], ["Utakmica", "Golova", "Prosijek"], ["Utakmica", "Golova", "Prosek"], ["Games", "Goals", "Average"], ["Games", "Goals", "Average"], ["Natprevar", "Golovi", "Prosek"]],
          "p": ["x.utk", "x.prim", "x.primp.toFixed(2)"],
          "bd": [0, 0, 1]
        }
      ]
    },
    {
      "n": ["Šut", "Shooting", "Šut", "Šut", "Shooting", "Şut", "Šut"],
      "tb": [
        {
          "n": ["Postotak", "Percentage", "Postotak", "Procenat", "Percentage", "Yüzde", "Procent"],
          "s": "-pt",
          "max": 50,
          "mn": "x.sutd>0",
          "tp": 1,
          "h": [["Utk", "G/Š", "%"], ["Gms", "G/A", "%"], ["Utk", "G/Š", "%"], ["Utk", "G/Š", "%"], ["Gms", "G/A", "%"], ["Gms", "G/A", "%"], ["Utk", "G/Š", "%"]],
          "tt": [["Utakmica", "Golova/Šuteva", "Postotak"], ["Games", "Goals/Attempts", "Percentage"], ["Utakmica", "Golova/Šuteva", "Postotak"], ["Utakmica", "Golova/Šuteva", "Procenat"], ["Games", "Goals/Attempts", "Percentage"], ["Games", "Goals/Attempts", "Percentage"], ["Natprevar", "Golovi/Šutevi", "Procent"]],
          "p": ["x.utk", "x.sutd+\"/\"+x.sutp", "x.pt.toFixed(1)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Postignuti golovi", "Goals Scored", "Postignuti golovi", "Postignuti golovi", "Goals Scored", "Attığı gol", "Postignati golovi"],
          "s": "-prg",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Gol", "Pro"], ["Gms", "Gl", "Avg"], ["Utk", "Gol", "Pro"], ["Utk", "Gol", "Pro"], ["Gms", "Gl", "Avg"], ["Gms", "Gl", "Avg"], ["Utk", "Gol", "Pro"]],
          "tt": [["Utakmica", "Golova", "Prosijek"], ["Games", "Goals", "Average"], ["Utakmica", "Golova", "Prosijek"], ["Utakmica", "Golova", "Prosek"], ["Games", "Goals", "Average"], ["Games", "Goals", "Average"], ["Natprevar", "Golovi", "Prosek"]],
          "p": ["x.utk", "x.sutd", "x.prg.toFixed(2)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Najviše šuteva", "Most Attempts", "Najviše šuteva", "Najviše šuteva", "Most Attempts", "Most Attempts", "Najmnogu obidi"],
          "s": "-sutpp",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Šut", "Pro"], ["Gms", "Att", "Avg"], ["Utk", "Šut", "Pro"], ["Utk", "Šut", "Pro"], ["Gms", "Att", "Avg"], ["Gms", "Att", "Avg"], ["Utk", "Šut", "Pro"]],
          "tt": [["Utakmica", "Šuteva", "Prosijek"], ["Games", "Attempts", "Average"], ["Utakmica", "Šuteva", "Prosijek"], ["Utakmica", "Šuteva", "Prosek"], ["Games", "Attempts", "Average"], ["Games", "Attempts", "Average"], ["Natprevar", "Šutevi", "Prosek"]],
          "p": ["x.utk", "x.sutp", "x.sutpp.toFixed(2)"],
          "bd": [0, 0, 1]
        }
      ]
    },
    {
      "n": ["Šut sa krila", "Shooting Wing", "Šut sa krila", "Šut sa krila", "Shooting Wing", "Kanattan atışlar", "Šut od krilo"],
      "tb": [
        {
          "n": ["Postotak", "Percentage", "Postotak", "Procenat", "Percentage", "Yüzde", "Procent"],
          "s": "-pk",
          "max": 50,
          "mn": "x.sutd>0",
          "tp": 1,
          "h": [["Utk", "G/Š", "%"], ["Gms", "G/A", "%"], ["Utk", "G/Š", "%"], ["Utk", "G/Š", "%"], ["Gms", "G/A", "%"], ["Gms", "G/A", "%"], ["Utk", "G/Š", "%"]],
          "tt": [["Utakmica", "Golova/Šuteva", "Postotak"], ["Games", "Goals/Attempts", "Percentage"], ["Utakmica", "Golova/Šuteva", "Postotak"], ["Utakmica", "Golova/Šuteva", "Procenat"], ["Games", "Goals/Attempts", "Percentage"], ["Games", "Goals/Attempts", "Percentage"], ["Natprevar", "Golovi/Šutevi", "Procent"]],
          "p": ["x.utk", "x.skd+\"/\"+x.skp", "x.pk.toFixed(1)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Postignuti golovi", "Goals Scored", "Postignuti golovi", "Postignuti golovi", "Goals Scored", "Attığı gol", "Postignati golovi"],
          "s": "-skdp",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Gol", "Pro"], ["Gms", "Gl", "Avg"], ["Utk", "Gol", "Pro"], ["Utk", "Gol", "Pro"], ["Gms", "Gl", "Avg"], ["Gms", "Gl", "Avg"], ["Utk", "Gol", "Pro"]],
          "tt": [["Utakmica", "Golova", "Prosijek"], ["Games", "Goals", "Average"], ["Utakmica", "Golova", "Prosijek"], ["Utakmica", "Golova", "Prosek"], ["Games", "Goals", "Average"], ["Games", "Goals", "Average"], ["Natprevar", "Golovi", "Prosek"]],
          "p": ["x.utk", "x.skd", "x.skdp.toFixed(2)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Najviše šuteva", "Most Attempts", "Najviše šuteva", "Najviše šuteva", "Most Attempts", "En fazla atış denemesi", "Najmnogu obidi"],
          "s": "-skpp",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Šut", "Pro"], ["Gms", "Att", "Avg"], ["Utk", "Šut", "Pro"], ["Utk", "Šut", "Pro"], ["Gms", "Att", "Avg"], ["Gms", "Att", "Avg"], ["Utk", "Šut", "Pro"]],
          "tt": [["Utakmica", "Šuteva", "Prosijek"], ["Games", "Attempts", "Average"], ["Utakmica", "Šuteva", "Prosijek"], ["Utakmica", "Šuteva", "Prosek"], ["Games", "Attempts", "Average"], ["Games", "Attempts", "Average"], ["Natprevar", "Šutevi", "Prosek"]],
          "p": ["x.utk", "x.skp", "x.skpp.toFixed(2)"],
          "bd": [0, 0, 1]
        }
      ]
    },
    {
      "n": ["Šut sedmerac", "Shooting 7m", "Šut sedmerac", "Šut sedmerac", "Shooting 7m", "7m’den atışlar", "Šut sedmerac"],
      "tb": [
        {
          "n": ["Postotak", "Percentage", "Postotak", "Procenat", "Percentage", "Yüzde", "Procent"],
          "s": "-ps",
          "max": 50,
          "mn": "x.sutd>0",
          "tp": 1,
          "h": [["Utk", "G/Š", "%"], ["Gms", "G/A", "%"], ["Utk", "G/Š", "%"], ["Utk", "G/Š", "%"], ["Gms", "G/A", "%"], ["Gms", "G/A", "%"], ["Utk", "G/Š", "%"]],
          "tt": [["Utakmica", "Golova/Šuteva", "Postotak"], ["Games", "Goals/Attempts", "Percentage"], ["Utakmica", "Golova/Šuteva", "Postotak"], ["Utakmica", "Golova/Šuteva", "Procenat"], ["Games", "Goals/Attempts", "Percentage"], ["Games", "Goals/Attempts", "Percentage"], ["Natprevar", "Golovi/Šutevi", "Procent"]],
          "p": ["x.utk", "x.s7d+\"/\"+x.s7p", "x.ps.toFixed(1)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Postignuti golovi", "Goals Scored", "Postignuti golovi", "Postignuti golovi", "Goals Scored", "Attığı gol", "Postignati golovi"],
          "s": "-s7dp",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Gol", "Pro"], ["Gms", "Gl", "Avg"], ["Utk", "Gol", "Pro"], ["Utk", "Gol", "Pro"], ["Gms", "Gl", "Avg"], ["Gms", "Gl", "Avg"], ["Utk", "Gol", "Pro"]],
          "tt": [["Utakmica", "Golova", "Prosijek"], ["Games", "Goals", "Average"], ["Utakmica", "Golova", "Prosijek"], ["Utakmica", "Golova", "Prosek"], ["Games", "Goals", "Average"], ["Games", "Goals", "Average"], ["Natprevar", "Golovi", "Prosek"]],
          "p": ["x.utk", "x.s7d", "x.s7dp.toFixed(2)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Najviše šuteva", "Most Attempts", "Najviše šuteva", "Najviše šuteva", "Most Attempts", "En fazla atış denemesi", "Najmnogu obidi"],
          "s": "-s7pp",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Šut", "Pro"], ["Gms", "Att", "Avg"], ["Utk", "Šut", "Pro"], ["Utk", "Šut", "Pro"], ["Gms", "Att", "Avg"], ["Gms", "Att", "Avg"], ["Utk", "Šut", "Pro"]],
          "tt": [["Utakmica", "Šuteva", "Prosijek"], ["Games", "Attempts", "Average"], ["Utakmica", "Šuteva", "Prosijek"], ["Utakmica", "Šuteva", "Prosek"], ["Games", "Attempts", "Average"], ["Games", "Attempts", "Average"], ["Natprevar", "Šutevi", "Prosek"]],
          "p": ["x.utk", "x.s7p", "x.s7pp.toFixed(2)"],
          "bd": [0, 0, 1]
        }
      ]
    },
    {
      "n": ["Šut izvana (9m)", "Shooting 9m", "Šut izvana (9m)", "Šut spolja (9m)", "Shooting 9m", "9m’den atışlar", "Šut od 9m"],
      "tb": [
        {
          "n": ["Postotak", "Percentage", "Postotak", "Procenat", "Percentage", "Yüzde", "Procent"],
          "s": "-p9",
          "max": 50,
          "mn": "x.sutd>0",
          "tp": 1,
          "h": [["Utk", "G/Š", "%"], ["Gms", "G/A", "%"], ["Utk", "G/Š", "%"], ["Utk", "G/Š", "%"], ["Gms", "G/A", "%"], ["Gms", "G/A", "%"], ["Utk", "G/Š", "%"]],
          "tt": [["Utakmica", "Golova/Šuteva", "Postotak"], ["Games", "Goals/Attempts", "Percentage"], ["Utakmica", "Golova/Šuteva", "Postotak"], ["Utakmica", "Golova/Šuteva", "Procenat"], ["Games", "Goals/Attempts", "Percentage"], ["Games", "Goals/Attempts", "Percentage"], ["Natprevar", "Golovi/Šutevi", "Procent"]],
          "p": ["x.utk", "x.s9d+\"/\"+x.s9p", "x.p9.toFixed(1)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Postignuti golovi", "Goals Scored", "Postignuti golovi", "Postignuti golovi", "Goals Scored", "Attığı gol", "Postignati golovi"],
          "s": "-s9dp",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Gol", "Pro"], ["Gms", "Gl", "Avg"], ["Utk", "Gol", "Pro"], ["Utk", "Gol", "Pro"], ["Gms", "Gl", "Avg"], ["Gms", "Gl", "Avg"], ["Utk", "Gol", "Pro"]],
          "tt": [["Utakmica", "Golova", "Prosijek"], ["Games", "Goals", "Average"], ["Utakmica", "Golova", "Prosijek"], ["Utakmica", "Golova", "Prosek"], ["Games", "Goals", "Average"], ["Games", "Goals", "Average"], ["Natprevar", "Golovi", "Prosek"]],
          "p": ["x.utk", "x.s9d", "x.s9dp.toFixed(2)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Najviše šuteva", "Most Attempts", "Najviše šuteva", "Najviše šuteva", "Most Attempts", "En fazla atış denemesi", "Najmnogu obidi"],
          "s": "-s9pp",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Šut", "Pro"], ["Gms", "Att", "Avg"], ["Utk", "Šut", "Pro"], ["Utk", "Šut", "Pro"], ["Gms", "Att", "Avg"], ["Gms", "Att", "Avg"], ["Utk", "Šut", "Pro"]],
          "tt": [["Utakmica", "Šuteva", "Prosijek"], ["Games", "Attempts", "Average"], ["Utakmica", "Šuteva", "Prosijek"], ["Utakmica", "Šuteva", "Prosek"], ["Games", "Attempts", "Average"], ["Games", "Attempts", "Average"], ["Natprevar", "Šutevi", "Prosek"]],
          "p": ["x.utk", "x.s9p", "x.s9pp.toFixed(2)"],
          "bd": [0, 0, 1]
        }
      ]
    },
    {
      "n": ["Šut crta (6m)", "Shooting 6m", "Šut crta (6m)", "Šut crta (6m)", "Shooting 6m", "6m’den atışlar", "Šut od 6m"],
      "tb": [
        {
          "n": ["Postotak", "Percentage", "Postotak", "Procenat", "Percentage", "Yüzde", "Procent"],
          "s": "-p6",
          "max": 50,
          "mn": "x.sutd>0",
          "tp": 1,
          "h": [["Utk", "G/Š", "%"], ["Gms", "G/A", "%"], ["Utk", "G/Š", "%"], ["Utk", "G/Š", "%"], ["Gms", "G/A", "%"], ["Gms", "G/A", "%"], ["Utk", "G/Š", "%"]],
          "tt": [["Utakmica", "Golova/Šuteva", "Postotak"], ["Games", "Goals/Attempts", "Percentage"], ["Utakmica", "Golova/Šuteva", "Postotak"], ["Utakmica", "Golova/Šuteva", "Procenat"], ["Games", "Goals/Attempts", "Percentage"], ["Games", "Goals/Attempts", "Percentage"], ["Natprevar", "Golovi/Šutevi", "Procent"]],
          "p": ["x.utk", "x.s6d+\"/\"+x.s6p", "x.p6.toFixed(1)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Postignuti golovi", "Goals Scored", "Postignuti golovi", "Postignuti golovi", "Goals Scored", "Attığı gol", "Postignati golovi"],
          "s": "-s6dp",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Gol", "Pro"], ["Gms", "Gl", "Avg"], ["Utk", "Gol", "Pro"], ["Utk", "Gol", "Pro"], ["Gms", "Gl", "Avg"], ["Gms", "Gl", "Avg"], ["Utk", "Gol", "Pro"]],
          "tt": [["Utakmica", "Golova", "Prosijek"], ["Games", "Goals", "Average"], ["Utakmica", "Golova", "Prosijek"], ["Utakmica", "Golova", "Prosek"], ["Games", "Goals", "Average"], ["Games", "Goals", "Average"], ["Natprevar", "Golovi", "Prosek"]],
          "p": ["x.utk", "x.s6d", "x.s6dp.toFixed(2)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Najviše šuteva", "Most Attempts", "Najviše šuteva", "Najviše šuteva", "Most Attempts", "En fazla atış denemesi", "Najmnogu obidi"],
          "s": "-s6pp",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Šut", "Pro"], ["Gms", "Att", "Avg"], ["Utk", "Šut", "Pro"], ["Utk", "Šut", "Pro"], ["Gms", "Att", "Avg"], ["Gms", "Att", "Avg"], ["Utk", "Šut", "Pro"]],
          "tt": [["Utakmica", "Šuteva", "Prosijek"], ["Games", "Attempts", "Average"], ["Utakmica", "Šuteva", "Prosijek"], ["Utakmica", "Šuteva", "Prosek"], ["Games", "Attempts", "Average"], ["Games", "Attempts", "Average"], ["Natprevar", "Šutevi", "Prosek"]],
          "p": ["x.utk", "x.s6p", "x.s6pp.toFixed(2)"],
          "bd": [0, 0, 1]
        }
      ]
    },
    {
      "n": ["Šut prodor", "Shooting Breakthrough", "Šut prodor", "Šut prodor", "Shooting Breakthrough", "Araya girerek atışlar", "Šut prodor"],
      "tb": [
        {
          "n": ["Postotak", "Percentage", "Postotak", "Procenat", "Percentage", "Yüzde", "Procent"],
          "s": "-pp",
          "max": 50,
          "mn": "x.sutd>0",
          "tp": 1,
          "h": [["Utk", "G/Š", "%"], ["Gms", "G/A", "%"], ["Utk", "G/Š", "%"], ["Utk", "G/Š", "%"], ["Gms", "G/A", "%"], ["Gms", "G/A", "%"], ["Utk", "G/Š", "%"]],
          "tt": [["Utakmica", "Golova/Šuteva", "Postotak"], ["Games", "Goals/Attempts", "Percentage"], ["Utakmica", "Golova/Šuteva", "Postotak"], ["Utakmica", "Golova/Šuteva", "Procenat"], ["Games", "Goals/Attempts", "Percentage"], ["Games", "Goals/Attempts", "Percentage"], ["Natprevar", "Golovi/Šutevi", "Procent"]],
          "p": ["x.utk", "x.spd+\"/\"+x.spp", "x.pp.toFixed(1)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Postignuti golovi", "Goals Scored", "Postignuti golovi", "Postignuti golovi", "Goals Scored", "Attığı gol", "Postignati golovi"],
          "s": "-spdp",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Gol", "Pro"], ["Gms", "Gl", "Avg"], ["Utk", "Gol", "Pro"], ["Utk", "Gol", "Pro"], ["Gms", "Gl", "Avg"], ["Gms", "Gl", "Avg"], ["Utk", "Gol", "Pro"]],
          "tt": [["Utakmica", "Golova", "Prosijek"], ["Games", "Goals", "Average"], ["Utakmica", "Golova", "Prosijek"], ["Utakmica", "Golova", "Prosek"], ["Games", "Goals", "Average"], ["Games", "Goals", "Average"], ["Natprevar", "Golovi", "Prosek"]],
          "p": ["x.utk", "x.spd", "x.spdp.toFixed(2)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Najviše šuteva", "Most Attempts", "Najviše šuteva", "Najviše šuteva", "Most Attempts", "En fazla atış denemesi", "Najmnogu obidi"],
          "s": "-sppp",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Šut", "Pro"], ["Gms", "Att", "Avg"], ["Utk", "Šut", "Pro"], ["Utk", "Šut", "Pro"], ["Gms", "Att", "Avg"], ["Gms", "Att", "Avg"], ["Utk", "Šut", "Pro"]],
          "tt": [["Utakmica", "Šuteva", "Prosijek"], ["Games", "Attempts", "Average"], ["Utakmica", "Šuteva", "Prosijek"], ["Utakmica", "Šuteva", "Prosek"], ["Games", "Attempts", "Average"], ["Games", "Attempts", "Average"], ["Natprevar", "Šutevi", "Prosek"]],
          "p": ["x.utk", "x.spp", "x.sppp.toFixed(2)"],
          "bd": [0, 0, 1]
        }
      ]
    },
    {
      "n": ["Šut kontra", "Shooting Fastbreak", "Šut kontra", "Šut kontra", "Shooting Fastbreak", "Hızlı hücumdan atışlar", "Šut kontra"],
      "tb": [
        {
          "n": ["Postotak", "Percentage", "Postotak", "Procenat", "Percentage", "Yüzde", "Procent"],
          "s": "-pkn",
          "max": 50,
          "mn": "x.sutd>0",
          "tp": 1,
          "h": [["Utk", "G/Š", "%"], ["Gms", "G/A", "%"], ["Utk", "G/Š", "%"], ["Utk", "G/Š", "%"], ["Gms", "G/A", "%"], ["Gms", "G/A", "%"], ["Utk", "G/Š", "%"]],
          "tt": [["Utakmica", "Golova/Šuteva", "Postotak"], ["Games", "Goals/Attempts", "Percentage"], ["Utakmica", "Golova/Šuteva", "Postotak"], ["Utakmica", "Golova/Šuteva", "Procenat"], ["Games", "Goals/Attempts", "Percentage"], ["Games", "Goals/Attempts", "Percentage"], ["Natprevar", "Golovi/Šutevi", "Procent"]],
          "p": ["x.utk", "x.sknd+\"/\"+x.sknp", "x.pkn.toFixed(1)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Postignuti golovi", "Goals Scored", "Postignuti golovi", "Postignuti golovi", "Goals Scored", "Attığı gol", "Postignati golovi"],
          "s": "-skndp",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Gol", "Pro"], ["Gms", "Gl", "Avg"], ["Utk", "Gol", "Pro"], ["Utk", "Gol", "Pro"], ["Gms", "Gl", "Avg"], ["Gms", "Gl", "Avg"], ["Utk", "Gol", "Pro"]],
          "tt": [["Utakmica", "Golova", "Prosijek"], ["Games", "Goals", "Average"], ["Utakmica", "Golova", "Prosijek"], ["Utakmica", "Golova", "Prosek"], ["Games", "Goals", "Average"], ["Games", "Goals", "Average"], ["Natprevar", "Golovi", "Prosek"]],
          "p": ["x.utk", "x.sknd", "x.skndp.toFixed(2)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Najviše šuteva", "Most Attempts", "Najviše šuteva", "Najviše šuteva", "Most Attempts", "En fazla atış denemesi", "Najmnogu obidi"],
          "s": "-sknpp",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Šut", "Pro"], ["Gms", "Att", "Avg"], ["Utk", "Šut", "Pro"], ["Utk", "Šut", "Pro"], ["Gms", "Att", "Avg"], ["Gms", "Att", "Avg"], ["Utk", "Šut", "Pro"]],
          "tt": [["Utakmica", "Šuteva", "Prosijek"], ["Games", "Attempts", "Average"], ["Utakmica", "Šuteva", "Prosijek"], ["Utakmica", "Šuteva", "Prosek"], ["Games", "Attempts", "Average"], ["Games", "Attempts", "Average"], ["Natprevar", "Šutevi", "Prosek"]],
          "p": ["x.utk", "x.sknp", "x.sknpp.toFixed(2)"],
          "bd": [0, 0, 1]
        }
      ]
    },
    {
      "n": ["Ostale napadačke statistike", "Other Offense Stats", "Ostale napadačke statistike", "Ostale napadačke statistike", "Other Offense Stats", "Diğer hücum istatistikleri", "Drugi napadački statistiki"],
      "tb": [
        {
          "n": ["Asistencije", "Assists", "Asistencije", "Asistencije", "Assists", "Asist", "Asistencii"],
          "s": "-astp",
          "max": 50,
          "mn": "x.sutd>0",
          "tp": 1,
          "h": [["Utk", "Ast", "Pro"], ["Gms", "Ast", "Avg"], ["Utk", "Ast", "Pro"], ["Utk", "Ast", "Pro"], ["Gms", "Ast", "Avg"], ["Gms", "Ast", "Avg"], ["Utk", "Ast", "Pro"]],
          "tt": [["Utakmica", "Asistencija", "Prosijek"], ["Games", "Assists", "Average"], ["Utakmica", "Asistencija", "Prosijek"], ["Utakmica", "Asistencija", "Procenat"], ["Games", "Assists", "Average"], ["Games", "Assists", "Average"], ["Natprevar", "Asistencii", "Prosek"]],
          "p": ["x.utk", "x.ast", "x.astp.toFixed(2)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Izgubljene lopte", "Turnovers", "Izgubljene lopte", "Izgubljene lopte", "Turnovers", "Top kaybı", "Izgubeni topki"],
          "s": "tehp",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Izg", "Pro"], ["Gms", "Trn", "Avg"], ["Utk", "Izg", "Pro"], ["Utk", "Izg", "Pro"], ["Gms", "Trn", "Avg"], ["Gms", "TK", "Avg"], ["Utk", "Izg", "Pro"]],
          "tt": [["Utakmica", "Izgubljenih", "Prosijek"], ["Games", "Turnovers", "Average"], ["Utakmica", "Izgubljenih", "Prosijek"], ["Utakmica", "Izgubljenih", "Prosek"], ["Games", "Turnovers", "Average"], ["Games", "Top kaybı", "Average"], ["Natprevar", "Izgubeni", "Prosek"]],
          "p": ["x.utk", "x.teh", "x.tehp.toFixed(2)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Izborena isključenja", "2m Suspensions Received", "Izborena isključenja", "Izborena isključenja", "2m Suspensions Received", "2 dakika kazandırma", "Dobieni isklučenija (2m)"],
          "s": "-iz2",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "I2m", "Pro"], ["Gms", "SRC", "Avg"], ["Utk", "I2m", "Pro"], ["Utk", "I2m", "Pro"], ["Gms", "2dk", "Avg"], ["Gms", "SRC", "Avg"], ["Utk", "I2m", "Pro"]],
          "tt": [["Utakmica", "Izborenih isključenja", "Prosijek"], ["Games", "Suspensions Received", "Average"], ["Utakmica", "Izborenih isključenja", "Prosijek"], ["Utakmica", "Izborenih isključenja", "Prosek"], ["Games", "Suspensions Received", "Average"], ["Games", "2 dakika kazandırma", "Average"], ["Natprevar", "Dobieni isklučenija", "Prosek"]],
          "p": ["x.utk", "x.iz2", "x.iz2p.toFixed(2)"],
          "bd": [0, 0, 1]
        }
      ]
    },
    {
      "n": ["Ostale obrambene statistike", "Other Defense Stats", "Ostale obrambene statistike", "Ostale odbrambene statistike", "Other Defense Stats", "Diğer savunma istatistikleri", "Drugi odbrambeni statistiki"],
      "tb": [
        {
          "n": ["Osvojene lopte", "Steals", "Osvojene lopte", "Osvojene lopte", "Steals", "Top çalma", "Odzemeni topki"],
          "s": "-osvp",
          "max": 50,
          "mn": "x.sutd>0",
          "tp": 1,
          "h": [["Utk", "Osv", "Pro"], ["Gms", "Stl", "Avg"], ["Utk", "Osv", "Pro"], ["Utk", "Osv", "Pro"], ["Gms", "Stl", "Avg"], ["Gms", "TC", "Avg"], ["Utk", "Osv", "Pro"]],
          "tt": [["Utakmica", "Osvojenih", "Prosijek"], ["Games", "Steals", "Average"], ["Utakmica", "Osvojenih", "Prosijek"], ["Utakmica", "Osvojenih", "Prosek"], ["Games", "Steals", "Average"], ["Games", "Top çalma", "Average"], ["Natprevar", "Odzemeni", "Prosek"]],
          "p": ["x.utk", "x.osv", "x.osvp.toFixed(2)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["2m isključenja", "2m Suspensions", "2m isključenja", "2m isključenja", "2m Suspensions", "2 dakika alma", "2m isklučenija"],
          "s": "iskp",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "2m", "Pro"], ["Gms", "2m", "Avg"], ["Utk", "2m", "Pro"], ["Utk", "2m", "Pro"], ["Gms", "2m", "Avg"], ["Gms", "2dk", "Avg"], ["Utk", "2m", "Pro"]],
          "tt": [["Utakmica", "2m isključenja", "Prosijek"], ["Games", "2m Suspensions", "Average"], ["Utakmica", "2m isključenja", "Prosijek"], ["Utakmica", "2m isključenja", "Prosek"], ["Games", "2m Suspensions", "Average"], ["Games", "2 dakika alma", "Average"], ["Natprevar", "2m isklučenija", "Prosek"]],
          "p": ["x.utk", "x.isk", "x.iskp.toFixed(2)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Skrivljeni sedmerci", "7m commited", "Skrivljeni sedmerci", "Skrivljeni sedmerci", "7m commited", "7 metre yapma", "Napraveni 7m"],
          "s": "sk7",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Sk7", "Pro"], ["Gms", "7C", "Avg"], ["Utk", "Sk7", "Pro"], ["Utk", "Sk7", "Pro"], ["Gms", "7C", "Avg"], ["Gms", "7C", "Avg"], ["Utk", "Sk7", "Pro"]],
          "tt": [["Utakmica", "Skrivljenih sedmeraca", "Prosijek"], ["Games", "7m commited", "Average"], ["Utakmica", "Skrivljenih sedmeraca", "Prosijek"], ["Utakmica", "Skrivljenih sedmeraca", "Prosek"], ["Games", "7m commited", "Average"], ["Games", "7m commited", "Average"], ["Natprevar", "Napraveni 7m", "Prosek"]],
          "p": ["x.utk", "x.sk7", "x.sk7p.toFixed(2)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Žuti kartoni", "Yellow Cards", "Žuti kartoni", "Žuti kartoni", "Yellow Cards", "Yellow Cards", "Žolti kartoni"],
          "s": "zut",
          "max": 50,
          "mn": "x.sutd>0",
          "tp": 1,
          "h": [["Utk", "ŽK", "Pro"], ["Gms", "YC", "Avg"], ["Utk", "ŽK", "Pro"], ["Utk", "ŽK", "Pro"], ["Gms", "YC", "Avg"], ["Gms", "YC", "Avg"], ["Utk", "ŽK", "Pro"]],
          "tt": [["Utakmica", "Žutih kartona", "Prosijek"], ["Games", "Yellow Cards", "Average"], ["Utakmica", "Žutih kartona", "Prosijek"], ["Utakmica", "Žutih kartona", "Prosek"], ["Games", "Yellow Cards", "Average"], ["Games", "Yellow Cards", "Average"], ["Natprevar", "Žolti kartoni", "Prosek"]],
          "p": ["x.utk", "x.zut", "x.zutp.toFixed(2)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Crveni kartoni", "Red cards", "Crveni kartoni", "Crveni kartoni", "Red cards", "Red cards", "Crveni kartoni"],
          "s": "crv",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "CK", "Pro"], ["Gms", "RC", "Avg"], ["Utk", "CK", "Pro"], ["Utk", "CK", "Pro"], ["Gms", "RC", "Avg"], ["Gms", "RC", "Avg"], ["Utk", "CK", "Pro"]],
          "tt": [["Utakmica", "Crvenih kartona", "Prosijek"], ["Games", "Red cards", "Average"], ["Utakmica", "Crvenih kartona", "Prosijek"], ["Utakmica", "Crvenih kartona", "Prosek"], ["Games", "Red cards", "Average"], ["Games", "Red cards", "Average"], ["Natprevar", "Crveni kartoni", "Prosek"]],
          "p": ["x.utk", "x.crv", "x.crvp.toFixed(2)"],
          "bd": [0, 0, 1]
        }
      ]
    }
  ]
}

,
{
  "n": ["Obrane ekipa", "Teams defense", "Obrane ekipa", "Odbrane ekipa", "Teams defense", "Takım savunma", "Odbrana na timovi"],
  "k": [
    {
      "n": ["Obrane i primljeni golovi", "Saves and Goals Received", "Obrane i primljeni golovi", "Odbrane i primljeni golovi", "Saves and Goals Received", "Kurtarışlar ve goller", "Odbrani i primeni golovi"],
      "tb": [
        {
          "n": ["Postotak obrana golmana", "Goalkeeper Saves Percentage", "Postotak obrana golmana", "Procenat odbrana golmana", "Goalkeeper Saves Percentage", "Kaleci kurtarış yüzdesi", "Procent na odbrani na golmanot"],
          "s": "-opt",
          "max": 50,
          "mn": "x.sutd>0",
          "tp": 1,
          "h": [["Utk", "O/Š", "%"], ["Gms", "S/A", "%"], ["Utk", "O/Š", "%"], ["Utk", "O/Š", "%"], ["Gms", "S/A", "%"], ["Gms", "S/A", "%"], ["Utk", "O/Š", "%"]],
          "tt": [["Utakmica", "Obrana/Šuteva", "Postotak"], ["Games", "Saves/Attempts", "Percentage"], ["Utakmica", "Obrana/Šuteva", "Postotak"], ["Utakmica", "Odbrana/Šuteva", "Procenat"], ["Games", "Saves/Attempts", "Percentage"], ["Games", "Saves/Attempts", "Percentage"], ["Natprevar", "Odbrani/Šutevi", "Procent"]],
          "p": ["x.utk", "x.obrd+\"/\"+x.obrp", "x.opt.toFixed(1)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Prosijek obrana", "Saves Average", "Prosijek obrana", "Prosek odbrana", "Saves Average", "Kurtarış ortalaması", "Prosek odbrani"],
          "s": "-op",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Obr", "Pro"], ["Gms", "Sav", "Avg"], ["Utk", "Obr", "Pro"], ["Utk", "Odb", "Pro"], ["Gms", "Sav", "Avg"], ["Gms", "Sav", "Avg"], ["Utk", "Obr", "Pro"]],
          "tt": [["Utakmica", "Obrana", "Prosijek"], ["Games", "Saves", "Average"], ["Utakmica", "Obrana", "Prosijek"], ["Utakmica", "Odbrana", "Prosek"], ["Games", "Saves", "Average"], ["Games", "Saves", "Average"], ["Natprevar", "Odbrani", "Prosek"]],
          "p": ["x.utk", "x.obrd", "x.op.toFixed(2)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Dozvoljeni šutevi", "Shot Attempts Allowed", "Dozvoljeni šutevi", "Dozvoljeni šutevi", "Shot Attempts Allowed", "Kalesine yapılan atışlar", "Dozvoleni šutevi"],
          "s": "obrpp",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Šut", "Pro"], ["Gms", "Att", "Avg"], ["Utk", "Šut", "Pro"], ["Utk", "Šut", "Pro"], ["Gms", "Att", "Avg"], ["Gms", "Att", "Avg"], ["Utk", "Šut", "Pro"]],
          "tt": [["Utakmica", "Šuteva", "Prosijek"], ["Games", "Attempts", "Average"], ["Utakmica", "Šuteva", "Prosijek"], ["Utakmica", "Šuteva", "Prosek"], ["Games", "Attempts", "Average"], ["Games", "Attempts", "Average"], ["Natprevar", "Šutevi", "Prosek"]],
          "p": ["x.utk", "x.obrp", "x.obrpp.toFixed(2)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Primljeni golovi", "Goals Received", "Primljeni golovi", "Primljeni golovi", "Goals Received", "Yediği gol", "Primeni golovi"],
          "s": "primp",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Gol", "Pro"], ["Gms", "Goals", "Avg"], ["Utk", "Gol", "Pro"], ["Utk", "Gol", "Pro"], ["Gms", "Goals", "Avg"], ["Gms", "Goals", "Avg"], ["Utk", "Gol", "Pro"]],
          "tt": [["Utakmica", "Golova", "Prosijek"], ["Games", "Goals", "Average"], ["Utakmica", "Golova", "Prosijek"], ["Utakmica", "Golova", "Prosek"], ["Games", "Goals", "Average"], ["Games", "Goals", "Average"], ["Natprevar", "Golovi", "Prosek"]],
          "p": ["x.utk", "x.prim", "x.primp.toFixed(2)"],
          "bd": [0, 0, 1]
        }
      ]
    },
    {
      "n": ["Obrana krilo", "Defense Wing", "Obrana krilo", "Odbrana krilo", "Defense Wing", "Kanattan savunma", "Odbrana krilo"],
      "tb": [
        {
          "n": ["Postotak obrana golmana", "Goalkeeper Saves Percentage", "Postotak obrana golmana", "Procenat odbrana golmana", "Goalkeeper Saves Percentage", "Kaleci kurtarış yüzdesi", "Procent na odbrani na golmanot"],
          "s": "-optk",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "O/Š", "%"], ["Gms", "S/A", "%"], ["Utk", "O/Š", "%"], ["Utk", "O/Š", "%"], ["Gms", "S/A", "%"], ["Gms", "S/A", "%"], ["Utk", "O/Š", "%"]],
          "tt": [["Utakmica", "Obrana/Šuteva", "Postotak"], ["Games", "Saves/Attempts", "Percentage"], ["Utakmica", "Obrana/Šuteva", "Postotak"], ["Utakmica", "Odbrana/Šuteva", "Procenat"], ["Games", "Saves/Attempts", "Percentage"], ["Games", "Saves/Attempts", "Percentage"], ["Natprevar", "Odbrani/Šutevi", "Procent"]],
          "p": ["x.utk", "x.okd+\"/\"+x.okp", "x.optk.toFixed(1)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Prosijek obrana", "Saves Average", "Prosijek obrana", "Prosek odbrana", "Saves Average", "Kurtarış ortalaması", "Prosek odbrani"],
          "s": "-opk",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Obr", "Pro"], ["Gms", "Sav", "Avg"], ["Utk", "Obr", "Pro"], ["Utk", "Odb", "Pro"], ["Gms", "Sav", "Avg"], ["Gms", "Sav", "Avg"], ["Utk", "Obr", "Pro"]],
          "tt": [["Utakmica", "Obrana", "Prosijek"], ["Games", "Saves", "Average"], ["Utakmica", "Obrana", "Prosijek"], ["Utakmica", "Odbrana", "Prosek"], ["Games", "Saves", "Average"], ["Games", "Saves", "Average"], ["Natprevar", "Odbrani", "Prosek"]],
          "p": ["x.utk", "x.okd", "x.opk.toFixed(2)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Dozvoljeni šutevi", "Shot Attempts Allowed", "Dozvoljeni šutevi", "Dozvoljeni šutevi", "Shot Attempts Allowed", "Kalesine yapılan atışlar", "Dozvoleni šutevi"],
          "s": "okpp",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Šut", "Pro"], ["Gms", "Att", "Avg"], ["Utk", "Šut", "Pro"], ["Utk", "Šut", "Pro"], ["Gms", "Att", "Avg"], ["Gms", "Att", "Avg"], ["Utk", "Šut", "Pro"]],
          "tt": [["Utakmica", "Šuteva", "Prosijek"], ["Games", "Attempts", "Average"], ["Utakmica", "Šuteva", "Prosijek"], ["Utakmica", "Šuteva", "Prosek"], ["Games", "Attempts", "Average"], ["Games", "Attempts", "Average"], ["Natprevar", "Šutevi", "Prosek"]],
          "p": ["x.utk", "x.okp", "x.okpp.toFixed(2)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Primljeni golovi", "Goals Received", "Primljeni golovi", "Primljeni golovi", "Goals Received", "Yediği gol", "Primeni golovi"],
          "s": "primkp",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Gol", "Pro"], ["Gms", "Goals", "Avg"], ["Utk", "Gol", "Pro"], ["Utk", "Gol", "Pro"], ["Gms", "Goals", "Avg"], ["Gms", "Goals", "Avg"], ["Utk", "Gol", "Pro"]],
          "tt": [["Utakmica", "Golova", "Prosijek"], ["Games", "Goals", "Average"], ["Utakmica", "Golova", "Prosijek"], ["Utakmica", "Golova", "Prosek"], ["Games", "Goals", "Average"], ["Games", "Goals", "Average"], ["Natprevar", "Golovi", "Prosek"]],
          "p": ["x.utk", "x.primk", "x.primkp.toFixed(2)"],
          "bd": [0, 0, 1]
        }
      ]
    },
    {
      "n": ["Obrana sedmerci", "Defense 7m", "Obrana sedmerci", "Odbrana sedmerci", "Defense 7m", "7m savunma", "Odbrana 7m"],
      "tb": [
        {
          "n": ["Postotak obrana golmana", "Goalkeeper Saves Percentage", "Postotak obrana golmana", "Procenat odbrana golmana", "Goalkeeper Saves Percentage", "Kaleci kurtarış yüzdesi", "Procent na odbrani na golmanot"],
          "s": "-opt7",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "O/Š", "%"], ["Gms", "S/A", "%"], ["Utk", "O/Š", "%"], ["Utk", "O/Š", "%"], ["Gms", "S/A", "%"], ["Gms", "S/A", "%"], ["Utk", "O/Š", "%"]],
          "tt": [["Utakmica", "Obrana/Šuteva", "Postotak"], ["Games", "Saves/Attempts", "Percentage"], ["Utakmica", "Obrana/Šuteva", "Postotak"], ["Utakmica", "Odbrana/Šuteva", "Procenat"], ["Games", "Saves/Attempts", "Percentage"], ["Games", "Saves/Attempts", "Percentage"], ["Natprevar", "Odbrani/Šutevi", "Procent"]],
          "p": ["x.utk", "x.o7d+\"/\"+x.o7p", "x.opt7.toFixed(1)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Prosijek obrana", "Saves Average", "Prosijek obrana", "Prosek odbrana", "Saves Average", "Kurtarış ortalaması", "Prosek odbrani"],
          "s": "-op7",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Obr", "Pro"], ["Gms", "Sav", "Avg"], ["Utk", "Obr", "Pro"], ["Utk", "Odb", "Pro"], ["Gms", "Sav", "Avg"], ["Gms", "Sav", "Avg"], ["Utk", "Obr", "Pro"]],
          "tt": [["Utakmica", "Obrana", "Prosijek"], ["Games", "Saves", "Average"], ["Utakmica", "Obrana", "Prosijek"], ["Utakmica", "Odbrana", "Prosek"], ["Games", "Saves", "Average"], ["Games", "Saves", "Average"], ["Natprevar", "Odbrani", "Prosek"]],
          "p": ["x.utk", "x.o7d", "x.op7.toFixed(2)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Dozvoljeni šutevi", "Shot Attempts Allowed", "Dozvoljeni šutevi", "Dozvoljeni šutevi", "Shot Attempts Allowed", "Kalesine yapılan atışlar", "Dozvoleni šutevi"],
          "s": "o7pp",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Šut", "Pro"], ["Gms", "Att", "Avg"], ["Utk", "Šut", "Pro"], ["Utk", "Šut", "Pro"], ["Gms", "Att", "Avg"], ["Gms", "Att", "Avg"], ["Utk", "Šut", "Pro"]],
          "tt": [["Utakmica", "Šuteva", "Prosijek"], ["Games", "Attempts", "Average"], ["Utakmica", "Šuteva", "Prosijek"], ["Utakmica", "Šuteva", "Prosek"], ["Games", "Attempts", "Average"], ["Games", "Attempts", "Average"], ["Natprevar", "Šutevi", "Prosek"]],
          "p": ["x.utk", "x.o7p", "x.o7pp.toFixed(2)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Primljeni golovi", "Goals Received", "Primljeni golovi", "Primljeni golovi", "Goals Received", "Yediği gol", "Primeni golovi"],
          "s": "prim7p",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Gol", "Pro"], ["Gms", "Goals", "Avg"], ["Utk", "Gol", "Pro"], ["Utk", "Gol", "Pro"], ["Gms", "Goals", "Avg"], ["Gms", "Goals", "Avg"], ["Utk", "Gol", "Pro"]],
          "tt": [["Utakmica", "Golova", "Prosijek"], ["Games", "Goals", "Average"], ["Utakmica", "Golova", "Prosijek"], ["Utakmica", "Golova", "Prosek"], ["Games", "Goals", "Average"], ["Games", "Goals", "Average"], ["Natprevar", "Golovi", "Prosek"]],
          "p": ["x.utk", "x.prim7", "x.prim7p.toFixed(2)"],
          "bd": [0, 0, 1]
        }
      ]
    },
    {
      "n": ["Obrana izvana (9m)", "Defense 9m", "Obrana izvana (9m)", "Odbrana spolja (9m)", "Defense 9m", "9m savunma", "Odbrana 9m"],
      "tb": [
        {
          "n": ["Postotak obrana golmana", "Goalkeeper Saves Percentage", "Postotak obrana golmana", "Procenat odbrana golmana", "Goalkeeper Saves Percentage", "Kaleci kurtarış yüzdesi", "Procent na odbrani na golmanot"],
          "s": "-opt9",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "O/Š", "%"], ["Gms", "S/A", "%"], ["Utk", "O/Š", "%"], ["Utk", "O/Š", "%"], ["Gms", "S/A", "%"], ["Gms", "S/A", "%"], ["Utk", "O/Š", "%"]],
          "tt": [["Utakmica", "Obrana/Šuteva", "Postotak"], ["Games", "Saves/Attempts", "Percentage"], ["Utakmica", "Obrana/Šuteva", "Postotak"], ["Utakmica", "Odbrana/Šuteva", "Procenat"], ["Games", "Saves/Attempts", "Percentage"], ["Games", "Saves/Attempts", "Percentage"], ["Natprevar", "Odbrani/Šutevi", "Procent"]],
          "p": ["x.utk", "x.o9d+\"/\"+x.o9p", "x.opt9.toFixed(1)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Prosijek obrana", "Saves Average", "Prosijek obrana", "Prosek odbrana", "Saves Average", "Kurtarış ortalaması", "Prosek odbrani"],
          "s": "-op9",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Obr", "Pro"], ["Gms", "Sav", "Avg"], ["Utk", "Obr", "Pro"], ["Utk", "Odb", "Pro"], ["Gms", "Sav", "Avg"], ["Gms", "Sav", "Avg"], ["Utk", "Obr", "Pro"]],
          "tt": [["Utakmica", "Obrana", "Prosijek"], ["Games", "Saves", "Average"], ["Utakmica", "Obrana", "Prosijek"], ["Utakmica", "Odbrana", "Prosek"], ["Games", "Saves", "Average"], ["Games", "Saves", "Average"], ["Natprevar", "Odbrani", "Prosek"]],
          "p": ["x.utk", "x.o9d", "x.op9.toFixed(2)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Dozvoljeni šutevi", "Shot Attempts Allowed", "Dozvoljeni šutevi", "Dozvoljeni šutevi", "Shot Attempts Allowed", "Kalesine yapılan atışlar", "Dozvoleni šutevi"],
          "s": "o9pp",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Šut", "Pro"], ["Gms", "Att", "Avg"], ["Utk", "Šut", "Pro"], ["Utk", "Šut", "Pro"], ["Gms", "Att", "Avg"], ["Gms", "Att", "Avg"], ["Utk", "Šut", "Pro"]],
          "tt": [["Utakmica", "Šuteva", "Prosijek"], ["Games", "Attempts", "Average"], ["Utakmica", "Šuteva", "Prosijek"], ["Utakmica", "Šuteva", "Prosek"], ["Games", "Attempts", "Average"], ["Games", "Attempts", "Average"], ["Natprevar", "Šutevi", "Prosek"]],
          "p": ["x.utk", "x.o9p", "x.o9pp.toFixed(2)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Primljeni golovi", "Goals Received", "Primljeni golovi", "Primljeni golovi", "Goals Received", "Yediği gol", "Primeni golovi"],
          "s": "prim9p",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Gol", "Pro"], ["Gms", "Goals", "Avg"], ["Utk", "Gol", "Pro"], ["Utk", "Gol", "Pro"], ["Gms", "Goals", "Avg"], ["Gms", "Goals", "Avg"], ["Utk", "Gol", "Pro"]],
          "tt": [["Utakmica", "Golova", "Prosijek"], ["Games", "Goals", "Average"], ["Utakmica", "Golova", "Prosijek"], ["Utakmica", "Golova", "Prosek"], ["Games", "Goals", "Average"], ["Games", "Goals", "Average"], ["Natprevar", "Golovi", "Prosek"]],
          "p": ["x.utk", "x.prim9", "x.prim9p.toFixed(2)"],
          "bd": [0, 0, 1]
        }
      ]
    },
    {
      "n": ["Obrana crta (6m)", "Defense 6m", "Obrana crta (6m)", "Odbrana crta (6m)", "Defense 6m", "6m savunma", "Odbrana 6m"],
      "tb": [
        {
          "n": ["Postotak obrana golmana", "Goalkeeper Saves Percentage", "Postotak obrana golmana", "Procenat odbrana golmana", "Goalkeeper Saves Percentage", "Kaleci kurtarış yüzdesi", "Procent na odbrani na golmanot"],
          "s": "-opt6",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "O/Š", "%"], ["Gms", "S/A", "%"], ["Utk", "O/Š", "%"], ["Utk", "O/Š", "%"], ["Gms", "S/A", "%"], ["Gms", "S/A", "%"], ["Utk", "O/Š", "%"]],
          "tt": [["Utakmica", "Obrana/Šuteva", "Postotak"], ["Games", "Saves/Attempts", "Percentage"], ["Utakmica", "Obrana/Šuteva", "Postotak"], ["Utakmica", "Odbrana/Šuteva", "Procenat"], ["Games", "Saves/Attempts", "Percentage"], ["Games", "Saves/Attempts", "Percentage"], ["Natprevar", "Odbrani/Šutevi", "Procent"]],
          "p": ["x.utk", "x.o6d+\"/\"+x.o6p", "x.opt6.toFixed(1)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Prosijek obrana", "Saves Average", "Prosijek obrana", "Prosek odbrana", "Saves Average", "Kurtarış ortalaması", "Prosek odbrani"],
          "s": "-op6",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Obr", "Pro"], ["Gms", "Sav", "Avg"], ["Utk", "Obr", "Pro"], ["Utk", "Odb", "Pro"], ["Gms", "Sav", "Avg"], ["Gms", "Sav", "Avg"], ["Utk", "Obr", "Pro"]],
          "tt": [["Utakmica", "Obrana", "Prosijek"], ["Games", "Saves", "Average"], ["Utakmica", "Obrana", "Prosijek"], ["Utakmica", "Odbrana", "Prosek"], ["Games", "Saves", "Average"], ["Games", "Saves", "Average"], ["Natprevar", "Odbrani", "Prosek"]],
          "p": ["x.utk", "x.o6d", "x.op6.toFixed(2)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Dozvoljeni šutevi", "Shot Attempts Allowed", "Dozvoljeni šutevi", "Dozvoljeni šutevi", "Shot Attempts Allowed", "Kalesine yapılan atışlar", "Dozvoleni šutevi"],
          "s": "o6pp",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Šut", "Pro"], ["Gms", "Att", "Avg"], ["Utk", "Šut", "Pro"], ["Utk", "Šut", "Pro"], ["Gms", "Att", "Avg"], ["Gms", "Att", "Avg"], ["Utk", "Šut", "Pro"]],
          "tt": [["Utakmica", "Šuteva", "Prosijek"], ["Games", "Attempts", "Average"], ["Utakmica", "Šuteva", "Prosijek"], ["Utakmica", "Šuteva", "Prosek"], ["Games", "Attempts", "Average"], ["Games", "Attempts", "Average"], ["Natprevar", "Šutevi", "Prosek"]],
          "p": ["x.utk", "x.o6p", "x.o6pp.toFixed(2)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Primljeni golovi", "Goals Received", "Primljeni golovi", "Primljeni golovi", "Goals Received", "Yediği gol", "Primeni golovi"],
          "s": "prim6p",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Gol", "Pro"], ["Gms", "Goals", "Avg"], ["Utk", "Gol", "Pro"], ["Utk", "Gol", "Pro"], ["Gms", "Goals", "Avg"], ["Gms", "Goals", "Avg"], ["Utk", "Gol", "Pro"]],
          "tt": [["Utakmica", "Golova", "Prosijek"], ["Games", "Goals", "Average"], ["Utakmica", "Golova", "Prosijek"], ["Utakmica", "Golova", "Prosek"], ["Games", "Goals", "Average"], ["Games", "Goals", "Average"], ["Natprevar", "Golovi", "Prosek"]],
          "p": ["x.utk", "x.prim6", "x.prim6p.toFixed(2)"],
          "bd": [0, 0, 1]
        }
      ]
    },
    {
      "n": ["Obrana prodor", "Defense Breakthrough", "Obrana prodor", "Odbrana prodor", "Defense Breakthrough", "Araya girme savunma", "Odbrana prodor"],
      "tb": [
        {
          "n": ["Postotak obrana golmana", "Goalkeeper Saves Percentage", "Postotak obrana golmana", "Procenat odbrana golmana", "Goalkeeper Saves Percentage", "Kaleci kurtarış yüzdesi", "Procent na odbrani na golmanot"],
          "s": "-optp",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "O/Š", "%"], ["Gms", "S/A", "%"], ["Utk", "O/Š", "%"], ["Utk", "O/Š", "%"], ["Gms", "S/A", "%"], ["Gms", "S/A", "%"], ["Utk", "O/Š", "%"]],
          "tt": [["Utakmica", "Obrana/Šuteva", "Postotak"], ["Games", "Saves/Attempts", "Percentage"], ["Utakmica", "Obrana/Šuteva", "Postotak"], ["Utakmica", "Odbrana/Šuteva", "Procenat"], ["Games", "Saves/Attempts", "Percentage"], ["Games", "Saves/Attempts", "Percentage"], ["Natprevar", "Odbrani/Šutevi", "Procent"]],
          "p": ["x.utk", "x.opd+\"/\"+x.opp", "x.optp.toFixed(1)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Prosijek obrana", "Saves Average", "Prosijek obrana", "Prosek odbrana", "Saves Average", "Kurtarış ortalaması", "Prosek odbrani"],
          "s": "-oppp",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Obr", "Pro"], ["Gms", "Sav", "Avg"], ["Utk", "Obr", "Pro"], ["Utk", "Odb", "Pro"], ["Gms", "Sav", "Avg"], ["Gms", "Sav", "Avg"], ["Utk", "Obr", "Pro"]],
          "tt": [["Utakmica", "Obrana", "Prosijek"], ["Games", "Saves", "Average"], ["Utakmica", "Obrana", "Prosijek"], ["Utakmica", "Odbrana", "Prosek"], ["Games", "Saves", "Average"], ["Games", "Saves", "Average"], ["Natprevar", "Odbrani", "Prosek"]],
          "p": ["x.utk", "x.opd", "x.oppp.toFixed(2)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Dozvoljeni šutevi", "Shot Attempts Allowed", "Dozvoljeni šutevi", "Dozvoljeni šutevi", "Shot Attempts Allowed", "Kalesine yapılan atışlar", "Dozvoleni šutevi"],
          "s": "proppp",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Šut", "Pro"], ["Gms", "Att", "Avg"], ["Utk", "Šut", "Pro"], ["Utk", "Šut", "Pro"], ["Gms", "Att", "Avg"], ["Gms", "Att", "Avg"], ["Utk", "Šut", "Pro"]],
          "tt": [["Utakmica", "Šuteva", "Prosijek"], ["Games", "Attempts", "Average"], ["Utakmica", "Šuteva", "Prosijek"], ["Utakmica", "Šuteva", "Prosek"], ["Games", "Attempts", "Average"], ["Games", "Attempts", "Average"], ["Natprevar", "Šutevi", "Prosek"]],
          "p": ["x.utk", "x.opp", "x.proppp.toFixed(2)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Primljeni golovi", "Goals Received", "Primljeni golovi", "Primljeni golovi", "Goals Received", "Yediği gol", "Primeni golovi"],
          "s": "primppk",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Gol", "Pro"], ["Gms", "Goals", "Avg"], ["Utk", "Gol", "Pro"], ["Utk", "Gol", "Pro"], ["Gms", "Goals", "Avg"], ["Gms", "Goals", "Avg"], ["Utk", "Gol", "Pro"]],
          "tt": [["Utakmica", "Golova", "Prosijek"], ["Games", "Goals", "Average"], ["Utakmica", "Golova", "Prosijek"], ["Utakmica", "Golova", "Prosek"], ["Games", "Goals", "Average"], ["Games", "Goals", "Average"], ["Natprevar", "Golovi", "Prosek"]],
          "p": ["x.utk", "x.primpk", "x.primppk.toFixed(2)"],
          "bd": [0, 0, 1]
        }
      ]
    },
    {
      "n": ["Obrana kontre", "Defense Fastbreak", "Obrana kontre", "Odbrana kontre", "Defense Fastbreak", "Hızlı hücum savunma", "Odbrana kontra"],
      "tb": [
        {
          "n": ["Postotak obrana golmana", "Goalkeeper Saves Percentage", "Postotak obrana golmana", "Procenat odbrana golmana", "Goalkeeper Saves Percentage", "Kaleci kurtarış yüzdesi", "Procent na odbrani na golmanot"],
          "s": "-optkn",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "O/Š", "%"], ["Gms", "S/A", "%"], ["Utk", "O/Š", "%"], ["Utk", "O/Š", "%"], ["Gms", "S/A", "%"], ["Gms", "S/A", "%"], ["Utk", "O/Š", "%"]],
          "tt": [["Utakmica", "Obrana/Šuteva", "Postotak"], ["Games", "Saves/Attempts", "Percentage"], ["Utakmica", "Obrana/Šuteva", "Postotak"], ["Utakmica", "Odbrana/Šuteva", "Procenat"], ["Games", "Saves/Attempts", "Percentage"], ["Games", "Saves/Attempts", "Percentage"], ["Natprevar", "Odbrani/Šutevi", "Procent"]],
          "p": ["x.utk", "x.oknd+\"/\"+x.oknp", "x.optkn.toFixed(1)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Prosijek obrana", "Saves Average", "Prosijek obrana", "Prosek odbrana", "Saves Average", "Kurtarış ortalaması", "Prosek odbrani"],
          "s": "-opkn",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Obr", "Pro"], ["Gms", "Sav", "Avg"], ["Utk", "Obr", "Pro"], ["Utk", "Odb", "Pro"], ["Gms", "Sav", "Avg"], ["Gms", "Sav", "Avg"], ["Utk", "Obr", "Pro"]],
          "tt": [["Utakmica", "Obrana", "Prosijek"], ["Games", "Saves", "Average"], ["Utakmica", "Obrana", "Prosijek"], ["Utakmica", "Odbrana", "Prosek"], ["Games", "Saves", "Average"], ["Games", "Saves", "Average"], ["Natprevar", "Odbrani", "Prosek"]],
          "p": ["x.utk", "x.oknd", "x.opkn.toFixed(2)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Dozvoljeni šutevi", "Shot Attempts Allowed", "Dozvoljeni šutevi", "Dozvoljeni šutevi", "Shot Attempts Allowed", "Kalesine yapılan atışlar", "Dozvoleni šutevi"],
          "s": "oknpp",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Šut", "Pro"], ["Gms", "Att", "Avg"], ["Utk", "Šut", "Pro"], ["Utk", "Šut", "Pro"], ["Gms", "Att", "Avg"], ["Gms", "Att", "Avg"], ["Utk", "Šut", "Pro"]],
          "tt": [["Utakmica", "Šuteva", "Prosijek"], ["Games", "Attempts", "Average"], ["Utakmica", "Šuteva", "Prosijek"], ["Utakmica", "Šuteva", "Prosek"], ["Games", "Attempts", "Average"], ["Games", "Attempts", "Average"], ["Natprevar", "Šutevi", "Prosek"]],
          "p": ["x.utk", "x.oknp", "x.oknpp.toFixed(2)"],
          "bd": [0, 0, 1]
        },
        {
          "n": ["Primljeni golovi", "Goals Received", "Primljeni golovi", "Primljeni golovi", "Goals Received", "Yediği gol", "Primeni golovi"],
          "s": "primknp",
          "max": 50,
          "mn": "x.sutd>0",
          "mnz": "",
          "tp": 1,
          "h": [["Utk", "Gol", "Pro"], ["Gms", "Goals", "Avg"], ["Utk", "Gol", "Pro"], ["Utk", "Gol", "Pro"], ["Gms", "Goals", "Avg"], ["Gms", "Goals", "Avg"], ["Utk", "Gol", "Pro"]],
          "tt": [["Utakmica", "Golova", "Prosijek"], ["Games", "Goals", "Average"], ["Utakmica", "Golova", "Prosijek"], ["Utakmica", "Golova", "Prosek"], ["Games", "Goals", "Average"], ["Games", "Goals", "Average"], ["Natprevar", "Golovi", "Prosek"]],
          "p": ["x.utk", "x.primkn", "x.primknp.toFixed(2)"],
          "bd": [0, 0, 1]
        }
      ]
    }
  ]
}

  ];

  var PSZ = [
  {
    "n": ["Igrači golovi", "Player Shooting", "Igrači golovi", "Igrači golovi", "Player Shooting", "Oyuncu şutları", "Igrači golovi"],
    "k": [
      {
        "n": ["Najbolji strijelac", "Best scorer", "Najbolji strijelac", "Najbolji strelac", "Best scorer", "En iyi golcü", "Najdobar strelac"],
        "tb": [
          {
            "n": ["Najviše golova", "Most goals", "Najviše golova", "Najviše golova", "Most goals", "En fazla gol", "Najmnogu golovi"],
            "s": "-sutd",
            "max": 50,
            "mn": "x.sutd>0",
            "tp": 0,
            "h": [["Gol", "Utk", "Pro", "7m"], ["Gls", "Gms", "Avg", "7m"], ["Gol", "Utk", "Pro", "7m"], ["Gol", "Utk", "Pro", "7m"], ["Gls", "Gms", "Avg", "7m"], ["Gls", "Gms", "Avg", "7m"], ["Gol", "Utk", "Pro", "7m"]],
            "tt": [["Golovi", "Utakmice", "Prosijek", "Golovi sedmerac"], ["Goals", "Games", "Average", "7m goals"], ["Golovi", "Utakmice", "Prosijek", "Golovi sedmerac"], ["Golovi", "Utakmice", "Prosek", "Golovi sedmerac"], ["Goals", "Games", "Average", "7m goals"], ["Goals", "Games", "Average", "7m goals"], ["Golovi", "Natprevari", "Prosek", "Golovi 7m"]],
            "p": ["x.sutd", "x.utk+\" (\"+x.utki+\")\"", "x.prg.toFixed(2)", "x.s7d"],
            "bd": [1, 0, 0, 0]
          },
          {
            "n": ["Najbolji prosijek", "Best Average", "Najbolji prosijek", "Najbolji prosek", "Best Average", "En iyi ortalama", "Najdobar prosek"],
            "s": "-prg",
            "max": 50,
            "mn": "x.utk>=Math.round(u/2)",
            "mnz": ["\"Min. utk.: \"+Math.round(u/2)", "\"Min games: \"+Math.round(u/2)", "\"Min. utk.: \"+Math.round(u/2)", "\"Min. utk.: \"+Math.round(u/2)", "\"Min games: \"+Math.round(u/2)", "\"Min. maç: \"+Math.round(u/2)", "\"Min. natprevari: \"+Math.round(u/2)"],
            "tp": 0,
            "h": [["Gol", "Utk", "Pro", "7m"], ["Gls", "Gms", "Avg", "7m"], ["Gol", "Utk", "Pro", "7m"], ["Gol", "Utk", "Pro", "7m"], ["Gls", "Gms", "Avg", "7m"], ["Gls", "Gms", "Avg", "7m"], ["Gol", "Utk", "Pro", "7m"]],
            "tt": [["Golovi", "Utakmice", "Prosijek", "Golovi sedmerac"], ["Goals", "Games", "Average", "7m goals"], ["Golovi", "Utakmice", "Prosijek", "Golovi sedmerac"], ["Golovi", "Utakmice", "Prosek", "Golovi sedmerac"], ["Goals", "Games", "Average", "7m goals"], ["Goals", "Games", "Average", "7m goals"], ["Golovi", "Natprevari", "Prosek", "Golovi 7m"]],
            "p": ["x.sutd", "x.utk+\" (\"+x.utki+\")\"", "x.prg.toFixed(2)", "(x.s7d/x.utk).toFixed(2)"],
            "bd": [0, 0, 1, 0]
          }
        ]
      },
      {
        "n": ["Šut sedmerac", "Shooting 7m", "Šut sedmerac", "Šut sedmerac", "Shooting 7m", "7m şut", "Šut sedmerac"],
        "tb": [
          {
            "n": ["Najbolji postotak šuta", "Best shooting percentage", "Najbolji postotak šuta", "Najbolji procenat šuta", "Best shooting percentage", "En iyi şut yüzdesi", "Najdobar procent na šut"],
            "s": "-ps",
            "max": 50,
            "mn": "x.s7p>=Math.round(u)",
            "mnz": ["\"Min. šuteva: \"+Math.round(u)", "\"Min attempts: \"+Math.round(u)", "\"Min. šuteva: \"+Math.round(u)", "\"Min. šuteva: \"+Math.round(u)", "\"Min attempts: \"+Math.round(u)", "\"Min. atış: \"+Math.round(u)", "\"Min. obidi: \"+Math.round(u)"],
            "tp": 0,
            "h": [["Utk", "Šut", "%", "Pro"], ["Gms", "Sht", "%", "Avg"], ["Utk", "Šut", "%", "Pro"], ["Utk", "Šut", "%", "Pro"], ["Gms", "Sht", "%", "Avg"], ["Gms", "Sht", "%", "Avg"], ["Utk", "Šut", "%", "Pro"]],
            "tt": [["Utakmica", "Šut", "Postotak", "Prosijek"], ["Games", "Shooting", "Percentage", "Average"], ["Utakmica", "Šut", "Postotak", "Prosijek"], ["Utakmica", "Šut", "Procenat", "Prosek"], ["Games", "Shooting", "Percentage", "Average"], ["Games", "Shooting", "Percentage", "Average"], ["Natprevar", "Šut", "Procent", "Prosek"]],
            "p": ["x.utk+\" (\"+x.utki+\")\"", "x.s7d+\"/\"+x.s7p", "Math.round(x.ps)", "(x.s7d/x.utk).toFixed(2)"],
            "bd": [0, 0, 1, 0]
          },
          {
            "n": ["Najveći prosijek golova", "Most goals average", "Najveći prosijek golova", "Najveći prosek golova", "Most goals average", "En yüksek gol ortalaması", "Najgolem prosek golovi"],
            "s": "-pr7",
            "max": 50,
            "mn": "x.s7p>=Math.round(u)",
            "mnz": ["\"Min. šuteva: \"+Math.round(u)", "\"Min attempts: \"+Math.round(u)", "\"Min. šuteva: \"+Math.round(u)", "\"Min. šuteva: \"+Math.round(u)", "\"Min attempts: \"+Math.round(u)", "\"Min. atış: \"+Math.round(u)", "\"Min. obidi: \"+Math.round(u)"],
            "tp": 0,
            "h": [["Utk", "Šut", "%", "Pro"], ["Gms", "Sht", "%", "Avg"], ["Utk", "Šut", "%", "Pro"], ["Utk", "Šut", "%", "Pro"], ["Gms", "Sht", "%", "Avg"], ["Gms", "Sht", "%", "Avg"], ["Utk", "Šut", "%", "Pro"]],
            "tt": [["Utakmica", "Šut", "Postotak", "Prosijek"], ["Games", "Shooting", "Percentage", "Average"], ["Utakmica", "Šut", "Postotak", "Prosijek"], ["Utakmica", "Šut", "Procenat", "Prosek"], ["Games", "Shooting", "Percentage", "Average"], ["Games", "Shooting", "Percentage", "Average"], ["Natprevar", "Šut", "Procent", "Prosek"]],
            "p": ["x.utk+\" (\"+x.utki+\")\"", "x.s7d+\"/\"+x.s7p", "Math.round(x.ps)", "(x.s7d/x.utk).toFixed(2)"],
            "bd": [0, 0, 0, 1]
          },
          {
            "n": ["Najviše golova", "Most goals", "Najviše golova", "Najviše golova", "Most goals", "En fazla gol", "Najmnogu golovi"],
            "s": "-s7d",
            "max": 50,
            "mn": "x.s7p>0",
            "tp": 0,
            "h": [["Utk", "Gol", "Šut", "%", "Pro"], ["Gms", "Gls", "Sht", "%", "Avg"], ["Utk", "Gol", "Šut", "%", "Pro"], ["Utk", "Gol", "Šut", "%", "Pro"], ["Gms", "Gls", "Sht", "%", "Avg"], ["Gms", "Gls", "Sht", "%", "Avg"], ["Utk", "Gol", "Šut", "%", "Pro"]],
            "tt": [["Utakmica", "Golova", "Šut", "Postotak", "Prosijek"], ["Games", "Goals", "Shooting", "Percentage", "Average"], ["Utakmica", "Golova", "Šut", "Postotak", "Prosijek"], ["Utakmica", "Golova", "Šut", "Procenat", "Prosek"], ["Games", "Goals", "Shooting", "Percentage", "Average"], ["Games", "Goals", "Shooting", "Percentage", "Average"], ["Natprevar", "Golovi", "Šut", "Procent", "Prosek"]],
            "p": ["x.utk+\" (\"+x.utki+\")\"", "x.s7d", "x.s7d+\"/\"+x.s7p", "Math.round(x.ps)", "(x.s7d/x.utk).toFixed(2)"],
            "bd": [0, 1, 0, 0, 0]
          },
          {
            "n": ["Najviše šuteva", "Most attempts", "Najviše šuteva", "Najviše šuteva", "Most attempts", "En fazla atış", "Najmnogu šutevi"],
            "s": "-s7p",
            "max": 50,
            "mn": "x.s7p>0",
            "mnz": "",
            "tp": 0,
            "h": [["Utk", "Pok", "Šut", "%", "Pro"], ["Gms", "Att", "Sht", "%", "Avg"], ["Utk", "Pok", "Šut", "%", "Pro"], ["Utk", "Pok", "Šut", "%", "Pro"], ["Gms", "Att", "Sht", "%", "Avg"], ["Gms", "Att", "Sht", "%", "Avg"], ["Utk", "Pokušaji", "Šut", "%", "Pro"]],
            "tt": [["Utakmica", "Pokušaja", "Šut", "Postotak", "Prosijek"], ["Games", "Attempts", "Shooting", "Percentage", "Average"], ["Utakmica", "Pokušaja", "Šut", "Postotak", "Prosijek"], ["Utakmica", "Pokušaja", "Šut", "Procenat", "Prosek"], ["Games", "Attempts", "Shooting", "Percentage", "Average"], ["Games", "Attempts", "Shooting", "Percentage", "Average"], ["Natprevar", "Obidi", "Šut", "Procent", "Prosek"]],
            "p": ["x.utk+\" (\"+x.utki+\")\"", "x.s7p", "x.s7d+\"/\"+x.s7p", "Math.round(x.ps)", "(x.s7d/x.utk).toFixed(2)"],
            "bd": [0, 1, 0, 0, 0]
          }
        ]
      }
    ]
  },
  {
    "n": ["Igrači obrana", "Player Defense", "Igrači obrana", "Igrači odbrana", "Player Defense", "Oyuncu savunma", "Igrači odbrana"],
    "k": [
      {
        "n": ["2m isključenja", "2m Suspensions", "2m isključenja", "2m isključenja", "2m Suspensions", "2 dakika cezası", "2m isklučenja"],
        "tb": [
          {
            "n": ["Najviše isključenja", "Most 2m Suspensions", "Najviše isključenja", "Najviše isključenja", "Most 2m Suspensions", "En fazla 2 dakika cezası", "Najmnogu isključenja"],
            "s": "-isk",
            "max": 50,
            "mn": "x.isk>0",
            "mnz": "",
            "tp": 0,
            "h": [["2m", "Utk", "Pro"], ["2m", "Gms", "Avg"], ["2m", "Utk", "Pro"], ["2m", "Utk", "Pro"], ["2m", "Gms", "Avg"], ["2m", "Gms", "Avg"], ["2m", "Utk", "Pro"]],
            "tt": [["2m isključenja", "Utakmica", "Prosijek"], ["2m Suspensions", "Games", "Average"], ["2m isključenja", "Utakmica", "Prosijek"], ["2m isključenja", "Utakmica", "Prosek"], ["2m Suspensions", "Games", "Average"], ["2m Suspensions", "Games", "Average"], ["2m isključenja", "Natprevar", "Prosek"]],
            "p": ["x.isk", "x.utk+\" (\"+x.utki+\")\"", "x.iskp.toFixed(2)"],
            "bd": [1, 0, 0]
          },
          {
            "n": ["Najbolji prosijek", "Best average", "Najbolji prosijek", "Najbolji prosek", "Best average", "En iyi ortalama", "Najdobar prosek"],
            "s": "-iskp",
            "max": 50,
            "mn": "x.utk>=Math.round(u/2)",
            "mnz": ["\"Min. utakmica: \"+Math.round(u/2)", "\"Min games: \"+Math.round(u/2)", "\"Min. utakmica: \"+Math.round(u/2)", "\"Min. utakmica: \"+Math.round(u/2)", "\"Min games: \"+Math.round(u/2)", "\"Min. maç: \"+Math.round(u/2)", "\"Min. natprevari: \"+Math.round(u/2)"],
            "tp": 0,
            "h": [["2m", "Utk", "Pro"], ["2m", "Gms", "Avg"], ["2m", "Utk", "Pro"], ["2m", "Utk", "Pro"], ["2m", "Gms", "Avg"], ["2m", "Gms", "Avg"], ["2m", "Utk", "Pro"]],
            "tt": [["2m isključenja", "Utakmica", "Prosijek"], ["2m Suspensions", "Games", "Average"], ["2m isključenja", "Utakmica", "Prosijek"], ["2m isključenja", "Utakmica", "Prosek"], ["2m Suspensions", "Games", "Average"], ["2m Suspensions", "Games", "Average"], ["2m isključenja", "Natprevar", "Prosek"]],
            "p": ["x.isk", "x.utk+\" (\"+x.utki+\")\"", "x.iskp.toFixed(2)"],
            "bd": [0, 0, 1]
          }
        ]
      },
      {
        "n": ["Žuti kartoni", "Yellow Cards", "Žuti kartoni", "Žuti kartoni", "Yellow Cards", "Sarı kartlar", "Žolti kartoni"],
        "tb": [
          {
            "n": ["Najviše žutih kartona", "Most Yellow Cards", "Najviše žutih kartona", "Najviše žutih kartona", "Most Yellow Cards", "En fazla sarı kart", "Najmnogu žolti kartoni"],
            "s": "-zut",
            "max": 50,
            "mn": "x.zut>0",
            "mnz": "",
            "tp": 0,
            "h": [["ŽK", "Utk", "Pro"], ["YC", "Gms", "Avg"], ["ŽK", "Utk", "Pro"], ["ŽK", "Utk", "Pro"], ["YC", "Gms", "Avg"], ["YC", "Gms", "Avg"], ["ŽK", "Utk", "Pro"]],
            "tt": [["Žutih kartona", "Utakmica", "Prosijek"], ["Yellow Cards", "Games", "Average"], ["Žutih kartona", "Utakmica", "Prosijek"], ["Žutih kartona", "Utakmica", "Prosek"], ["Yellow Cards", "Games", "Average"], ["Yellow Cards", "Games", "Average"], ["Žolti kartoni", "Natprevar", "Prosek"]],
            "p": ["x.zut", "x.utk+\" (\"+x.utki+\")\"", "x.zutp.toFixed(2)"],
            "bd": [1, 0, 0]
          },
          {
            "n": ["Najbolji prosijek", "Best average", "Najbolji prosijek", "Najbolji prosek", "Best average", "En iyi ortalama", "Najdobar prosek"],
            "s": "-zutp",
            "max": 50,
            "mn": "x.utk>=Math.round(u/2)",
            "mnz": ["\"Min. utakmica: \"+Math.round(u/2)", "\"Min games: \"+Math.round(u/2)", "\"Min. utakmica: \"+Math.round(u/2)", "\"Min. utakmica: \"+Math.round(u/2)", "\"Min games: \"+Math.round(u/2)", "\"Min. maç: \"+Math.round(u/2)", "\"Min. natprevari: \"+Math.round(u/2)"],
            "tp": 0,
            "h": [["ŽK", "Utk", "Pro"], ["YC", "Gms", "Avg"], ["ŽK", "Utk", "Pro"], ["ŽK", "Utk", "Pro"], ["YC", "Gms", "Avg"], ["YC", "Gms", "Avg"], ["ŽK", "Utk", "Pro"]],
            "tt": [["Žutih kartona", "Utakmica", "Prosijek"], ["Yellow Cards", "Games", "Average"], ["Žutih kartona", "Utakmica", "Prosijek"], ["Žutih kartona", "Utakmica", "Prosek"], ["Yellow Cards", "Games", "Average"], ["Yellow Cards", "Games", "Average"], ["Žolti kartoni", "Natprevar", "Prosek"]],
            "p": ["x.zut", "x.utk+\" (\"+x.utki+\")\"", "x.zutp.toFixed(2)"],
            "bd": [0, 0, 1]
          }
        ]
      },
      {
        "n": ["Crveni kartoni", "Red Cards", "Crveni kartoni", "Crveni kartoni", "Red Cards", "Kırmızı kartlar", "Crveni kartoni"],
        "tb": [
          {
            "n": ["Najviše crvenih kartona", "Most Red Cards", "Najviše crvenih kartona", "Najviše crvenih kartona", "Most Red Cards", "En fazla kırmızı kart", "Najmnogu crveni kartoni"],
            "s": "-crv",
            "max": 50,
            "mn": "x.crv>0",
            "mnz": "",
            "tp": 0,
            "h": [["CK", "Utk", "Pro"], ["RC", "Gms", "Avg"], ["CK", "Utk", "Pro"], ["CK", "Utk", "Pro"], ["RC", "Gms", "Avg"], ["RC", "Gms", "Avg"], ["CK", "Utk", "Pro"]],
            "tt": [["Crvenih kartona", "Utakmica", "Prosijek"], ["Red Cards", "Games", "Average"], ["Crvenih kartona", "Utakmica", "Prosijek"], ["Crvenih kartona", "Utakmica", "Prosek"], ["Red Cards", "Games", "Average"], ["Red Cards", "Games", "Average"], ["Crveni kartoni", "Natprevar", "Prosek"]],
            "p": ["x.crv", "x.utk+\" (\"+x.utki+\")\"", "x.crvp.toFixed(2)"],
            "bd": [1, 0, 0]
          },
          {
            "n": ["Najbolji prosijek", "Best average", "Najbolji prosijek", "Najbolji prosek", "Best average", "En iyi ortalama", "Najdobar prosek"],
            "s": "-crvp",
            "max": 50,
            "mn": "(x.utk>=Math.round(u/2))&&(x.crv>0)",
            "mnz": ["\"Min. utakmica: \"+Math.round(u/2)", "\"Min games: \"+Math.round(u/2)", "\"Min. utakmica: \"+Math.round(u/2)", "\"Min. utakmica: \"+Math.round(u/2)", "\"Min games: \"+Math.round(u/2)", "\"Min. maç: \"+Math.round(u/2)", "\"Min. natprevari: \"+Math.round(u/2)"],
            "tp": 0,
            "h": [["CK", "Utk", "Pro"], ["RC", "Gms", "Avg"], ["CK", "Utk", "Pro"], ["CK", "Utk", "Pro"], ["RC", "Gms", "Avg"], ["RC", "Gms", "Avg"], ["CK", "Utk", "Pro"]],
            "tt": [["Crvenih kartona", "Utakmica", "Prosijek"], ["Red Cards", "Games", "Average"], ["Crvenih kartona", "Utakmica", "Prosijek"], ["Crvenih kartona", "Utakmica", "Prosek"], ["Red Cards", "Games", "Average"], ["Red Cards", "Games", "Average"], ["Crveni kartoni", "Natprevar", "Prosek"]],
            "p": ["x.crv", "x.utk+\" (\"+x.utki+\")\"", "x.crvp.toFixed(2)"],
            "bd": [0, 0, 1]
          }
        ]
      }
    ]
  },
  {
    "n": ["Usporedba ekipa", "Teams Comparison", "Usporedba ekipa", "Poređenje ekipa", "Teams Comparison", "Takım karşılaştırma", "Sravnuvanje ekipi"],
    "k": [
      {
        "n": ["Golovi", "Goals", "Golovi", "Golovi", "Goals", "Goller", "Golovi"],
        "tb": [
          {
            "n": ["Postignuti golovi", "Goals Scored", "Postignuti golovi", "Postignuti golovi", "Goals Scored", "Attığı goller", "Postignati golovi"],
            "s": "-prg",
            "max": 50,
            "mn": "x.sutd>0",
            "mnz": "",
            "tp": 1,
            "h": [["Utk", "Gol", "Pro"], ["Gms", "Goals", "Avg"], ["Utk", "Gol", "Pro"], ["Utk", "Gol", "Pro"], ["Gms", "Goals", "Avg"], ["Gms", "Goals", "Avg"], ["Utk", "Gol", "Pro"]],
            "tt": [["Utakmica", "Golova", "Prosijek"], ["Games", "Goals", "Average"], ["Utakmica", "Golova", "Prosijek"], ["Utakmica", "Golova", "Prosek"], ["Games", "Goals", "Average"], ["Games", "Goals", "Average"], ["Natprevar", "Golovi", "Prosek"]],
            "p": ["x.utk", "x.sutd", "x.prg.toFixed(2)"],
            "bd": [0, 0, 1]
          },
          {
            "n": ["Primljeni golovi", "Goals Received", "Primljeni golovi", "Primljeni golovi", "Goals Received", "Yediği goller", "Primeni golovi"],
            "s": "primp",
            "max": 50,
            "mn": "x.sutd>0",
            "mnz": "",
            "tp": 1,
            "h": [["Utk", "Gol", "Pro"], ["Gms", "Goals", "Avg"], ["Utk", "Gol", "Pro"], ["Utk", "Gol", "Pro"], ["Gms", "Goals", "Avg"], ["Gms", "Gol", "Avg"], ["Utk", "Gol", "Pro"]],
            "tt": [["Utakmica", "Golova", "Prosijek"], ["Games", "Goals", "Average"], ["Utakmica", "Golova", "Prosijek"], ["Utakmica", "Golova", "Prosek"], ["Games", "Goals", "Average"], ["Games", "Goals", "Average"], ["Natprevar", "Golovi", "Prosek"]],
            "p": ["x.utk", "x.prim", "x.primp.toFixed(2)"],
            "bd": [0, 0, 1]
          }
        ]
      },
      {
        "n": ["Šut sedmerac", "Shooting 7m", "Šut sedmerac", "Šut sedmerac", "Shooting 7m", "7m şut", "Šut sedmerac"],
        "tb": [
          {
            "n": ["Postotak", "Percentage", "Postotak", "Procenat", "Percentage", "Yüzde", "Procent"],
            "s": "-ps",
            "max": 50,
            "mn": "x.sutd>0",
            "tp": 1,
            "h": [["Utk", "G/Š", "%"], ["Gms", "G/A", "%"], ["Utk", "G/Š", "%"], ["Utk", "G/Š", "%"], ["Gms", "G/A", "%"], ["Gms", "G/A", "%"], ["Utk", "G/Š", "%"]],
            "tt": [["Utakmica", "Golova/Šuteva", "Postotak"], ["Games", "Goals/Attempts", "Percentage"], ["Utakmica", "Golova/Šuteva", "Postotak"], ["Utakmica", "Golova/Šuteva", "Procenat"], ["Games", "Goals/Attempts", "Percentage"], ["Games", "Goals/Attempts", "Percentage"], ["Natprevar", "Golovi/Šutevi", "Procent"]],
            "p": ["x.utk", "x.s7d+\"/\"+x.s7p", "x.ps.toFixed(1)"],
            "bd": [0, 0, 1]
          },
          {
            "n": ["Postignuti golovi", "Goals Scored", "Postignuti golovi", "Postignuti golovi", "Goals Scored", "Attığı gol", "Postignati golovi"],
            "s": "-s7dp",
            "max": 50,
            "mn": "x.sutd>0",
            "mnz": "",
            "tp": 1,
            "h": [["Utk", "Gol", "Pro"], ["Gms", "Goals", "Avg"], ["Utk", "Gol", "Pro"], ["Utk", "Gol", "Pro"], ["Gms", "Goals", "Avg"], ["Gms", "Goals", "Avg"], ["Utk", "Gol", "Pro"]],
            "tt": [["Utakmica", "Golova", "Prosijek"], ["Games", "Goals", "Average"], ["Utakmica", "Golova", "Prosijek"], ["Utakmica", "Golova", "Prosek"], ["Games", "Goals", "Average"], ["Games", "Goals", "Average"], ["Natprevar", "Golovi", "Prosek"]],
            "p": ["x.utk", "x.s7d", "x.s7dp.toFixed(2)"],
            "bd": [0, 0, 1]
          },
          {
            "n": ["Najviše šuteva", "Most Attempts", "Najviše šuteva", "Najviše šuteva", "Most Attempts", "En fazla atış denemesi", "Najmnogu šutevi"],
            "s": "-s7pp",
            "max": 50,
            "mn": "x.sutd>0",
            "mnz": "",
            "tp": 1,
            "h": [["Utk", "Šut", "Pro"], ["Gms", "Att", "Avg"], ["Utk", "Šut", "Pro"], ["Utk", "Šut", "Pro"], ["Gms", "Att", "Avg"], ["Gms", "Att", "Avg"], ["Utk", "Šut", "Pro"]],
            "tt": [["Utakmica", "Šuteva", "Prosijek"], ["Games", "Attempts", "Average"], ["Utakmica", "Šuteva", "Prosijek"], ["Utakmica", "Šuteva", "Prosek"], ["Games", "Attempts", "Average"], ["Games", "Attempts", "Average"], ["Natprevar", "Šutevi", "Prosek"]],
            "p": ["x.utk", "x.s7p", "x.s7pp.toFixed(2)"],
            "bd": [0, 0, 1]
          }
        ]
      },
      {
        "n": ["Ostale obrambene statistike", "Other Defense Stats", "Ostale obrambene statistike", "Ostale odbrambene statistike", "Other Defense Stats", "Diğer savunma istatistikleri", "Drugi odbrambeni statistiki"],
        "tb": [
          {
            "n": ["2m isključenja", "2m Suspensions", "2m isključenja", "2m isključenja", "2m Suspensions", "2 dakika alma", "2m isklučenja"],
            "s": "iskp",
            "max": 50,
            "mn": "x.sutd>0",
            "mnz": "",
            "tp": 1,
            "h": [["Utk", "2m", "Pro"], ["Gms", "2m", "Avg"], ["Utk", "2m", "Pro"], ["Utk", "2m", "Pro"], ["Gms", "2m", "Avg"], ["Gms", "2m", "Avg"], ["Utk", "2m", "Pro"]],
            "tt": [["Utakmica", "2m isključenja", "Prosijek"], ["Games", "2m Suspensions", "Average"], ["Utakmica", "2m isključenja", "Prosijek"], ["Utakmica", "2m isključenja", "Prosek"], ["Games", "2m Suspensions", "Average"], ["Games", "2m Suspensions", "Average"], ["Natprevar", "2m isključenja", "Prosek"]],
            "p": ["x.utk", "x.isk", "x.iskp.toFixed(2)"],
            "bd": [0, 0, 1]
          },
          {
            "n": ["Žuti kartoni", "Yellow Cards", "Žuti kartoni", "Žuti kartoni", "Yellow Cards", "Yellow Cards", "Žolti kartoni"],
            "s": "zutp",
            "max": 50,
            "mn": "x.sutd>0",
            "tp": 1,
            "h": [["Utk", "ŽK", "Pro"], ["Gms", "YC", "Avg"], ["Utk", "ŽK", "Pro"], ["Utk", "ŽK", "Pro"], ["Gms", "YC", "Avg"], ["Gms", "YC", "Avg"], ["Utk", "ŽK", "Pro"]],
            "tt": [["Utakmica", "Žutih kartona", "Prosijek"], ["Games", "Yellow Cards", "Average"], ["Utakmica", "Žutih kartona", "Prosijek"], ["Utakmica", "Žutih kartona", "Prosek"], ["Games", "Yellow Cards", "Average"], ["Games", "Yellow Cards", "Average"], ["Natprevar", "Žolti kartoni", "Prosek"]],
            "p": ["x.utk", "x.zut", "x.zutp.toFixed(2)"],
            "bd": [0, 0, 1]
          },
          {
            "n": ["Crveni kartoni", "Red cards", "Crveni kartoni", "Crveni kartoni", "Red cards", "Red cards", "Crveni kartoni"],
            "s": "crv",
            "max": 50,
            "mn": "x.sutd>0",
            "mnz": "",
            "tp": 1,
            "h": [["Utk", "CK", "Pro"], ["Gms", "RC", "Avg"], ["Utk", "CK", "Pro"], ["Utk", "CK", "Pro"], ["Gms", "RC", "Avg"], ["Gms", "RC", "Avg"], ["Utk", "CK", "Pro"]],
            "tt": [["Utakmica", "Crvenih kartona", "Prosijek"], ["Games", "Red cards", "Average"], ["Utakmica", "Crvenih kartona", "Prosijek"], ["Utakmica", "Crvenih kartona", "Prosek"], ["Games", "Red cards", "Average"], ["Games", "Red cards", "Average"], ["Natprevar", "Crveni kartoni", "Prosek"]],
            "p": ["x.utk", "x.crv", "x.crvp.toFixed(2)"],
            "bd": [0, 0, 1]
          }
        ]
      }
    ]
  }
]
;

var ehfstat =[{
            "n": ["Matches", "Points", "Average", "Shot efficiency %"],
            "s": "-bod",
            "max": 50,
            "mn": "x.sutd>0",
            "mnz": "",
            "tp": 1,
            "p": ["x.utk", "x.bod", "(x.bod/x.utk).toFixed(1)", "x.pt.toFixed(1)"]
        }, {
            "n": ["Matches", "Goals", "Shots", "Efficiency %"],
            "s": "-s7d",
            "max": 50,
            "mn": "x.s7d>0",
            "mnz": "",
            "tp": 1,
            "p": ["x.utk", "x.s7d","x.s7p", "x.ps.toFixed(1)"]
         }, {
            "n": ["Matches", "Assists", "Avg."],
            "s": "-ast",
            "max": 50,
            "mn": "x.ast>0",
            "mnz": "",
            "tp": 1,
            "p": ["x.utk", "x.ast","x.astp.toFixed(2)"]
         } , {
            "n": ["Matches", "Shots", "Saves", "Efficiency %"],
            "s": "-obrd",
            "max": 50,
            "mn": "x.obrd>0",
            "mnz": "",
            "tp": 1,
            "p": ["x.utk", "x.obrp","x.obrd", "x.opt.toFixed(1)"]
         }  , {
            "n": ["Matches", "Shots", "Saves", "Efficiency %"],
            "s": "-o7d",
            "max": 50,
            "mn": "x.o7p>0",
            "mnz": "",
            "tp": 1,
            "p": ["x.utk", "x.o7p","x.o7d", "x.opt7.toFixed(1)"]
         },{
            "n": ["Matches", "Points", "Average", "Shot efficiency %"],
            "s": "-bod",
            "max": 30,
            "mn": "x.sutd>0",
            "mnz": "",
            "tp": 0,
            "p": ["x.utk", "x.bod", "(x.bod/x.utk).toFixed(1)", "x.pt.toFixed(1)"]
        }, {
            "n": ["Matches", "Goals", "Shots", "Efficiency %"],
            "s": "-s7d",
            "max": 30,
            "mn": "x.s7d>0",
            "mnz": "",
            "tp": 0,
            "p": ["x.utk", "x.s7d","x.s7p", "x.ps.toFixed(1)"]
         }, {
            "n": ["Matches", "Assists", "Avg."],
            "s": "-ast",
            "max": 30,
            "mn": "x.ast>0",
            "mnz": "",
            "tp": 0,
            "p": ["x.utk", "x.ast","x.astp.toFixed(2)"]
         }, {
            "n": ["Matches", "Steals", "Avg."],
            "s": "-osv",
            "max": 30,
            "mn": "x.osv>0",
            "mnz": "",
            "tp": 0,
            "p": ["x.utk", "x.osv","x.osvp.toFixed(2)"]
         }, {
            "n": ["Matches", "Shots", "Saves", "Efficiency %"],
            "s": "-obrd",
            "max": 30,
            "mn": "x.obrd>0",
            "mnz": "",
            "tp": 0,
            "p": ["x.utk", "x.obrp","x.obrd", "x.opt.toFixed(1)"]
         }  , {
            "n": ["Matches", "Shots", "Saves", "Efficiency %"],
            "s": "-o7d",
            "max": 30,
            "mn": "x.o7d>0",
            "mnz": "",
            "tp": 0,
            "p": ["x.utk", "x.o7p","x.o7d", "x.opt7.toFixed(1)"]
         } ];

  var osobe;var slike;var igracisezone;var utakmice;var statistika;
var intervali = new Array();

function DodajInterval(interval)
{
    intervali.push(interval);
}

function BrisiIntervale()
{
    for (var i = 0 ; i < intervali.length; i++)
        clearInterval(intervali[i]);
    intervali = [];
}

function ImePrezime(i, p, ii, ip) {
    if (p != "") {
        if (i != "") return i + " " + p; else return p;
    } else {
        if (ii != "") return ii + " " + ip; else return ip;
    }
}

function getQueryVariable(variable) {
    var query = window.location.search.substring(1);
    var vars = query.split('&');
    for (var i = 0; i < vars.length; i++) {
        var pair = vars[i].split('=');
        if (decodeURIComponent(pair[0]) == variable) {
            return decodeURIComponent(pair[1]);
        }
    }
}

function getLastParam() {
    var vars = window.location.href.split('/');
    return vars[vars.length-1];
}

function getParam(i) {
    var vars = window.location.href.split('/');
//    var vars = ("http://www.seha-liga.com/nigrac/182794/266669/").split('/');
//    var vars = ("http://www.seha-liga.com/nigrac/182794//").split('/');
//    var vars = ("http://www.seha-liga.com/nigrac/182461/273573/").split('/');
//    var vars = ("http://www.seha-liga.com/nigrac/182461/266744/").split('/');
    //var vars = ("http://www.seha-liga.com/nigrac/188991/273871").split('/');
    return vars[i];
}

function $$(id) { return document.getElementById(id); }

function sekvrijeme(sekundi)
{
    return (sekundi?Math.floor(sekundi/60)+":"+(sekundi%60<10?"0":"")+(sekundi%60):"");
}


function latinToMkCyrillic(text) {
  var map = {
    // višeznakovne kombinacije
    "dž": "џ",
    "gj": "ѓ",
    "ǵ": "ѓ",
    "kj": "ќ",
    "ḱ": "ќ",
    "nj": "њ",
    "lj": "љ",

    // jednoznakovne
    "a": "а",
    "b": "б",
    "v": "в",
    "g": "г",
    "d": "д",
    "e": "е",
    "ž": "ж",
    "z": "з",
    "i": "и",
    "j": "ј",
    "k": "к",
    "l": "л",
    "m": "м",
    "n": "н",
    "o": "о",
    "p": "п",
    "r": "р",
    "s": "с",
    "t": "т",
    "u": "у",
    "f": "ф",
    "h": "х",
    "c": "ц",
    "č": "ч",
    "š": "ш"
  };

  var keys = Object.keys(map).sort(function(a, b) {
    return b.length - a.length; // duži prvo
  });

  var pattern = new RegExp(keys.join("|"), "gi");

  return text.replace(pattern, function(match) {
    var lower = match.toLowerCase();
    var cyr = map[lower];
    if (!cyr) return match;

    // Ako je sve veliko → vrati veliko
    if (match.toUpperCase() === match) {
      return cyr.toUpperCase();
    }

    // Ako je samo prvo veliko → kapitaliziraj
    if (
      match[0].toUpperCase() === match[0] &&
      match.slice(1).toLowerCase() === match.slice(1)
    ) {
      return cyr[0].toUpperCase() + cyr.slice(1);
    }

    return cyr;
  });
}

function transliterateHtmlLatinToMkCyrillic(html) {
  var parser = new DOMParser();
  var doc = parser.parseFromString(html, "text/html");

  var walker = document.createTreeWalker(
    doc.body,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode: function(node) {
        var parent = node.parentNode;
        if (!parent) return NodeFilter.FILTER_REJECT;

        var tag = parent.tagName ? parent.tagName.toLowerCase() : "";

        // preskoči <script>, <style>, <noscript>
        if (tag === "script" || tag === "style" || tag === "noscript") {
          return NodeFilter.FILTER_REJECT;
        }

        return NodeFilter.FILTER_ACCEPT;
      }
    }
  );

  var current = walker.nextNode();
  while (current) {
    current.nodeValue = latinToMkCyrillic(current.nodeValue || "");
    current = walker.nextNode();
  }

  return doc.body.innerHTML;
}

function IspisiIgrace(ut, poceo, izvor) {
    ns = "";
    for (e = 0; e < 2; e++) {
        ns += "<td width=\"50%\" valign=top><table width=\"100%\" border=\"0\" class=\"ts-w-livescore-team\"><tbody>"
        if (e == 0) ek = ut.u[0].ekipa1; else ek = ut.u[0].ekipa2;
        for (i = 0; i < ut.igst.length; i++) {
            if ((ut.igst[i].izvor == izvor) && (ut.igst[i].ekipa == ek) && (ut.igst[i].poceo == poceo)) {
                ime = (ut.igst[i].ime == "" ? ut.igst[i].iime : ut.igst[i].ime);
                prezime = (ut.igst[i].prezime == "" ? ut.igst[i].iprezime : ut.igst[i].prezime);
                if (ime == "") imeprezime = prezime; else imeprezime = ime + " " + prezime;

                if (e == 0)
                    ns += "<tr class=newposition><td class=\"ts-w-livescore-team__player-number\">" + (ut.igst[i].dres != null ? ut.igst[i].dres : "") + "</td><td class=\"ts-w-livescore-team__player-name" +
                        (ut.igst[i].poceo ? " ts-w-livescore-team__StartingLineup" : "") + "\"><span class=\"FullName\">" + imeprezime + "</span><span class=\"ShortName\">" + prezime + "</span></td></tr>"; else
                    ns += "<tr class=newposition><td class=\"ts-w-livescore-team__player-name ts-w-livescore-team__player-right " + (ut.igst[i].poceo ? " ts-w-livescore-team__StartingLineup" : "") +
                        "\"><span class=\"FullName\">" + imeprezime + "</span><span class=\"ShortName\">" + prezime + "</span></td><td class=\"ts-w-livescore-team__player-number\">" + ut.igst[i].dres + "</td></tr>";
            }
        }
        ns += "</tbody></table></td>";
    }
    return ns;
}

function PostaviClickTab() {
    jQuery(".sp_sl-c-nav__item").click(function () {
        //        alert(tbs[this.id]);
        jQuery("#" + this.id.split("_")[0] + " ul li a").removeClass("active");
        jQuery(this).children("a").addClass("active");
        jQuery("#sadrzaj" + this.id.split("_")[0]).html(tbs[this.id]);
        if (this.id.split("_")[1] == "statistika") PromjeniKategorijuStatistika(this.id.split("_")[0].split("tbs")[1], prvaKategorijaStatistika, parseInt(this.id.split("_")[2]));
        if (this.id.split("_")[1] == "ekipe") PostaviEkipu(this.id.split("_")[0].split("tbs")[1], 0, parseInt(this.id.split("_")[2]));
        if (this.id.indexOf("tbsm")==0) PromjeniKategorijuStatistika(this.id.split("_")[1], prvaKategorijaStatistika, parseInt(this.id.split("_")[2]));
        
        //PromjeniKategorijuStatistika(d[2], 0, parseInt(this.id.split("_")[2]));
        return false;
    });
}

function logo(ek, kl, vrsta, drkratica)
{
    return klijent.logoDir + ((vrsta==1)?drkratica:(klijent.klublogo ? kl : ek));
}

function logocis(ek, kl, vrsta, drkratica)
{
    return (vrsta==1)?'fi-'+drkratica+' fis"':' fis" STYLE="background-image: url('+klijent.logoDir+(klijent.klublogo ? kl : ek)+'.png);"';
}


function headerUtakmice(r1, r2, status, period, n1, n2, minuta, sekundi, e1, e2, k1, k2, v1, v2, dr1, dr2, dok, broj) {
    mn = minuta;
    if (sekundi > 0) mn++; if (mn == 0) mn = 1;
    if (r1 > r2) wl = "game-info--win-left game-info--lose-right"; else
        if (r2 > r1) wl = "game-info--win-right game-info--lose-left"; else wl = "";
    nstatus = "";
    if (status == 1) {if (minuta==null) nstatus=""; else nstatus = mn + "'";} else
        if (status == 2) nstatus = prijevodi[klijent.jezik][0] + (period + 1) + prijevodi[klijent.jezik][1]; else if (status) nstatus = BrziStatusi[klijent.jezik][status];
    if ((status == 1) || (status == 2)) dvotocka = "<span class=\"sp_sl-c-blinker\">:</span>"; else dvotocka = ":";
    dokumenti = "";
    if (klijent.dokumentiIspodReze)
    if ((status == 3)&&(dok))
    if (dok.length>0)
    {
        dokumenti = "<div class=\"game-score__extras\">";
        for (i = 0; i < dok.length; i++)
        {
            if (i > 0) dokumenti += " ";
            el = "";
            if (dok[i].eksternilink) el = dok[i].eksternilink;
            dokumenti += "<a href=\"" + (el.length>0?el: klijent.dataDir + "\\pdf\\" + broj + "\\" + dok[i].tip + ".pdf")+"\" target=_blank title=\""+dokumentiNazivi[klijent.jezik][nu.dokumenti[i].tip]+"\">"+dokumentiKratice[klijent.jezik][nu.dokumenti[i].tip]+"</a>";
        }
        dokumenti += "</div>";
    };
    return "<div class=\"game-info sp_sl-u-flex--column sp_sl-u-sm-flex--row " + wl + "\"><div class=\"game-info__item game-info__item--team game-info__item--team-left\">" +
        "<div class=\"game-team\"><div class=\"game-team__img\"><span class=\"game-team__logo\" title=\"" + n1 + "\">"+(klijent.bezlogotipa?"":"<img src=\"" + logo(e1, k1, v1, dr1) + ".png\">") +
        "</span></div><div class=\"game-team__info\"><h3 class=\"game-team__name\">" + n1 + "</h3><p class=\"game-team__summary\"></p></div></div></div><div class=\"game-info__item" +
        " game-info__item--score\"><div class=\"game-score\"><div class=\"game-score__title\">" + nstatus + "</div><div class=\"game-score__score\"><div class=\"game-score__result\">" +
        ((r1!=null) ? r1 + dvotocka + r2 : "") + "</div></div></div>"+dokumenti+"</div><div class=\"game-info__item game-info__item--team game-info__item--team-right\"><div class=\"game-team\"><div class=\"game-team__info\">" +
        "<h3 class=\"game-team__name\">" + n2 + "</h3><p class=\"game-team__summary\" id=\"akcije2\"></p></div><div class=\"game-team__img\"><span class=\"game-team__logo\" title=\"" + n2 +
        "\">"+(klijent.bezlogotipa?"":"<img src=\"" + logo(e2, k2, v2, dr2) + ".png\">")+"</span></div></div></div></div>";

}

function headerTima(naziv, rez, ek, kl, idu, vr, dr) {
    return "<div class=\"ts-w-livescore-team__header\">" +
        "<div class=\"ts-w-livescore-team__logo\">"+(klijent.bezlogotipa?"":"<img src=\"" + logo(ek, kl, vr, dr) + ".png\" width=\"25\" height=\"25\" " + (klijent.wordpressispravak ? " style=\"margin-bottom: 0px;margin-left:0px;\"" : "") + ">")+"</div>" +
        "<div class=\"ts-w-livescore-team__title\" id=\"ekipa1" + idu + "\"><strong>" + naziv + "</strong></div>" +
        "<div class=\"ts-w-livescore-team__score\">" +
        "<span id=\"r1" + idu + "\">" + rez + "</span>" +
        "</div>" +
        "</div>";
}
function RUtakmicaEHF(x, d, klijent) {
    if (d[2].substring(0, 1) == "*") d[2] = getQueryVariable(d[2].slice(1));
    if ((!(d[2]))&&(klijent.paramID)) d[2] = getParam(4);
    if (klijent.eksterniID) dodatak = "e_"; else dodatak = "";
    jQuery.get(klijent.dataDir + "utakmice/" + dodatak + d[2] + ".js?" + new Date().getTime(), function (data, status) {
        eval("nu = " + data); r = nu.role[0]; u = nu.ut[0];
        var dt = new Date(u.pocetak);
        if (r)
        {
          mn = r.minuta;
          if (r.sekundi > 0) mn++; if (mn == 0) mn = 1;
        nstatus = "";
        if (r.status == 1) {if (r.minuta==null) nstatus=""; else nstatus = mn + "'";} else
            if (r.status == 2) nstatus = prijevodi[klijent.jezik][0] + (r.period + 1) + ".s."; else if (r.status) nstatus = BrziStatusi[klijent.jezik][r.status]; // ovdje je promjenjeno .s. za wheelchair
      } else nstatus = '';
        
      stu = [{}, {}, {}];
      
        for (var e = 1; e < 3; e++) {
            stu[e].s2d = 0; stu[e].s2p = 0;
            stu[e].s1d = 0; stu[e].s1p = 0;
            stu[e].spd = 0; stu[e].spp = 0;
            stu[e].crv = 0; stu[e].isk = 0; stu[e].izg = 0;
         }

         for (j = 0; j < nu.sastavi.length; j++)
          {
            stu[nu.sastavi[j].rbekipa].s2d += nu.sastavi[j].sutizdalekad + nu.sastavi[j].sutkontrad;
            stu[nu.sastavi[j].rbekipa].s2p += nu.sastavi[j].sutizdalekap + nu.sastavi[j].sutkontrap;
            stu[nu.sastavi[j].rbekipa].spd += nu.sastavi[j].sutsedmeracd;
            stu[nu.sastavi[j].rbekipa].spp += nu.sastavi[j].sutsedmeracp;
            stu[nu.sastavi[j].rbekipa].s1d += nu.sastavi[j].sutprolazd;
            stu[nu.sastavi[j].rbekipa].s1p += nu.sastavi[j].sutprolazp;
            stu[nu.sastavi[j].rbekipa].crv += nu.sastavi[j].crvenih;
            stu[nu.sastavi[j].rbekipa].s1p += nu.sastavi[j].iskljucenja;
            stu[nu.sastavi[j].rbekipa].izg += nu.sastavi[j].tehnickih;
          }
        sve = '<div class="match-detail-header js-match-header-sticky">';
        sve += '<span class="md-time-and-place">'+dt.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'2-digit',year:'numeric'})+' '+dt.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})+' (CET) - '+u.mm+' - '+u.mn+' • '+r.faza+' - '+u.nn+'</span>';
        sve += '<div class="container"><div class="md-teams-and-scores"><a href="#" alt="'+u.n1+'" class="md-team"><img data-src="/frontend.kw/dist/assets/img/flags/'+u.kra1+'.svg" alt="'+u.n1+'" class="flag" src="/frontend.kw/dist/assets/img/flags/'+u.kra1+'.svg" lazy="loaded"> <span class="name">'+u.n1+'</span></a><div class="md-score"><span class="score">'+(((r)&&(u.r1!=null)&&(u.r2!=null))?u.r1+':'+u.r2:'')+'</span>';
        sve += '<span class="bottom-score">'+(((r)&&(u.p11!=null)&&(u.p12!=null))?'('+u.p11+':'+u.p12+((r.period>0)&&(u.p21!=null)&&(u.p22!=null)?', '+u.p21+':'+u.p22:'')+((r.period>1)&&(u.p31!=null)&&(u.p32!=null)?', '+u.p31+':'+u.p32:'')+')':'')+'<br/>'+nstatus+'</span></div> <a href="#" alt="'+u.n2+'" class="md-team"><img data-src="/frontend.kw/dist/assets/img/flags/'+u.kra2+'.svg" alt="'+u.n2+'" class="flag" src="/frontend.kw/dist/assets/img/flags/'+u.kra2+'.svg" lazy="loaded"> <span class="name">'+u.n2+'</span></a></div>';
        sve += '<div class="md-statistics">';
        for (var e = 1; e < 3; e++) {
          sve += '<div class="md-team-statistics">';
          sve += '<div class="item"><span class="label">2-points Shots</span> <span class="value">'+stu[e].s2d+'/'+stu[e].s2p+'</span></div>';
          sve += '<div class="item"><span class="label">Penalty Shots</span> <span class="value">'+stu[e].spd+'/'+stu[e].spp+'</span></div>';
          sve += '<div class="item"><span class="label">1-point Shots</span> <span class="value">'+stu[e].s1d+'/'+stu[e].s1p+'</span></div>';
          sve += '<div class="item"><span class="label">Suspensions</span> <span class="value">'+stu[e].isk+'</span></div>';
          sve += '<div class="item"><span class="label">Red Cards</span> <span class="value">'+stu[e].crv+'</span></div>';
          sve += '</div>'
        }
        sve += '</div>';
        sve += '</div>';
        sve += '<div class="md-links-wrapper"><div class="container"><div class="md-links">';
        for (i = nu.dokumenti.length-1; i >=0 ; i--)
            {
                el = "";
                if (nu.dokumenti[i].eksternilink) el = nu.dokumenti[i].eksternilink;
                if (nu.dokumenti[i].tip == 5) ik = '<span aria-hidden="true" class="icon ehf-stopwatch icon-spacing--right"></span>';
                if ((nu.dokumenti[i].tip == 3)||(nu.dokumenti[i].tip == 4)) ik = '<span aria-hidden="true" class="icon ehf-analytics-bars icon-spacing--right"></span>';
                if (nu.dokumenti[i].tip == 2) ik = '<span aria-hidden="true" class="icon ehf-file-pdf icon-spacing--right"></span>';

                sve += '<a href="' + (el.length>0?el: klijent.dataDir + "\\pdf\\" + u.broj + "\\" + nu.dokumenti[i].tip + ".pdf")+"\"  target='_blank'  class='anchor-icon'>" + ik+ dokumentiNazivi[klijent.jezik][nu.dokumenti[i].tip] + "</a>";
            }
        sve += '</div></div></div>';
        sve += '</div>';

        sve +='<div class="container-full-width container--padding"><div class="container"><div class="tab-wrapper js-tabs">';
        sve += '<div class="tabs tabs--stack-mobile"><div role="tablist" class="tabs-inner"><button id="tab-222" data-tab="#default_content_222" aria-controls="default_content_222" role="tab" aria-selected="true" type="button" class="tab js-tab'+(trtabEHF<1?' is--active':'')+'" onclick="trtabEHF=0;">Player Statistics'+
                '</button> <button id="tab-333" data-tab="#default_content_333" aria-controls="default_content_333" role="tab" aria-selected="false" type="button" class="tab js-tab'+(trtabEHF==1?' is--active':'')+'" onclick="trtabEHF=1;">'+
                'Match Statistics</button> <button id="tab-444" data-tab="#default_content_444" aria-controls="default_content_444" role="tab" aria-selected="false" type="button" class="tab js-tab'+(trtabEHF==2?' is--active':'')+'" onclick="trtabEHF=2;">'+
                'TV Schedule</button></div></div>';
        sve += '<div id="default_content_222" aria-labelledby="tab-222" role="tabpanel" class="tab-content js-tab-content'+(trtabEHF<1?' is--active':'')+'">';
//        sve += 'PS';
        sve += '<div class="component-headline-wrapper padding--top-xs"><div class="component-headline-inner"><h2 class="component-headline">Player Statistics</h2></div></div>';
        
          sve += '<div class="layout layout--1-1 margin--bottom-sm">';
          su = [...nu.sudionici];
          su.sort(function (a, b) { if (a.oznaka < b.oznaka) return -1;  else return 1; });
          for (e = 1; e < 3; e++)
          {
            sve += '<div>';
            sve += '<div class="container--restore-padding"><div class="team-name-subheadline padding--bottom-sm"><img data-src="/frontend.kw/dist/assets/img/flags/'+u.kra1+'.svg" alt="'+u.n1+'" class="team-headline-flag" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" lazy="loading"> <h3>'+u.n1+'</h3></div></div>';
            sve += '<div data-controledby="table-label-trigger-jVSANLJYf4Wk0bhjL9TjWw-1" class="table-responsive table-legend js-tablelabels"><button class="table-legend__trigger"><svg width="27" height="32" viewBox="0 0 27 31" fill="none" xmlns="http://www.w3.org/2000/svg" class="table-legend__trigger--on"><g><path d="M26 13.4952C26 19.0901 22.3214 23.8262 17.25 25.4184C16.0662 25.7901 14.1778 30 13.5 30C12.8223 30 10.9338 25.7901 9.75 25.4184C4.67862 23.8262 1 19.0901 1 13.4952C1 6.5943 6.59644 1 13.5 1C20.4036 1 26 6.5943 26 13.4952Z" fill="var(--theme-brand)" stroke="var(--theme-brand)"></path> <path d="M12.4586 9.8881C13.0336 9.8881 13.5 10.356 13.5 10.9329V17.7259C13.5 18.0144 13.7328 18.2487 14.0211 18.2487H15.5836C15.8711 18.2487 16.1047 18.4823 16.1047 18.7715C16.1047 19.0607 15.8719 19.2943 15.5836 19.2943H14.0211C13.1578 19.2943 12.4586 18.5928 12.4586 17.7267V10.9337H10.8961C10.6086 10.9337 10.375 10.7001 10.375 10.4109C10.375 10.1217 10.6078 9.8881 10.8961 9.8881H12.4586ZM12.7141 7.27026C13.1453 7.27026 13.4953 7.6214 13.4953 8.05405C13.4953 8.4867 13.1453 8.83783 12.7141 8.83783C12.2828 8.83783 11.9328 8.4867 11.9328 8.05405C11.9328 7.6214 12.282 7.27026 12.7141 7.27026Z" fill="white"></path></g></svg> <svg width="27" height="32" viewBox="0 0 27 31" fill="none" xmlns="http://www.w3.org/2000/svg" class="table-legend__trigger--off"><g><path d="M26 13.4952C26 19.0901 22.3214 23.8262 17.25 25.4184C16.0662 25.7901 14.1778 30 13.5 30C12.8223 30 10.9338 25.7901 9.75 25.4184C4.67862 23.8262 1 19.0901 1 13.4952C1 6.5943 6.59644 1 13.5 1C20.4036 1 26 6.5943 26 13.4952Z" fill="white" stroke="#A6A9AB"></path> <path d="M12.4586 9.8881C13.0336 9.8881 13.5 10.356 13.5 10.9329V17.7259C13.5 18.0144 13.7328 18.2487 14.0211 18.2487H15.5836C15.8711 18.2487 16.1047 18.4823 16.1047 18.7715C16.1047 19.0607 15.8719 19.2943 15.5836 19.2943H14.0211C13.1578 19.2943 12.4586 18.5928 12.4586 17.7267V10.9337H10.8961C10.6086 10.9337 10.375 10.7001 10.375 10.4109C10.375 10.1217 10.6078 9.8881 10.8961 9.8881H12.4586ZM12.7141 7.27026C13.1453 7.27026 13.4953 7.6214 13.4953 8.05405C13.4953 8.4867 13.1453 8.83783 12.7141 8.83783C12.2828 8.83783 11.9328 8.4867 11.9328 8.05405C11.9328 7.6214 12.282 7.27026 12.7141 7.27026Z" fill="#A6A9AB"></path></g></svg></button> <table title="Players - Spain" class="table table--small table--responsive table--theme margin--bottom-sm"><thead><tr><th class="align--center">'+
                   '#</th><th class="align--left">Player</th><th class="align--center"><span class="table-legend__short">P</span> <span class="table-legend__full">Points</span></th><th class="align--center"><span class="table-legend__short">SS</span> <span class="table-legend__full">Suspensions</span></th><th class="align--center"><span class="table-legend__short">RC</span> <span class="table-legend__full">Red Cards</span></th><th class="align--center"><span class="table-legend__short">S</span> <span class="table-legend__full">Shots</span></th><th class="align--center"><span class="table-legend__short">G</span> <span class="table-legend__full">Goals</span></th></tr></thead><tbody>';
           for (j = 0; j < nu.sastavi.length; j++) if (nu.sastavi[j].rbekipa == e)
           {
                st = nu.sastavi[j];
                if (st.p=="") { ime = st.ime; prezime = st.prezime; } else { ime = st.i; prezime = st.p; }
            sve += '<tr><td><span class="brand-value bold-value">'+st.dres+'</span></td> <td class="align--left"><a href="#" title="'+prezime+', '+ime+'" alt="'+prezime+', '+ime+'"><b>'+prezime+'</b>, '+ime+'</a></td>'+
            '<td class="align--center">'+(st.bodova?st.bodova:'')+'</td><td class="align--center">'+(st.iskljucenja?st.iskljucenja:'')+'</td><td class="align--center">'+(st.crvenih?st.crvenih:'')+'</td><td class="align--center">'+(st.sutp?st.sutp:'')+'</td><td class="align--center">'+(st.sutd?st.sutd:'')+'</td></tr>';
           }
           sve +='</tbody></table></div>';

          sve += '<div data-controledby="table-label-trigger-jVSANLJYf4Wk0bhjL9TjWw-2" class="table-responsive table-legend js-tablelabels"><button class="table-legend__trigger"><svg width="27" height="32" viewBox="0 0 27 31" fill="none" xmlns="http://www.w3.org/2000/svg" class="table-legend__trigger--on"><g><path d="M26 13.4952C26 19.0901 22.3214 23.8262 17.25 25.4184C16.0662 25.7901 14.1778 30 13.5 30C12.8223 30 10.9338 25.7901 9.75 25.4184C4.67862 23.8262 1 19.0901 1 13.4952C1 6.5943 6.59644 1 13.5 1C20.4036 1 26 6.5943 26 13.4952Z" fill="var(--theme-brand)" stroke="var(--theme-brand)"></path> <path d="M12.4586 9.8881C13.0336 9.8881 13.5 10.356 13.5 10.9329V17.7259C13.5 18.0144 13.7328 18.2487 14.0211 18.2487H15.5836C15.8711 18.2487 16.1047 18.4823 16.1047 18.7715C16.1047 19.0607 15.8719 19.2943 15.5836 19.2943H14.0211C13.1578 19.2943 12.4586 18.5928 12.4586 17.7267V10.9337H10.8961C10.6086 10.9337 10.375 10.7001 10.375 10.4109C10.375 10.1217 10.6078 9.8881 10.8961 9.8881H12.4586ZM12.7141 7.27026C13.1453 7.27026 13.4953 7.6214 13.4953 8.05405C13.4953 8.4867 13.1453 8.83783 12.7141 8.83783C12.2828 8.83783 11.9328 8.4867 11.9328 8.05405C11.9328 7.6214 12.282 7.27026 12.7141 7.27026Z" fill="white"></path></g></svg> <svg width="27" height="32" viewBox="0 0 27 31" fill="none" xmlns="http://www.w3.org/2000/svg" class="table-legend__trigger--off"><g><path d="M26 13.4952C26 19.0901 22.3214 23.8262 17.25 25.4184C16.0662 25.7901 14.1778 30 13.5 30C12.8223 30 10.9338 25.7901 9.75 25.4184C4.67862 23.8262 1 19.0901 1 13.4952C1 6.5943 6.59644 1 13.5 1C20.4036 1 26 6.5943 26 13.4952Z" fill="white" stroke="#A6A9AB"></path> <path d="M12.4586 9.8881C13.0336 9.8881 13.5 10.356 13.5 10.9329V17.7259C13.5 18.0144 13.7328 18.2487 14.0211 18.2487H15.5836C15.8711 18.2487 16.1047 18.4823 16.1047 18.7715C16.1047 19.0607 15.8719 19.2943 15.5836 19.2943H14.0211C13.1578 19.2943 12.4586 18.5928 12.4586 17.7267V10.9337H10.8961C10.6086 10.9337 10.375 10.7001 10.375 10.4109C10.375 10.1217 10.6078 9.8881 10.8961 9.8881H12.4586ZM12.7141 7.27026C13.1453 7.27026 13.4953 7.6214 13.4953 8.05405C13.4953 8.4867 13.1453 8.83783 12.7141 8.83783C12.2828 8.83783 11.9328 8.4867 11.9328 8.05405C11.9328 7.6214 12.282 7.27026 12.7141 7.27026Z" fill="#A6A9AB"></path></g></svg></button> <table title="Goalkeepers - Spain" class="table table--small table--responsive table--theme margin--bottom-sm"><thead><tr><th class="align--center">'+
                 '#</th><th class="align--left">Goalkeeper</th><th class="align--center"><span class="table-legend__short">SV</span> <span class="table-legend__full">Saves</span></th><th class="align--center"><span class="table-legend__short">SH</span> <span class="table-legend__full">Shots</span></th><th class="align--center"><span class="table-legend__short">SV%</span> <span class="table-legend__full">Save %</span></th></tr></thead> <tbody>';
             for (j = 0; j < nu.sastavi.length; j++) if ((nu.sastavi[j].rbekipa == e)&&((nu.sastavi[j].tipigraca==1)||(nu.sastavi[j].obranep>0))) {
                    st = nu.sastavi[j];
                    if (st.p=="") { ime = st.ime; prezime = st.prezime; } else { ime = st.i; prezime = st.p; }
                    sve +='<tr><td><span class="brand-value bold-value">'+st.dres+'</span></td> <td class="align--left"><a href="#" title="'+prezime+', '+ime+'" alt="'+prezime+', '+ime+'"><b>'+prezime+'</b>, '+ime+'</a></td>'+
            '<td class="align--center">'+st.obraned+'</td><td class="align--center">'+st.obranep+'</td><td class="align--center">'+(st.obranep?(st.obraned/st.obranep*100).toFixed(0):'')+'</td></tr>';
             }
            sve += '</tbody></table></div>';

            sve += '<div data-controledby="table-label-trigger-jVSANLJYf4Wk0bhjL9TjWw-3" class="table-responsive table-legend js-tablelabels"><button class="table-legend__trigger"><svg width="27" height="32" viewBox="0 0 27 31" fill="none" xmlns="http://www.w3.org/2000/svg" class="table-legend__trigger--on"><g><path d="M26 13.4952C26 19.0901 22.3214 23.8262 17.25 25.4184C16.0662 25.7901 14.1778 30 13.5 30C12.8223 30 10.9338 25.7901 9.75 25.4184C4.67862 23.8262 1 19.0901 1 13.4952C1 6.5943 6.59644 1 13.5 1C20.4036 1 26 6.5943 26 13.4952Z" fill="var(--theme-brand)" stroke="var(--theme-brand)"></path> <path d="M12.4586 9.8881C13.0336 9.8881 13.5 10.356 13.5 10.9329V17.7259C13.5 18.0144 13.7328 18.2487 14.0211 18.2487H15.5836C15.8711 18.2487 16.1047 18.4823 16.1047 18.7715C16.1047 19.0607 15.8719 19.2943 15.5836 19.2943H14.0211C13.1578 19.2943 12.4586 18.5928 12.4586 17.7267V10.9337H10.8961C10.6086 10.9337 10.375 10.7001 10.375 10.4109C10.375 10.1217 10.6078 9.8881 10.8961 9.8881H12.4586ZM12.7141 7.27026C13.1453 7.27026 13.4953 7.6214 13.4953 8.05405C13.4953 8.4867 13.1453 8.83783 12.7141 8.83783C12.2828 8.83783 11.9328 8.4867 11.9328 8.05405C11.9328 7.6214 12.282 7.27026 12.7141 7.27026Z" fill="white"></path></g></svg> <svg width="27" height="32" viewBox="0 0 27 31" fill="none" xmlns="http://www.w3.org/2000/svg" class="table-legend__trigger--off"><g><path d="M26 13.4952C26 19.0901 22.3214 23.8262 17.25 25.4184C16.0662 25.7901 14.1778 30 13.5 30C12.8223 30 10.9338 25.7901 9.75 25.4184C4.67862 23.8262 1 19.0901 1 13.4952C1 6.5943 6.59644 1 13.5 1C20.4036 1 26 6.5943 26 13.4952Z" fill="white" stroke="#A6A9AB"></path> <path d="M12.4586 9.8881C13.0336 9.8881 13.5 10.356 13.5 10.9329V17.7259C13.5 18.0144 13.7328 18.2487 14.0211 18.2487H15.5836C15.8711 18.2487 16.1047 18.4823 16.1047 18.7715C16.1047 19.0607 15.8719 19.2943 15.5836 19.2943H14.0211C13.1578 19.2943 12.4586 18.5928 12.4586 17.7267V10.9337H10.8961C10.6086 10.9337 10.375 10.7001 10.375 10.4109C10.375 10.1217 10.6078 9.8881 10.8961 9.8881H12.4586ZM12.7141 7.27026C13.1453 7.27026 13.4953 7.6214 13.4953 8.05405C13.4953 8.4867 13.1453 8.83783 12.7141 8.83783C12.2828 8.83783 11.9328 8.4867 11.9328 8.05405C11.9328 7.6214 12.282 7.27026 12.7141 7.27026Z" fill="#A6A9AB"></path></g></svg></button> <table title="Team Officials - Spain" class="table table--small table--responsive table--theme margin--bottom-sm"><thead><tr><th class="align--center">'+
                   '#</th><th class="align--left">Team Official</th><th class="align--center"><span class="table-legend__short">YC</span> <span class="table-legend__full">Yellow Cards</span></th><th class="align--center"><span class="table-legend__short">2M</span> <span class="table-legend__full">2 Min</span></th><th class="align--center"><span class="table-legend__short">RC</span> <span class="table-legend__full">Red Cards</span></th></tr></thead><tbody> ';
            
             for (j = 0; j < su.length; j++) if (su[j].rbekipa == e) {
               sve +='<tr><td><span class="brand-value bold-value">'+su[j].oznaka+'</span></td> <td class="align--left"><a href="#" title="'+su[j].p+', '+su[j].i+'" alt="'+su[j].p+', '+su[j].i+'"><b>'+su[j].p+'</b>, '+su[j].i+'</a></td>'+
                '</tr>';
             }
            sve += '</tbody></table></div>';


            sve += '</div>';
          }
          sve += '</div>';

        sve += '<div class="match-officials-wrapper">';
        sve += '<div class="match-officials"><div class="match-officials-headline">Referees</div><div class="match-officials-inner">';
        for  (j = 0; j < nu.sudionici.length; j++) if ((nu.sudionici[j].tip == 3) && (nu.sudionici[j].p != '') && (nu.sudionici[j].detaljno == null))
          sve += '<div class="match-officials-item"><img alt="" data-src="/frontend.kw/dist/assets/img/flags/'+nu.sudionici[j].kr+'.svg" class="match-officials-flag" src="/frontend.kw/dist/assets/img/flags/'+nu.sudionici[j].kr+'.svg" lazy="loaded"> <span class="match-officials-person"><b>'+nu.sudionici[j].p+'</b>, '+nu.sudionici[j].i+'</span></div>';
        sve += '</div></div>';
        sve += '<div class="match-officials"><div class="match-officials-headline">Delegates</div><div class="match-officials-inner">';

        for  (j = 0; j < nu.sudionici.length; j++) if (nu.sudionici[j].tip == 4) 
          sve += '<div class="match-officials-item"><img alt="" data-src="/frontend.kw/dist/assets/img/flags/'+nu.sudionici[j].kr+'.svg" class="match-officials-flag" src="/frontend.kw/dist/assets/img/flags/'+nu.sudionici[j].kr+'.svg" lazy="loaded"> <span class="match-officials-person"><b>'+nu.sudionici[j].p+'</b>, '+nu.sudionici[j].i+'</span></div>';

        sve += '</div></div>';
        sve += '</div>';


        sve += '</div>';

        sve += '<div id="default_content_333" aria-labelledby="tab-333" role="tabpanel" class="tab-content js-tab-content'+(trtabEHF==1?' is--active':'')+'">';

        sve += '<div class="component-headline-wrapper padding--top-xs"><div class="component-headline-inner"><h2 class="component-headline">Match Statistics</h2></div></div>';

        sve += '<div class="match-statistic">';

        if ((stu[1].s1p+stu[1].s2p>0+stu[1].spp>0)&&(stu[2].s1p+stu[2].s2p>0+stu[2].spp>0))
        {
          for (e = 1; e < 3; e++) 
            stu[e].pst = ((stu[e].s1d+stu[e].s2d+stu[e].spd)/(stu[e].s1p+stu[e].s2p+stu[e].spp)*100).toFixed(0);
          sve += '<div class="statistic statistic--circles"><svg viewBox="0 0 36 36" class="statistic-circle"><path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" class="circle-bg"></path> <path stroke-dasharray="'+stu[1].pst+', 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" class="circle team-1" style="transform: translateX(100%) scaleX(-1);"></path> <text x="18" y="20.35" class="percentage">'+stu[1].pst+'%</text></svg><span class="statistic-title">Shot Efficiency</span> <svg viewBox="0 0 36 36" class="statistic-circle"><path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" class="circle-bg"></path> <path stroke-dasharray="'+stu[2].pst+', 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" class="circle team-2"></path> <text x="18" y="20.35" class="percentage">'+stu[2].pst+'%</text></svg> </div>';

        //  sve += '<div class="statistic"><span class="statistic-title">Total Shots</span> <div class="statistic-graphic"><span class="value">'+(stu[1].s1p+stu[1].s2p+stu[1].spp)+'</span> <div class="statistic-line"><div class="team-1 js-statistic-line" style="width: '+100*(stu[1].s1p+stu[1].s2p+stu[1].spp)/(stu[1].s1p+stu[1].s2p+stu[1].spp+stu[2].s1p+stu[2].s2p+stu[2].spp)+'%;"></div> <div class="team-2 js-statistic-line" style="width: '+100*(stu[2].s1p+stu[2].s2p+stu[2].spp)/(stu[1].s1p+stu[1].s2p+stu[1].spp+stu[2].s1p+stu[2].s2p+stu[2].spp)+'%;"></div></div> <span class="value">'+(stu[2].s1p+stu[2].s2p+stu[2].spp)+'</span></div></div>';
          sve += '<div class="statistic"><span class="statistic-title">2-point Shots</span> <div class="statistic-graphic"><span class="value">'+(stu[1].s2p)+'</span> <div class="statistic-line"><div class="team-1 js-statistic-line" style="width: '+(stu[1].s2p+stu[2].s2p>0?100*(stu[1].s2p)/(stu[1].s2p+stu[2].s2p):0)+'%;"></div> <div class="team-2 js-statistic-line" style="width: '+(stu[1].s2p+stu[2].s2p>0?100*(stu[2].s2p)/(stu[1].s2p+stu[2].s2p):0)+'%;"></div></div> <span class="value">'+(stu[2].s2p)+'</span></div></div>';
          sve += '<div class="statistic"><span class="statistic-title">2-point Goals</span> <div class="statistic-graphic"><span class="value">'+(stu[1].s2d)+'</span> <div class="statistic-line"><div class="team-1 js-statistic-line" style="width: '+(stu[1].s2d+stu[2].s2d>0?100*(stu[1].s2d)/(stu[1].s2d+stu[2].s2d):0)+'%;"></div> <div class="team-2 js-statistic-line" style="width: '+(stu[1].s2d+stu[2].s2d>0?100*(stu[2].s2d)/(stu[1].s2d+stu[2].s2d):0)+'%;"></div></div> <span class="value">'+(stu[2].s2d)+'</span></div></div>';
          sve += '<div class="statistic"><span class="statistic-title">1-point Shots</span> <div class="statistic-graphic"><span class="value">'+(stu[1].s1p)+'</span> <div class="statistic-line"><div class="team-1 js-statistic-line" style="width: '+(stu[1].s1p+stu[2].s1p>0?100*(stu[1].s1p)/(stu[1].s1p+stu[2].s1p):0)+'%;"></div> <div class="team-2 js-statistic-line" style="width: '+(stu[1].s1p+stu[2].s1p>0?100*(stu[2].s1p)/(stu[1].s1p+stu[2].s1p):0)+'%;"></div></div> <span class="value">'+(stu[2].s1p)+'</span></div></div>';
          sve += '<div class="statistic"><span class="statistic-title">1-point Goals</span> <div class="statistic-graphic"><span class="value">'+(stu[1].s1d)+'</span> <div class="statistic-line"><div class="team-1 js-statistic-line" style="width: '+(stu[1].s1d+stu[2].s1d>0?100*(stu[1].s1d)/(stu[1].s1d+stu[2].s1d):0)+'%;"></div> <div class="team-2 js-statistic-line" style="width: '+(stu[1].s1d+stu[2].s1d>0?100*(stu[2].s1d)/(stu[1].s1d+stu[2].s1d):0)+'%;"></div></div> <span class="value">'+(stu[2].s1d)+'</span></div></div>';
          sve += '<div class="statistic"><span class="statistic-title">Penalty Shots</span> <div class="statistic-graphic"><span class="value">'+(stu[1].spp)+'</span> <div class="statistic-line"><div class="team-1 js-statistic-line" style="width: '+(stu[1].spp+stu[2].spp>0?100*(stu[1].spp)/(stu[1].spp+stu[2].spp):0)+'%;"></div> <div class="team-2 js-statistic-line" style="width: '+(stu[1].spp+stu[2].spp>0?100*(stu[2].spp)/(stu[1].spp+stu[2].spp):0)+'%;"></div></div> <span class="value">'+(stu[2].spp)+'</span></div></div>';
          sve += '<div class="statistic"><span class="statistic-title">Penalty Goals</span> <div class="statistic-graphic"><span class="value">'+(stu[1].spd)+'</span> <div class="statistic-line"><div class="team-1 js-statistic-line" style="width: '+(stu[1].spd+stu[2].spd>0?100*(stu[1].spd)/(stu[1].spd+stu[2].spd):0)+'%;"></div> <div class="team-2 js-statistic-line" style="width: '+(stu[1].spd+stu[2].spd>0?100*(stu[2].spd)/(stu[1].spd+stu[2].spd):0)+'%;"></div></div> <span class="value">'+(stu[2].spd)+'</span></div></div>';
          sve += '<div class="statistic"><span class="statistic-title">Turnovers</span> <div class="statistic-graphic"><span class="value">'+(stu[1].izg)+'</span> <div class="statistic-line"><div class="team-1 js-statistic-line" style="width: '+(stu[1].izg+stu[2].izg>0?100*(stu[1].izg)/(stu[1].izg+stu[2].izg):0)+'%;"></div> <div class="team-2 js-statistic-line" style="width: '+(stu[1].izg+stu[2].izg>0?100*(stu[2].izg)/(stu[1].izg+stu[2].izg):0)+'%;"></div></div> <span class="value">'+(stu[2].izg)+'</span></div></div>';
          sve += '<div class="statistic"><span class="statistic-title">Suspensions</span> <div class="statistic-graphic"><span class="value">'+(stu[1].isk)+'</span> <div class="statistic-line"><div class="team-1 js-statistic-line" style="width: '+(stu[1].isk+stu[2].isk>0?100*(stu[1].isk)/(stu[1].isk+stu[2].isk):0)+'%;"></div> <div class="team-2 js-statistic-line" style="width: '+(stu[1].isk+stu[2].is>0?100*(stu[2].isk)/(stu[1].isk+stu[2].isk):0)+'%;"></div></div> <span class="value">'+(stu[2].isk)+'</span></div></div>';
          sve += '<div class="statistic"><span class="statistic-title">Red Cards</span> <div class="statistic-graphic"><span class="value">'+(stu[1].crv)+'</span> <div class="statistic-line"><div class="team-1 js-statistic-line" style="width: '+(stu[1].crv+stu[2].crv?100*(stu[1].crv)/(stu[1].crv+stu[2].crv):0)+'%;"></div> <div class="team-2 js-statistic-line" style="width: '+(stu[1].crv+stu[2].crv?100*(stu[2].crv)/(stu[1].crv+stu[2].crv):0)+'%;"></div></div> <span class="value">'+(stu[2].crv)+'</span></div></div>';
        }
          

        sve += '</div>';

        sve += '</div>';
    

        sve += '<div id="default_content_444" aria-labelledby="tab-444" role="tabpanel" class="tab-content js-tab-content'+(trtabEHF==2?' is--active':'')+'"></div>';
        
        sve += '</div></div></div>';
        x.innerHTML = sve;
    });
}

function RUtakmica(x, d, klijent) {
    if (d[2].substring(0, 1) == "*") d[2] = getQueryVariable(d[2].slice(1));
//    if ((!(d[2]))&&(klijent.paramID)) d[2] = getLastParam();
//alert(d[2]);
    if ((!(d[2]))&&(klijent.paramID)) d[2] = getParam(4);
    //alert(d[2]);
    if (klijent.eksterniID) dodatak = "e_"; else dodatak = "";
    jQuery.get(klijent.dataDir + "utakmice/" + dodatak + d[2] + ".js?" + new Date().getTime(), function (data, status) {
        eval("nu = " + data); r = nu.role[0]; u = nu.ut[0];
//        alert(u);
        ns = headerUtakmice((r?r.r1:null), (r?r.r2:null), r.status, r.period, u.n1, u.n2, r.minuta, r.sekundi, u.ekipa1, u.ekipa2, u.k1, u.k2, u.v1, u.v2, u.dr1, u.dr2, nu.dokumenti, u.broj);
        if (getQueryVariable("uredjaj")=="1") ns+="<div>Uređaj "+nu.role[0].uredjaj+"</div>";
        if (klijent.odvojeniHeader)
        {
            $$("gameinfo").innerHTML = ns; ns = "";
        }
        if (nu.dokumenti.length > 0) {
            ns += "<div class=\"ts-w-livescore-downloads\"><strong class=\"ts-w-livescore-downloads__label\">"+sviprijevodi[klijent.jezik].preuzmitePDF.toUpperCase()+":</strong>";
            for (i = 0; i < nu.dokumenti.length; i++)
            {
                el = "";
                if (nu.dokumenti[i].eksternilink) el = nu.dokumenti[i].eksternilink;
                ns += "<span class=\"ts-w-livescore-downloads__option\"><a href=\"" + (el.length>0?el: klijent.dataDir + "\\pdf\\" + u.broj + "\\" + nu.dokumenti[i].tip + ".pdf")+"\" target=_new>" + dokumentiNazivi[klijent.jezik][nu.dokumenti[i].tip] + "</a></span>";
            }
            ns += "</div>";
        }
        ns += "<div class=\"sp_sl-l-row\"> ";
        ns += "<div class=\"sp_sl-l-col--12 sp_sl-l-md-col--8\">";
        kol = koloneRole[r.rola];
            for (i = 0; i < kol.length; i++) 
            {
                if ((kol[i].u != null))
                {
                  kol[i].moze=0;
                  if (klijent.utakmica != undefined) kol[i].moze = eval("klijent."+kol[i].u);
                 } else kol[i].moze = 1;
            }
        for (var e = 1; e < 3; e++) {
            ns += "<div class=\"ts-w-livescore-team-block\">";
            if (e == 1)
                ns += headerTima(u.n1, r.r1, u.ekipa1, u.k1, u.broj, u.v1, u.dr1); else
                ns += headerTima(u.n2, r.r2, u.ekipa2, u.k2, u.broj, u.v2, u.dr2);
            var ks = 2;
            if (klijent.slikeIgraca) ks++;
            var ksg = ks;
            if (klijent.pozicijeIgraca) ks++;
            ns += "<div class=\"tablicaigraca\">";
            ns += "<table width=\"100%\" border=\"0\" class=\"ts-w-livescore-team\"><thead><tr><th class=\"ts-w-livescore-team__player\" colspan=\"" + ks+ "\" scope=\"col\">"+sviprijevodi[klijent.jezik].igrac+"</th>";
            for (i = 0; i < kol.length; i++) if (kol[i].moze)
              {
                ns += "<th scope=\"col\" " + (kol[i].o == 0 ? " class=\"ts-w-livescore-team__prosirena\"" : "") + ">" + kol[i].n[klijent.jezik] + "</th>";
              }
            ns += "</tr></thead>";
            ns += "<tbody>";
            for (j = 0; j < nu.sastavi.length; j++) if (nu.sastavi[j].rbekipa == e) {
                st = nu.sastavi[j];
                if (st.sutp) st.sut = st.sutd + "/" + st.sutp; else st.sut = "";
                if (st.sutizvanap) st.sut9 = st.sutizvanad + "/" + st.sutizvanap; else st.sut9 = "";
                if (st.sutcrtap) st.sut6 = st.sutcrtad + "/" + st.sutcrtap; else st.sut6 = "";
                if (st.sutkrilop) st.sutk = st.sutkrilod + "/" + st.sutkrilop; else st.sutk = "";
                if (st.sutkontrap) st.sutkn = st.sutkontrad + "/" + st.sutkontrap; else st.sutkn = "";
                if (st.sutsedmeracp) st.sut7 = st.sutsedmeracd + "/" + st.sutsedmeracp; else st.sut7 = "";
                ns += "<tr id=\"sastav_" + st.broj + "\"><td  class=\"ts-w-livescore-team__player-number\" id=\"sastavdres_" + st.broj + "\">" + (st.dres ? st.dres : "") + (klijent.slikeIgraca ? "<td  class=\"ts-w-livescore-team__player-avatar\" id=\"sastavslika_" + st.broj + "\"><img src=\""+klijent.fotoDir+st.sl+"\"></td>" : "") +
                    (klijent.pozicijeIgraca?"<td class=\"ts-w-livescore-team__player-position\" title=\""+pozicijeDulje[klijent.jezik][st.pz]+"\">"+pozicijeKrace[klijent.jezik][st.pz]+"</td>":"")+"<td class=\"ts-w-livescore-team__player-name\" id=\"sastavip_" + st.broj + "\">" +((klijent.linkigraci)&&(klijent.linkigraci!="")?"<a href=\""+klijent.linkigraci+st.igrac+"\\"+st.igs+"\\\">":"")+ (st.p==""?st.ime+" "+st.prezime : st.i + " " + st.p)+((klijent.linkigraci)&&(klijent.linkigraci!="")?"</a>":"") + "</td>";
                for (i = 0; i < kol.length; i++)  if (kol[i].moze) {
                    ns += "<td " + (kol[i].o == 0 ? " class=\"ts-w-livescore-team__prosirena\"" : "") + ">" + ((st[kol[i].p] == "0" || st[kol[i].p] == null) ? "" : st[kol[i].p]) + "</td>";
                }
                ns += "</tr>";
            }

            //            ns += "<tr id=\"xx\"><td class=\"ts-w-livescore-team__player-number\" id=\"sastavdres211884\">4</td><td class=\"ts-w-livescore-team__player-avatar\" id=\"sastavslika211884\"></td><td class=\"ts-w-livescore-team__player-name\" id=\"sastavip211884\">Filip Vistorop</td><td>1/2</td><td>1</td><td></td><td></td><td></td></tr>";
            ns += "</tbody></table>";
            ns += "</div>";
            if (r.rola == 0)
            {
                ns += "<div class=\"tablicaigraca\">";
                ns += "<table width=\"100%\" border=\"0\" class=\"ts-w-livescore-team\"><thead><tr><th class=\"ts-w-livescore-team__player\" colspan=\"" + ksg + "\" scope=\"col\">"+sviprijevodi[klijent.jezik].igrac+"</th>";
                for (i = 0; i < koloneGolman.length; i++) ns += "<th scope=\"col\" " + (koloneGolman[i].o == 0 ? " class=\"ts-w-livescore-team__prosirena\"" : "") + ">" + koloneGolman[i].n[klijent.jezik] + "</th>";
                ns += "</tr></thead>";
                ns += "<tbody>";
                for (j = 0; j < nu.sastavi.length; j++) if ((nu.sastavi[j].rbekipa == e)&&((nu.sastavi[j].tipigraca==1)||(nu.sastavi[j].obranep>0))) {
                    st = nu.sastavi[j];
                    if (st.obranep) st.obrane = st.obraned + "/" + st.obranep; else st.obrane = "";
                    if (st.obraneizvanap) st.obrane9 = st.obraneizvanad + "/" + st.obraneizvanap; else st.obrane9 = "";
                    if (st.obranecrtap) st.obrane6 = st.obranecrtad + "/" + st.obranecrtap; else st.obrane6 = "";
                    if (st.obranekrilop) st.obranek = st.obranekrilod + "/" + st.obranekrilop; else st.obranek = "";
                    if (st.obranekontrap) st.obranekn = st.obranekontrad + "/" + st.obranekontrap; else st.obranekn = "";
                    if (st.obranesedmeracp) st.obrane7 = st.obranesedmeracd + "/" + st.obranesedmeracp; else st.obrane7 = "";
                    ns += "<tr id=\"sastav_" + st.broj + "\"><td class=\"ts-w-livescore-team__player-number\" id=\"sastavdres_" + st.broj + "\">" + (st.dres ? st.dres : "") + (klijent.slikeIgraca ? "<td class=\"ts-w-livescore-team__player-avatar\" id=\"sastavslika_" + st.broj + "\"><img src=\""+klijent.fotoDir+st.sl+"\"></td>" : "") +
                        "<td class=\"ts-w-livescore-team__player-name\" id=\"sastavip_" + st.broj + "\">" +((klijent.linkigraci)&&(klijent.linkigraci!="")?"<a href=\""+klijent.linkigraci+st.igrac+"\\"+st.igs+"\\\">":"")+ (st.p==""?st.ime+" "+st.prezime : st.i + " " + st.p) +((klijent.linkigraci)&&(klijent.linkigraci!="")?"</a>":"")+ "</td>";
                    for (i = 0; i < koloneGolman.length; i++) {
                        ns += "<td " + (koloneGolman[i].o == 0 ? " class=\"ts-w-livescore-team__prosirena\"" : "") + ">" + ((st[koloneGolman[i].p] == "0" || st[koloneGolman[i].p] == null) ? "" : st[koloneGolman[i].p]) + "</td>";
                    }
                    ns += "</tr>";
                }
                ns += "</tbody></table>";
                ns += "</div>";
        
            }
            ns += "</div>";
        }
        ns += "</div>";
        ns += "<div class=\"sp_sl-l-col--12 sp_sl-l-md-col--4 sp_sidebar\">";
        ns += "<div class=\"sp_sl-c-section sp_sl-c-section--type-1 sp_sl-c-section--type-2 sp_sl-c-section--type-3\"><h4 class=\"sp_sl-c-section__title\">"+prijevodi[klijent.jezik][10]+"</h4><div class=\"sl-c-section__body\">";
        ns += "<table width=\"100%\" border=\"0\" class=\"ts-w-goals\"><tbody id=\"dogadjaji_" + nu.ut.broj + "\">";
        for (j = 0; j < nu.dogadjaji.length; j++) {
            pg = "<td></td>";
            dg = nu.dogadjaji[j]; if (dg.e == 1) { kl = u.k1; ek = u.ekipa1; nz = u.n1; vr = u.v1; dr = u.dr1; } else { kl = u.k2; ek = u.ekipa2; nz = u.n2;vr = u.v2; dr = u.dr2; }
            if (dg.td == 0) {
                if (r.rola == 0) {
                    if (dg.ish == 0) akcija = ishodi[klijent.jezik][0] + ((dg.ps <= 2)&&(dg.ss != null) ? " " + strane[klijent.jezik][dg.ss] : "") + " " + (dg.ps==null?'':pozicije[klijent.jezik][dg.ps]); else
                        akcija = tipovidogadjaja[klijent.jezik][dg.td] + " " + (dg.ps <= 2 ? " " + strane[klijent.jezik][dg.ss] : "") + " " + pozicije[klijent.jezik][dg.ps] + " " + ishodi[klijent.jezik][dg.ish];
                    if ((dg.ish == 0) || (dg.ish == 4)) {
                        pozicijagol = pozicijeugolu[dg.pz];
                        if (pozicijagol)
                        pg = "<td class=\"ts-w-goals__position\"><div title=\""+pozicijagol.toLowerCase()+"\" data-position=\""+pozicijagol.toLowerCase()+"\" class=\"ts-w-goal-positions\"><span></span><span></span><span></span>";
//                        pg = pozicijagol.toLowerCase();/* else pg ="np"+dg.pz;*/
                    }
                } else {
                    if (dg.ish == 0) akcija = ishodi[klijent.jezik][0] + (dg.ps == 3 ? " " + pozicije[klijent.jezik][dg.ps] : ""); else
                        akcija = pozicije[klijent.jezik][dg.ps] + " promašaj";
                }

            } else akcija = tipovidogadjaja[klijent.jezik][dg.td];
            ss = nu.sastavi.find(x => x.igrac == dg.ig);
            if (ss) igs = ss.igs; else igs = 0;
            ns += "<tr id=\"dogadjajred_" + dg.broj + "\"><td class=\"ts-w-goals__minute\">" + dg.vr + "</td>" +
                "<td class=\"ts-w-goals__team\">"+(klijent.bezlogotipa?"":"<img src=\"" + logo(ek, kl, vr, dr) + ".png\" width=\"25\" height=\"25\" " + (klijent.wordpressispravak ? " style=\"margin-bottom: 0px;margin-left:0px;\"" : "") + " alt=\"" + nz + "\" title=\"" + nz + "\">")+"</td>" + "<td class=\"ts-w-goals__time " + ((dg.td == 0) && (dg.ish == 0) ? " goal" : "") + "\">" + ((dg.td == 0) && (dg.ish == 0) ? dg.r1 + ":" + dg.r2 : "") + "</td>" +
                "<td class=\"ts-w-goals__event\">" + (dg.ekp ? nz : ((klijent.linkigraci)&&(klijent.linkigraci!="")?"<a href=\""+klijent.linkigraci+dg.ig+"\\"+igs+"\\\">":"") + dg.i.substring(0, 1) + ". " + dg.p + ((klijent.linkigraci)&&(klijent.linkigraci!="")?"</a>":"")) + " " + akcija + "</td></div></td>"+(klijent.pozicijagol?pg:"")+"</tr>";

        }
        ns += "</tbody></table>";
        ns += "</div></div>";
        ns += "</div>";
        ns += "</div>";
        var pr = "";
        var rs = false;
        if (nu.prijenosi) for (i=0; i<nu.prijenosi.length; i++) if (nu.prijenosi[i].link!="") pr = "<iframe src=\""+nu.prijenosi[i].link+"\" frameborder=\"0\" allowfullscreen class=\"sp_youtubevideo\" width=\"560\" height=\"315\"></iframe>";
        if (x.innerHTML == "") 
        {
            x.innerHTML = "<span id=\"sp_utst_"+d[2]+"\" class=\"sp_youtubecontainer\">"+pr+"</span><span id=\"sp_ut_"+d[2]+"\"></span>";
            if (pr != "" ) rs = true;
        }
        if (klijent.transliteracija == 1) ns = transliterateHtmlLatinToMkCyrillic(ns);
        $$("sp_ut_"+d[2]).innerHTML = ns;
            
        if (rs) 
        {
//            window.resizeTo(window.width-1, window.height);window.resizeTo(window.width, window.height);
        }

    });
}

function MatchInfo(x, d, klijent) {
    if (d[2].substring(0, 1) == "*") d[2] = getQueryVariable(d[2].slice(1));
//    if ((!(d[2]))&&(klijent.paramID)) d[2] = getLastParam();
//alert(d[2]);
    if ((!(d[2]))&&(klijent.paramID)) d[2] = getParam(4);
    //alert(d[2]);
    if (klijent.eksterniID) dodatak = "e_"; else dodatak = "";
    jQuery.get(klijent.dataDir + "utakmice/" + dodatak + d[2] + ".js?" + new Date().getTime(), function (data, status) {
        eval("nu = " + data); r = nu.role[0]; u = nu.ut[0];
        ns = headerUtakmice((r?r.r1:null), (r?r.r2:null), (r?r.status:null), (r?r.period:null), u.n1, u.n2, (r?r.minuta:null), (r?r.sekundi:null), u.ekipa1, u.ekipa2, u.k1, u.k2, u.v1, u.v2, u.dr1, u.dr2, nu.dokumenti, u.broj);
        if (getQueryVariable("uredjaj")=="1") ns+="<div>Uređaj "+nu.role[0].uredjaj+"</div>";
        if (klijent.odvojeniHeader)
        {
            $$("gameinfo").innerHTML = ns; ns = "";
        }

        jQuery.get(klijent.dataDir + "svanatjecanja" + klijent.licenca + ".js?" + new Date().getTime(), function (data, status) {
            eval(data);
            svanatjecanja = natjecanja;
            var op = "";
            nt = [];
            var utsve = [];
            var n = 0;
            for (i = 0; i < natjecanja.length; i++)
                if (natjecanja[i].tipnatjecanja == parseInt(d[3])) nt.push({broj: natjecanja[i].broj, ucitano: 0});
            var suci = "";kolo = "";mnaziv = ""; mmjesto = "";
            var tv;
            for (i = 0; i < nt.length; i++)
            {
                jQuery.get(klijent.dataDir + "natjecanje" + nt[i].broj + ".js?" + new Date().getTime(), function (data, status) {
                    eval(data);
                    for (j = 0; j < natjecanjeobjekt.lige.length; j++)
                    {
                        ut = natjecanjeobjekt.lige[j].utakmice;
                        for (k = 0; k < ut.length; k++)
                        {
                            if ((ut[k].br1==u.ekipa1)&&(ut[k].br2==u.ekipa2)||(ut[k].br1==u.ekipa2)&&(ut[k].br2==u.ekipa1))
                            if ((Date.parse(ut[k].pc)<Date.parse(u.pocetak))&&(ut[k].ts==3))
                            utsve.push(ut[k]);
                            if (ut[k].broj == u.broj)
                            {
                                sd = natjecanjeobjekt.lige[j].sudionici;
                                for (s = 0; s < sd.length; s++) if ((sd[s].u == u.broj)&&(sd[s].t == 3))
                                {
                                    if (sd[s].rb == 1) suci = sd[s].i+" "+sd[s].p+suci;
                                    if (sd[s].rb == 2) suci = suci+" "+sviprijevodi[klijent.jezik].and+" "+sd[s].i+" "+sd[s].p;
                                }
                                if (natjecanjeobjekt.lige[j].t == 1)
                                {
                                    kl = natjecanjeobjekt.lige[j].kola.find (xx => xx.r == ut[k].kolo);
                                    if (kl) kolo = kl.n;
                                } else kolo = ut[k].kolo;
                                mnaziv = ut[k].mnaziv; mmjesto = ut[k].mmjesto;
                                tv = natjecanjeobjekt.tvprijenosi;
                            }
                        }
                    }
                    nat = nt.find(xx => xx.broj == natjecanjeobjekt.broj);
                    nat.ucitano = 1;
                    sveucitano = 1;
                    for (j = 0; j < nt.length; j++) if (nt[j].ucitano == 0) sveucitano = 0;
                    if (sveucitano)
                    {

                        rz = "<div class=\"sp_sl-l-row\"><div class=\"sp_sl-l-col--12 sp_sl-l-md-col--4\">";
                        rz += "<div class=\"content-box\"><h4 class=\"content-box__title\">"+sviprijevodi[klijent.jezik].sluzbenicidvorana+"</h4><div class=\"entry__content content-box__content\">"+
                            "<p>"+sviprijevodi[klijent.jezik].kolo+": "+kolo+"</p>"+(suci!=""?"<p>"+sviprijevodi[klijent.jezik].suci+": "+suci+"</p>":"")+(mnaziv !=""?"<p>"+sviprijevodi[klijent.jezik].dvorana+": "+mnaziv+(mmjesto!=""?", "+mmjesto:"")+"</p>":"")+"</div></div></div>";
                        rz += "<div class=\"sp_sl-l-col--12 sp_sl-l-md-col--4\"><div class=\"content-box\"><h4 class=\"content-box__title\">"+sviprijevodi[klijent.jezik].tvprijenosi+"</h4><div class=\"entry__content content-box__content\">"+
                              "<table class=\"ts-w-table ts-w-table--stations\"><tbody>";
                        if (tv)
                        {
                            for (k = 0; k < tv.length; k++) if (tv[k].utakmica == u.broj)
                            {
                                rz +="<tr><td class=\"ts-w-table__flag\"><img src=\""+klijent.zastave+tv[k].kraticaiso+".png\" alt=\""+tv[k].kratica+"\"></td>"+
                                "<td class=\"ts-w-table__station-name\">"+tv[k].naziv+(tv[k].kratica?" ("+tv[k].kratica+")":"")+"</td>"
                                "</tr>";
                            }
                        }
                        rz += "</tbody></table></div></div></div>";
                        rz += "<div class=\"sp_sl-l-col--12 sp_sl-l-md-col--4\"><div class=\"content-box\"><h4 class=\"content-box__title\">"+sviprijevodi[klijent.jezik].medjusobneranije+"</h4><div class=\"entry__content content-box__content\">";
                        utsve.sort(dynamicSort("pc"));
                        for (k = 0; k < utsve.length; k++)
                            rz += LiveUtakmica(utsve[k], klijent, 1);
                        rz += "</div></div></div>";
                        rz += "</div>";
                        x.innerHTML = rz;
                    }
                });
            }
        });
    

    });
}

function Utakmica(x, d, klijent) {
    jQuery.get("https://www.sportinfocentar2.com/snimljeno/utakmice/" + d[2] + "_" + d[3] + "/" + d[4] + "/k" + d[5] + ".js", function (data, status) {
        eval("ut = " + data);
        if (ut.u[0].r1 > ut.u[0].r2) wl = "game-info--win-left game-info--lose-right"; else
            if (ut.u[0].r2 > ut.u[0].r1) wl = "game-info--win-right game-info--lose-left"; else wl = "";
        ns = "<div class=\"game-info sp_sl-u-flex--column sp_sl-u-sm-flex--row " + wl + "\"><div class=\"game-info__item game-info__item--team game-info__item--team-left\">" +
            "<div class=\"game-team\"><div class=\"game-team__img\"><span class=\"game-team__logo\" title=\"" + ut.u[0].n1 + "\"><img src=\"" + klijent.logoDir + ut.u[0].ekipa1 + ".png\">" +
            "</span></div><div class=\"game-team__info\"><h3 class=\"game-team__name\">" + ut.u[0].n1 + "</h3><p class=\"game-team__summary\"></p></div></div></div><div class=\"game-info__item" +
            " game-info__item--score\"><div class=\"game-score\"><div class=\"game-score__title\">" + statusi[ut.u[0].status] + "</div><div class=\"game-score__score\"><div class=\"game-score__result\">" +
            ut.u[0].r1 + ":" + ut.u[0].r2 + "</div></div></div></div><div class=\"game-info__item game-info__item--team game-info__item--team-right\"><div class=\"game-team\"><div class=\"game-team__info\">" +
            "<h3 class=\"game-team__name\">" + ut.u[0].n2 + "</h3><p class=\"game-team__summary\" id=\"akcije2\"></p></div><div class=\"game-team__img\"><span class=\"game-team__logo\" title=\"" + ut.u[0].n2 +
            "\"><img src=\"" + klijent.logoDir + ut.u[0].ekipa2 + ".png\"></span></div></div></div></div>";
        ns += "<table width=\"100%\" class=\"ts-w-livescore-team\"><thead><tr><th class=\"ts-w-livescore-team__player\" colspan=\"2\" scope=\"col\">Sastavi</th></tr></thead></table>";
        ns += "<table width=\"100%\"><tr>";

        izvor = 188;

        ns += IspisiIgrace(ut, 1, izvor);
        ns += "</tr></table>";
        ns += "<table width=\"100%\" class=\"ts-w-livescore-team\"><thead><tr><th class=\"ts-w-livescore-team__player\" colspan=\"2\" scope=\"col\">Rezervni igrači</th></tr></thead></table>";
        ns += "<table width=\"100%\"><tr>";
        ns += IspisiIgrace(ut, 0, izvor);
        ns += "</tr></table>";
        ns += "<table width=\"100%\" class=\"ts-w-livescore-team\"><thead><tr><th class=\"ts-w-livescore-team__player\" colspan=\"2\" scope=\"col\">Događaji</th></tr></thead></table>";

        ns += "<table width=\"100%\" border=\"0\" class=\"ts-w-goals\"><tbody>";
        for (i = 0; i < ut.ld.length; i++) {
            if ((ut.ld[i].iz == izvor) && (ut.ld[i].tip != 5)) {
                nz = "";
                if (ut.ld[i].ek == ut.u[0].ekipa1) nz = ut.u[0].n1;
                if (ut.ld[i].ek == ut.u[0].ekipa2) nz = ut.u[0].n2;
                nzd = "<span class=\"player\">" + ImePrezime(ut.ld[i].imei, ut.ld[i].pri, ut.ld[i].iime, ut.ld[i].ipr) + "</span> - " + tipoviDogadjaja[ut.ld[i].tip];
                if (ut.ld[i].tip == 4) nzd += " (izišao <span class=\"player\">" + ImePrezime(ut.ld[i].imei2, ut.ld[i].pr2, ut.ld[i].i2ime, ut.ld[i].i2pr) + "</span>)";
                if ((ut.ld[i].tip == 0) && (ut.ld[i].opis == 1)) nzd += " (autogol)";
                if ((ut.ld[i].tip == 0) && (ut.ld[i].opis == 2)) nzd += " (11m)";
                if (ut.ld[i].tip == 0) rez = ut.ld[i].tr1 + ":" + ut.ld[i].tr2; else rez = "";
                ns += "<tr><td class=\"ts-w-goals__minute\">" + ut.ld[i].mn + "'" + (ut.ld[i].dm ? "+" + ut.ld[i].dm : "") + "</td><td class=\"ts-w-goals__time" + (ut.ld[i].tip == 0 ? " goal" : "") + "\">" + rez + "</td><td class=\"ts-w-goals__team\">" +
                    "<img src=\"" + klijent.logoDir + ut.ld[i].ek + ".png\" width=\"25\" height=\"25\" alt=\"" + nz + "\" title=\"" + nz + "\"></td>" +
                    "<td class=\"ts-w-goals__event\">" + nzd + "</td></tr>";
            }
        }
        ns += "</tbody></table>";
        x.innerHTML = ns;
    });
}

function RasporedUtakmica(ut, klijent, sudionici) {
    //        md = ut.d.split(".");nd = md[0]+"."+md[1]+".";
    if (ut.pc == null) {
        nd = ""; np = "";
    } else if ((ut.ts == 4) || (ut.ts == 6)) {
        if (ut.ts == 4) nd = sviprijevodi[klijent.jezik].odgodjeno;
        if (ut.ts == 6) nd = sviprijevodi[klijent.jezik].otkazano;
//        if (ut.ts == 7) nd = sviprijevodi[klijent.jezik].ponisteno;
        np = "";
    } else {
        var dv = ut.pc.split("T");
        var dtd = dv[0].split("-");
        nd = dtd[2] + "." + (parseInt(dtd[1])<10?"0":"")+parseInt(dtd[1]) + ".";
        var vr = dv[1].split(":")
        np = vr[0] + ":" + vr[1];
        /*        var dd = new Date(ut.pc);
                nd = dd.getDate()+"."+(dd.getMonth()+1)+".";
                var mn = dd.getMinutes();
                var np = dd.getHours()+":"+((mn<10)?"0":"")+mn;*/
    }
    var mdsuci = "";
    if ((klijent.mjestoOdigravanja) && (ut.mnaziv != "")) mdsuci = "<p class=\"sp_sl-u-padding-top--1 sp_sl-u-md-padding-top--0\" style=\"text-align:center;\">" + ut.mnaziv + ", " + ut.mmjesto + "</p>";
    if ((klijent.tvprikaz) && (ut.tv == 1)) 
    {
         sviprijenosi = "";
         for (x= 0; x < natjecanjaspremljeno[0].tvprijenosi.length; x++) 
          if (natjecanjaspremljeno[0].tvprijenosi[x].utakmica == ut.broj)
         {
           if (sviprijenosi != "") sviprijenosi += ", ";
           sviprijenosi += natjecanjaspremljeno[0].tvprijenosi[x].naziv;
         }
        
      if (sviprijenosi != "")
      mdsuci += "<p class=\"sp_sl-u-padding-top--1 sp_sl-u-md-padding-top--0\" style=\"text-align:center;\">TV: "+sviprijenosi+"</p>"; 
    }
    if (klijent.suci) {
        var s1 = sudionici.find(x => ((x.u == ut.broj) && (x.t == 3) && (x.rb == 1)));
        var s2 = sudionici.find(x => ((x.u == ut.broj) && (x.t == 3) && (x.rb == 2)));
        var dl = sudionici.find(x => ((x.u == ut.broj) && (x.t == 4) && (x.d == 0)));
        if ((s1) && (s2)) mdsuci = "<strong>"+sviprijevodi[klijent.jezik].suci+":</strong> " + s1.i.substring(0, 1) + ". " + s1.p + " / " + s2.i.substring(0, 1) + ". " + s2.p + (dl?(", <strong>"+sviprijevodi[klijent.jezik].delegat+":</strong> " + dl.i.substring(0, 1) + ". " + dl.p):"") + mdsuci; else
        if (s1) mdsuci = "<strong>"+sviprijevodi[klijent.jezik].sudac+":</strong> " + s1.i.substring(0, 1) + ". " + s1.p + (dl?(", <strong>"+sviprijevodi[klijent.jezik].delegat+":</strong> " + dl.i.substring(0, 1) + ". " + dl.p):"") + mdsuci;
    }
    if (mdsuci != "")
        var dodatak = "<div class=\"sp_sl-l-col--12 ts-w-latest-game__extras\"><p class=\"sp_sl-u-padding-top--1\">" + mdsuci + "</div>"; else dodatak = "";

    return "<div class=\"sp_sl-l-row ts-w-latest-game__row\"><div class=\"sp_sl-l-col--12 sp_sl-l-md-col--12 sp_sl-l-lg-col--12 ts-w-latest-game__game\"><span href=\"#\" class=\"ts-w-latest-game ts-w-latest-game--future\">" +
        "<div class=\"ts-w-latest-game__item ts-w-latest-game__item--team ts-w-latest-game__item--team-left\"><span class=\"ts-w-latest-game__club-logo\">"+(ut.br1?(klijent.bezlogotipa?"":"<img src=\""+ logo(ut.br1, ut.k1, ut.v1, ut.dr1) +
        ".png\" width=\"25\" height=\"25\"" + (klijent.wordpressispravak ? " style=\"margin-bottom: 0px;margin-left:0px;\"" : "") + ">"):"")+"</span><span class=\"ts-w-latest-game__club-name\">" + (ut.br1?ut.e1:ut.o1) + "</span></div><div class=\"ts-w-latest-game__item ts-w-latest-game__item--score "+(ut.tv?"ts-w-latest-game__stream":"")+"\">" +
        "<time datetime=\"\" " + (ut.sv == 3 ? "style=\"font-style:italic;\"" : "") + ">" + nd + "</time>" + ((ut.sv == 1) ? "<small>" + np + "</small>" : "") + "</div><div class=\"ts-w-latest-game__item ts-w-latest-game__item--team ts-w-latest-game__item--team-right\">" +
        "<span class=\"ts-w-latest-game__club-name\">" + (ut.br2?ut.e2:ut.o2) + "</span><span class=\"ts-w-latest-game__club-logo\">"+(ut.br2?(klijent.bezlogotipa?"":"<img src=\"" + logo(ut.br2, ut.k2, ut.v2, ut.dr2) + ".png\" width=\"25\" height=\"25\" " + (klijent.wordpressispravak ? " style=\"margin-bottom: 0px;margin-left:0px;\"":"") + ">"):"") +
        "</span></div></span></div>" + dodatak + "</div>";

}
/*
function RezultatUtakmica(ut, klijent)
{
    if (ut.pc)
    if (ut.pc.toString().indexOf("-")>-1)
    {   
        if (ut.pc == null)
        { ut.d = ""; ut.p = "";} else
        {
        var dd = new Date(ut.pc);
        ut.d = dd.getDate()+"."+(dd.getMonth()+1)+"."+(dd.getFullYear() % 100);
        var mn = dd.getMinutes();
        ut.p = dd.getHours()+":"+((mn<10)?"0":"")+mn;
        }
        if (ut.sv != null)
        {
            switch (ut.sv)
            {
                case 0: ut.p = ""; break;
                case 2: ut.p = ""; ut.d = ""; break;
                case 3: ut.p = ""; break;
            }
        }
    };
    if (ut.r1>ut.r2) wl = "game-info--win-left game-info--lose-right"; else
    if (ut.r2>ut.r1) wl = "game-info--win-right game-info--lose-left"; else wl = "";
    return "<div class=\"sp_sl-l-row ts-w-latest-game__row\"><div class=\"sp_sl-l-col--12 ts-w-latest-game__game\"><a href=\"#\" class=\"ts-w-latest-game ts-w-latest-game--over \">"+
    "<div class=\"ts-w-latest-game__item ts-w-latest-game__item--team ts-w-latest-game__item--team-left\"><span class=\"ts-w-latest-game__club-logo\"><img src=\""+klijent.logoDir+(klijent.klublogo?ut.k1:ut.br1)+
    ".png\" width=\"25\" height=\"25\" "+(klijent.wordpressispravak?" style=\"margin-bottom: 0px;margin-left:0px;\"":"")+"></span><span class=\"ts-w-latest-game__club-name\">"+ut.e1+"</span></div><div class=\"ts-w-latest-game__item ts-w-latest-game__item--score\">"+
    "<time datetime=\"\">"+ut.r1+":"+ut.r2+"</time><small>"+ut.d+".</small></div><div class=\"ts-w-latest-game__item ts-w-latest-game__item--team ts-w-latest-game__item--team-right\">"+
    "<span class=\"ts-w-latest-game__club-name\">"+ut.e2+"</span><span class=\"ts-w-latest-game__club-logo\"><img src=\""+klijent.logoDir+(klijent.klublogo?ut.k2:ut.br2)+".png\" width=\"25\" height=\"25\""+(klijent.wordpressispravak?" style=\"margin-bottom: 0px;margin-left:0px;\"":"")+">"+
    "</span></div></a></div></div>" ;

}
*/

function slugify(text) {
  return text
    .toString()                    // osiguraj da je string
    .normalize("NFD")              // razdvoji dijakritičke znakove (npr. č → c + ̌)
    .replace(/[\u0300-\u036f]/g, "") // ukloni dijakritike (čćžšđ → cczsd)
    .toLowerCase()                 // mala slova
    .trim()                        // makni razmake s početka i kraja
    .replace(/[^a-z0-9\s-]/g, "")  // ukloni sve što nije slovo, broj, razmak ili minus
    .replace(/\s+/g, "")          // razmake zamijeni s "-"
    .replace(/-+/g, "-");          // višestruke "-" spoji u jedan
}

function LiveUtakmica(ut, klijent, datumzavrsena, tip, venue) {
    ut.d = ""; ut.p = ""; ut.kd = "";nstatus = "";
    if (ut.pc)
        if (ut.pc.toString().indexOf("-") > -1) {
            if (ut.pc == null) { ut.d = ""; ut.p = ""; } else {
                /*        var dd = new Date(ut.pc);
                        ut.d = dd.getDate()+"."+(dd.getMonth()+1)+"."+(dd.getFullYear() % 100);
                        ut.kd = dd.getDate()+"."+(dd.getMonth()+1)+".";
                        var mn = dd.getMinutes();0
                        ut.p = dd.getHours()+":"+((mn<10)?"0":"")+mn;*/
                var dv = ut.pc.split("T");
                var dtd = dv[0].split("-");
                ut.d = dtd[2] + "." + parseInt(dtd[1]) + "." + dtd[0];
                ut.dkg = dtd[2] + "." + parseInt(dtd[1]) + "." + (parseInt(dtd[0])%100)+".";
                ut.kd = dtd[2] + "." + (parseInt(dtd[1])<10?"0":"")+parseInt(dtd[1]) + ".";
                var vr = dv[1].split(":")
                ut.p = vr[0] + ":" + vr[1];
            }
            if (ut.sv != null) {
                switch (ut.sv) {
                    case 0: ut.p = ""; break;
                    case 2: ut.p = ""; ut.d = ""; break;
                    case 3: ut.p = ""; break;
                }
            }
        };
    if (ut.r1 > ut.r2) wl = "game-info--win-left game-info--lose-right"; else
        if (ut.r2 > ut.r1) wl = "game-info--win-right game-info--lose-left"; else wl = "";
    if ((ut.st == 6) || (ut.st == 8)) {
        if (ut.st == 6) naslov = sviprijevodi[klijent.jezik].odgodjeno;
//        if (ut.st == 7) naslov = sviprijevodi[klijent.jezik].ponisteno;
        if (ut.st == 8) naslov = sviprijevodi[klijent.jezik].otkazano;
        podnaslov = "";
        klasa = " ts-w-latest-game--future";
        if (klijent.linkunaprijed) imalink="a"; else
        imalink = "span";
    } else
        if (ut.ts == 0) {
            naslov = ut.kd;
            podnaslov = ut.p;
            klasa = " ts-w-latest-game--future";
            if (klijent.linkunaprijed) imalink="a"; else
            imalink = "span";
            nstatus = ut.p;
        } else {
            imalink = "a";
            mn = ut.mn;
            if (ut.sk > 0) mn++; if (mn == 0) mn = 1;
            if ((ut.ts == 3) || (ut.ts == 6) || (ut.ts == 7)) klasa = "ts-w-latest-game--over"; else klasa = "ts-w-latest-game--now";
            if (ut.ts == 1) {
                if (mn)
                    nstatus = mn + "'"; else nstatus = "";
            } else
                if (ut.ts == 2) nstatus = prijevodi[klijent.jezik][0] + (ut.per) + prijevodi[klijent.jezik][1]; else 
                nstatus = BrziStatusi[klijent.jezik][ut.ts];
///            if (ut.ts == 6) {naslov = sviprijevodi[klijent.jezik].otkazano; nstatus = "";} else
            naslov = ut.r1 + ":" + ut.r2;
            if ((ut.ts == 3)&&(datumzavrsena)) podnaslov = ut.dkg; else
            podnaslov = nstatus;
        }
    if (klijent.naziv == "SN") imalink = "span";
    if (klijent.linkutakmica.indexOf("[utakmica]") == -1)
    linkutakmica =  klijent.linkutakmica + (klijent.eksterniID?ut.eksterniid:ut.broj); else
    linkutakmica =  (klijent.linkutakmica.replace("[utakmica]", (klijent.eksterniID?ut.eksterniid:ut.broj)).replace("[naziv]", slugify(ut.e1)+"-"+slugify(ut.e2)));

    if ((tip == 1)|| (tip == 2))
{
    var natjecanjeobjekt = natjecanjaspremljeno['0'];
    if (tip == 2) var l = natjecanjeobjekt.lige.find(x => x.broj == ut.liga); else
    var l = sveut.lg.find(x => x.broj == ut.liga);
    lg = "";
        if (tip==1) if (l) lg = l.ln;
        if (tip==2) if (l) lg = l.naziv;
    if (lg.length>10) lg = lg.substring(0, 15);
    if (ut.r1>ut.r2) tl1 = " team--leading"; else tl1 = '';
    if (ut.r2>ut.r1) tl2 = " team--leading"; else tl2 = '';
    return '<div class="col"><a href="javascript:CISUtakmicaPromjena('+ut.broj+')" class="game-nav'+(ut.broj==aktivnaCIS?' game-nav--active':'')+'" id="utl'+ut.broj+'"><div class="game-nav__header">'+
            '<div class="game-nav__title">'+lg+'</div>'+
            '<div class="game-nav__date">'+nstatus+'</div>'+
           ' </div>'+
            '<div class="game-nav__body">'+
                '<div class="game-nav__team">'+
                    '<div class="team'+tl1+'">'+
                        '<span class="team-flag team-flag--lg"><i class="fi '+logocis(ut.br1, ut.k1, ut.v1, ut.dr1)+'></i></span>'+
                        '<strong class="team-name">'+(ut.e1!=''?ut.e1:ut.o1)+'</strong>'+
//                        '<strong class="team-name">'+ut.e1+'</strong>'+
                    '</div>'+
                    '<div class="result">'+(((ut.r1!=null)&&(ut.ts>0))?ut.r1:'')+'</div>'+
                '</div>'+
                '<div class="game-nav__team">'+
                    '<div class="team'+tl2+'">'+
                        '<span class="team-flag team-flag--lg"><i class="fi '+logocis(ut.br2, ut.k2, ut.v2, ut.dr2)+'></i></span>'+
                        '<strong class="team-name">'+(ut.e2!=''?ut.e2:ut.o2)+'</strong>'+
                    '</div>'+
                    '<div class="result">'+(((ut.r2!=null)&&(ut.ts>0))?ut.r2:'')+'</div>'+
                '</div></div></a></div>';
}    else 
    return "<div class=\"sp_sl-l-row ts-w-latest-game__row\"><div class=\"sp_sl-l-col--12 ts-w-latest-game__game\"><" + imalink + " href=\"" + (tip==3?'javascript:CISUtakmicaPromjena('+ut.broj+')': linkutakmica ) + "\" class=\"ts-w-latest-game  "+ klasa + "\">" +
        "<div class=\"ts-w-latest-game__item ts-w-latest-game__item--team ts-w-latest-game__item--team-left\">"+(tip==3?'<span class="team-flag team-flag--lg"><i class="fi '+logocis(ut.br1, ut.k1, ut.v1, ut.dr1)+'></i></span>':"<span class=\"ts-w-latest-game__club-logo\">"+(klijent.bezlogotipa?"":"<img src=\"" + logo(ut.br1, ut.k1, ut.v1, ut.dr1) +
        ".png\" width=\"25\" height=\"25\" " + (klijent.wordpressispravak ? " style=\"margin-bottom: 0px;margin-left:0px;\"" : "") + ">")+"</span>")+"<span class=\"ts-w-latest-game__club-name\">" + (ut.e1!=''?ut.e1:ut.o1) + "</span></div><div class=\"ts-w-latest-game__item ts-w-latest-game__item--score "+(ut.tv?"ts-w-latest-game__stream":"")+" \">" +
        "<time datetime=\"\">" + naslov + "</time><small>" + podnaslov + "</small></div><div class=\"ts-w-latest-game__item ts-w-latest-game__item--team ts-w-latest-game__item--team-right\">" +
        "<span class=\"ts-w-latest-game__club-name\">" + (ut.e2!=''?ut.e2:ut.o2)  + "</span>"+(tip==3?'<span class="team-flag team-flag--lg"><i class="fi '+logocis(ut.br2, ut.k2, ut.v2, ut.dr2)+'></i></span>':"<span class=\"ts-w-latest-game__club-logo\">"+(klijent.bezlogotipa?"":"<img src=\"" + logo(ut.br2, ut.k2, ut.v2, ut.dr2) + ".png\" width=\"25\" height=\"25\"" + (klijent.wordpressispravak ? " style=\"margin-bottom: 0px;margin-left:0px;\"" : "") + ">") +
        "</span>")+"</div></" + imalink + "></div></div>"+(venue?("<p class=\"sp_sl-u-padding-top--1 sp_sl-u-md-padding-top--0\" style=\"text-align:center;\">" + ut.mnaziv + ", " + ut.mmjesto + "</p>"):"");

}

function isToday (s) {
    someDate = new Date(Date.parse(s));
    const today = new Date();
    return someDate.getDate() == today.getDate() &&
      someDate.getMonth() == today.getMonth() &&
      someDate.getFullYear() == today.getFullYear()
  }


function ObnoviLivescore(x, d, klijent, danas) {
    jQuery.get(klijent.dataDir + "lv" + klijent.licenca + ".js?" + new Date().getTime(), function (data, status) {
        eval(data);
        for (i = 0; i < lv.length; i++) {
            var j = sveut.ut.findIndex(x => x.broj == lv[i].broj);
            if (j > -1) sveut.ut[j] = lv[i];
        };
        rz = "<div class=\"sp_sl-c-section__body sp_sl-c-section--type-1\">";
        if (klijent.livescoreSveZajedno)
            rz += "<h5 class=\"sp_sl-c-section__title sp_sl-c-section__title__to-down\">" + klijent.livescoreNaslov+ "</h5>";
        if (d.length>3) e = parseInt(d[3]); else e = 0;
//        alert(e);
        if (klijent.livescoreSveZajedno)
        {
            for (i = 0; i < sveut.ut.length; i++) 
                if (sveut.ut[i].ts !=4 )
                rz += LiveUtakmica(sveut.ut[i], klijent);
        } else
        for (j = 0; j < sveut.lg.length; j++) {
            var nv = "";
            for (i = 0; i < sveut.ut.length; i++) if (sveut.ut[i].liga == sveut.lg[j].broj) {
                if (sveut.ut[i].ts !=4 )
                if ((e == 0 )||(sveut.ut[i].br1 == e)||(sveut.ut[i].br2 == e))
                {
                    m = true;
                    if (danas) m = isToday(sveut.ut[i].pc);
                    if (m)
                    nv += LiveUtakmica(sveut.ut[i], klijent);
                }
            }
            if (nv != "")
            if (!(klijent.livescoreSveZajedno))
                rz += "<a href=\"" + klijent.linknatjecanje + sveut.lg[j].nb + "\"><h5 class=\"sp_sl-c-section__title sp_sl-c-section__title__to-down\">" + sveut.lg[j].nn+(sveut.lg[j].brliga>1?" ("+sveut.lg[j].ln+")":"") + "</h5></a>" + nv; else rz += nv;
        }   
        if (klijent.transliteracija == 1) rz = transliterateHtmlLatinToMkCyrillic(rz);
        x.innerHTML = rz;
    });
}

function Livescore(x, d, klijent, danas) {
    if (d.length < 2) dod = ""; else dod = d[2];
    jQuery.get(klijent.dataDir + "licenca" + dod + klijent.licenca + ".js?" + new Date().getTime(), function (data, status) {
//        alert(data);
        eval(data);
        ObnoviLivescore(x, d, klijent, danas);
        DodajInterval(setInterval(ObnoviLivescore, 15000, x, d, klijent, danas));
    });
}

function PrikazSvihUtakmicaFiks(x, d, klijent) {
    if (d.length < 2) dod = ""; else dod = d[2];
    jQuery.get(klijent.dataDir + "licenca" + dod + klijent.licenca + ".js?" + new Date().getTime(), function (data, status) {
        eval(data);
        klijent.linkunaprijed = 1; klijent.linkutakmica = klijent.linkfoto; 
        rz = "<div class=\"sp_sl-c-section__body sp_sl-c-section--type-1\">";
        for (j = 0; j < sveut.lg.length; j++) {
            var nv = "";
            for (i = 0; i < sveut.ut.length; i++) if (sveut.ut[i].liga == sveut.lg[j].broj) {
                if (sveut.ut[i].ts !=4 )
                nv += LiveUtakmica(sveut.ut[i], klijent);
            }
            if (nv != "")
                rz += "<a href=\"" + klijent.linknatjecanje + sveut.lg[j].nb + "\"><h5 class=\"sp_sl-c-section__title sp_sl-c-section__title__to-down\">" + sveut.lg[j].nn+(sveut.lg[j].brliga>1?" ("+sveut.lg[j].ln+")":"") + "</h5></a>" + nv; else rz += nv;
        }
        x.innerHTML = rz;
    });
}

function promjeniSadrzaj(el, sad, izb) {
    jQuery("#" + el).html(sad);
    izborAktuelno = izb;
}

function dynamicSort(property) {
    var sortOrder = 1;
    if(property[0] === "-") {
        sortOrder = -1;
        property = property.substr(1);
    }
    return function (a,b) {
        var result = (a[property] < b[property]) ? -1 : (a[property] > b[property]) ? 1 : 0;
        return result * sortOrder;
    }
}

function smanji(i, p, d)
{
    if (i.length+p.length>d) 
    {
        ni = i.split(' ');
        if (ni.length>1) vi = ni[0]; else vi = i;
        if (vi.length+p.length > d) vi = vi[0]+'.';
        if (vi.length+p.length > d) p = p.substr(0, d-3)+'.';
        return vi+' '+p;
    } else return i +' '+p;
}


function PromjeniPodKategorijuStatistika(nt, kt, rb, rbn, tip)
{
//    traktivnakatetorijaCIS = [nt, kt, rb, rbn, tip];
    var dti = natjecanjaspremljeno[rbn.toString()].defaulttipizvjestaja;
    if (dti == 1) var PS = PSZ; else var PS = PSS;
	for (var i = 0; i < PS[kt].k.length; i++)
	{
		a = $$("pkat"+nt+"_"+i);
        cn = "sl-c-nav__item";
        if (tip == 1) cn = "btn-type-3";
		if (a)
		{
			if (i == rb) a.className = cn+" active"; else a.className = cn;
		}
	}
	ps = PS[kt].k[rb];
    t = "";
    var statistika = natjecanjaspremljeno[rbn.toString()].statistika;
    if (statistika)
    {
	var u = 1.0*statistika.mu;
	for (var i = 0; i < ps.tb.length; i++)
	{
		if (ps.tb.length>1) 
        {
            if (tip == 1) t += (i>0?'<br/>':'')+'<h3 class="widget-subtitle">'+ps.tb[i].n[klijent.jezik]+"</h3>"; else
            t += "<h2 align=\"center\" class=\"sp_statistika\">"+ps.tb[i].n[klijent.jezik]+"</h2>";
        }
		if (ps.tb[i].mnz)
		{
            if (tip == 1) t += '<div style="font-size: 12px;">'+eval(ps.tb[i].mnz[klijent.jezik])+'</div>'; else
			t += "<h5 align=\"center\" class=\"sp_statistika\">"+eval(ps.tb[i].mnz[klijent.jezik])+"</h5>";
		}
		statistika.stat.sort(dynamicSort(ps.tb[i].s));
		var k = 0;
        if (tip == 1) t += '<table class="table table-overall-stats"><thead><tr>'; else
		t += "<table width=\"100%\" border=\"0\" class=\"ts-w-table sl-u-margin-bottom--3\"><thead><tr>";
		if (ps.tb[i].tp == 0)
			t += "<th scope=\"col\">#</th><th scope=\"col\">"+prijevodi[klijent.jezik][9]+"</th><th scope=\"col\">"+prijevodi[klijent.jezik][8]+"</th>";
         else
		if (ps.tb[i].tp == 1)
			t += "<th scope=\"col\">#</th><th scope=\"col\">"+prijevodi[klijent.jezik][8]+"</th>"; 			
		for (j = 0; j < ps.tb[i].h[klijent.jezik].length; j++)
			t += "<th scope=\"col\" title=\""+ps.tb[i].tt[klijent.jezik][j]+"\">"+ps.tb[i].h[klijent.jezik][j]+"</th>";
		t += "</tr></thead><tbody>";
		for (var j = 0; (j < statistika.stat.length)&&(k<ps.tb[i].max); j++)
		{
			x = statistika.stat[j];
			if ((ps.tb[i].tp == 0)&&(x.ig>0)||(ps.tb[i].tp == 1)&&(x.ig == 0))
			{
			if ((eval(ps.tb[i].mn))&&(!((x.ime == "Martin")&&(x.prezime == "Vrpoljac"))))
			{
				k++;
				t += "<tr>";
				if (ps.tb[i].tp == 0)
				{
                    if (tip == 1) t+= '<td><span class="round-number">'+k+'</span></td><td>'+smanji(x.ime, x.prezime, 25)+'</td><td><div class="team"><span class="team-flag team-flag--lg"><i class="fi '+logocis(x.ek[0].b, x.kl, x.ekvr, x.ekdr)+'></i></span><span class="team-name">'+x.ek[0].n+" "+x.ne+(x.ek.length>1?" / "+x.ek[1].n:"")+'</span></div></td>'; else
					t+="<td scope=\"row\" class=\"ts-w-table__number\">"+k+".</td><td class=\"ts-w-table__player\">"+(klijent.slikeIgraca?"<img src=\""+klijent.fotoDir+x.f1+"\" width=\"25\" height=\"25\">":"")+
					x.ime+" "+x.prezime+"</td>"+
					"<td class=\"ts-w-table__team\">"+(klijent.bezlogotipa?"":"<img class=\"ts-w-table__image\" src=\""+logo(x.ek[0].b, x.kl, x.ekvr, x.ekdr) + ".png\" width=\"20\" height=\"20\""+ (klijent.wordpressispravak ? " style=\"margin-bottom: 0px;margin-left:0px;\"" : "") +">")+" "+x.ek[0].n+" "+x.ne+(x.ek.length>1?" / "+x.ek[1].n:"")+"</td>";
				} else if (ps.tb[i].tp == 1)
				{
                    if (tip == 1) t += '<td><span class="round-number">'+k+'</span></td><td><div class="team"><span class="team-flag team-flag--lg"><i class="fi '+logocis(x.ekipa, x.kl, x.ekvr, x.ekdr)+'></i></span><span class="team-name">'+x.ne+'</span></div></td>'; else
					t+="<td scope=\"row\" class=\"ts-w-table__number\">"+k+".</td>"+
					"<td class=\"ts-w-table__team\">"+(klijent.bezlogotipa?"":"<img class=\"ts-w-table__image\" src=\"" +logo(x.ekipa, x.kl, x.ekvr, x.ekdr)+ ".png\" width=\"20\"  height=\"20\""+ (klijent.wordpressispravak ? " style=\"margin-bottom: 0px;margin-left:0px;\"" : "") +">")+" "+x.ne+"</a></td>";
				}
				for (l = 0; l < ps.tb[i].p.length; l++)
                {
//                    if (tip==1) t+="<td>"+(ps.tb[i].bd[l]?"<b>":"")+""+eval(ps.tb[i].p[l])+(ps.tb[i].bd[l]?"</b>":"")+"</td>"; else
/*                    var xx = $$("debug").innerHTML;
                    $$("debug").innerHTML = xx +"<br/>"+ps.tb[i].p[l]+" "+ps.tb[i].bd[l]+" i "+i+" tip "+tip;*/
                    if (tip==1) t+="<td "+(ps.tb[i].bd[l]?'class="featured-cell">':'>')+""+eval(ps.tb[i].p[l])+"</td>"; else
					t+="<td "+(ps.tb[i].bd[l]?" class=\"ts-w-highlight\"":"")+">"+eval(ps.tb[i].p[l])+"</td>";
                }
				t += "</tr>";
			}
			}
		}
		t += "</tbody></table>";
	}
    var el = $$("statistika"+nt);
    if (el == null) el = $$("statistikat");
    if (klijent.transliteracija == 1) t = transliterateHtmlLatinToMkCyrillic(t);

    el.innerHTML = t;
    }
}

function PostaviEkipu(nt, kt, rb)
{
  no = natjecanjaspremljeno[rb.toString()];
	for (var i = 0; i < no.ekipe.length; i++)
	{
    
		a = $$("ekipa_"+nt+"_"+i);
		if (a)
		{
            var cn = "sl-c-nav__item";
    	if (i == kt) a.className = cn+" active"; else a.className = cn;
		}
	}
  var el = $$("meniekipe"+nt);
  var definitivna = (no.ekipe[kt].statusrostera == 2);
  var imastatistike = no.statistika.stat.findIndex(x => x.e == no.ekipe[kt].ekipa)>-1;
  var imaroster = no.rosteri.findIndex(x => x.ekipa == no.ekipe[kt].ekipa)>-1;
  
  var i = 0;
  var s = "";

  if ((imastatistike)||(definitivna)) { s+= "<li class=\"sl-c-nav__item\" id=\"pekipe"+nt+"_"+i+"\"><a href=\"javascript:PostaviKompaktnu("+nt+", "+kt+", "+i+", "+rb+");\" class=\"sp_sl-c-nav__link2\">Osnovni info i kompakt statistika</a></li>"; i++; }
  if ((imastatistike)) { s+= "<li class=\"sl-c-nav__item\" id=\"pekipe"+nt+"_"+i+"\"><a href=\"javascript:PostaviPucanjeTotali("+nt+", "+kt+", "+i+", "+rb+");\" class=\"sp_sl-c-nav__link2\">Šutevi statistika totali</a></li>"; i++; }
  if ((imastatistike)) { s+= "<li class=\"sl-c-nav__item\" id=\"pekipe"+nt+"_"+i+"\"><a href=\"javascript:PostaviSuteviProsjek("+nt+", "+kt+", "+i+", "+rb+");\" class=\"sp_sl-c-nav__link2\">Šutevi statistika prosjek</a></li>"; i++; }
  if ((imastatistike)) { s+= "<li class=\"sl-c-nav__item\" id=\"pekipe"+nt+"_"+i+"\"><a href=\"javascript:PostaviSuteviTotali("+nt+", "+kt+", "+i+", "+rb+");\" class=\"sp_sl-c-nav__link2\">Šutevi statistika totali</a></li>"; i++; }
  if ((imastatistike)||(definitivna)) { s+= "<li class=\"sl-c-nav__item\" id=\"pekipe"+nt+"_"+i+"\"><a href=\"javascript:PostaviPune("+nt+", "+kt+", "+i+", "+rb+");\" class=\"sp_sl-c-nav__link2\">Svi podaci o igračima</a></li>"; i++; }
  if ((imaroster)) { s+= "<li class=\"sl-c-nav__item\" id=\"pekipe"+nt+"_"+i+"\"><a href=\"javascript:PostaviProvisional("+nt+", "+kt+", "+i+", "+rb+");\" class=\"sp_sl-c-nav__link2\">Provisional lista</a></li>"; i++; }
  el.innerHTML = s;

}


function PromjeniKategorijuStatistika(nt, kt, rb, tip)
{
    
    var dti = natjecanjaspremljeno[rb.toString()].defaulttipizvjestaja;
    if (dti == 1) var PS = PSZ; else var PS = PSS;
	for (var i = 0; i < PS.length; i++)
	{
        var moze = true;
        if (PS[i].mvp) 
            moze = natjecanjaspremljeno[rb.toString()].statistika.mvp>0;
        if (moze)
        {
		a = $$("kat"+nt+"_"+i);
		if (a)
		{
            var cn = "sl-c-nav__item";
            if (tip == 1) cn = "btn-type-2";
			if (i == kt) a.className = cn+" active"; else a.className = cn;
		}
        }
	}
	var t = "";
	for (var i = 0; i < PS[kt].k.length; i++)
    {
        if (tip) t += '<button type="button" class="btn-type-3" id=\"pkat'+nt+"_"+i+'\" onclick="PromjeniPodKategorijuStatistika('+nt+", "+kt+", "+i+", "+rb+", "+tip+');">'+PS[kt].k[i].n[klijent.jezik]+"</button>"; else
		t += "<li class=\"sl-c-nav__item\" id=\"pkat"+nt+"_"+i+"\"><a target=\"_self\" href=\"javascript:PromjeniPodKategorijuStatistika("+nt+", "+kt+", "+i+", "+rb+", "+tip+");\" class=\"sp_sl-c-nav__link2\">"+PS[kt].k[i].n[klijent.jezik]+"</a></li>";
    }
    var el = $$("menikategorija"+nt);
    if (el == null) var el = $$("menikategorija");
    if (klijent.transliteracija == 1) t = transliterateHtmlLatinToMkCyrillic(t);
    if (el) el.innerHTML = t;
	PromjeniPodKategorijuStatistika(nt, kt, 0, rb, tip);
	
}

function ProcesirajStatistiku(s, nt, rb, tip)
{

    var dti = natjecanjaspremljeno[rb.toString()].defaulttipizvjestaja;
    if (dti == 1) var PS = PSZ; else var PS = PSS;
	for (var i = 0; i < s.stat.length; i++)
	{
		s.stat[i].prg = s.stat[i].sutd / s.stat[i].utk;
		s.stat[i].prk = s.stat[i].skd / s.stat[i].utk;
		s.stat[i].pr7 = s.stat[i].s7d / s.stat[i].utk;
		s.stat[i].pr6 = s.stat[i].s6d / s.stat[i].utk;
		s.stat[i].pr9 = s.stat[i].s9d / s.stat[i].utk;
		s.stat[i].prp = s.stat[i].spd / s.stat[i].utk;
		s.stat[i].prkn = s.stat[i].sknd / s.stat[i].utk;
		if (!(s.stat[i].opt)) s.stat[i].opt = 0;
		if (!(s.stat[i].optk)) s.stat[i].optk = 0;
		if (!(s.stat[i].opt7)) s.stat[i].opt7 = 0;
		if (!(s.stat[i].opt9)) s.stat[i].opt9 = 0;
		if (!(s.stat[i].opt6)) s.stat[i].opt6 = 0;
		if (!(s.stat[i].optp)) s.stat[i].optp = 0;
		if (!(s.stat[i].optkn)) s.stat[i].optkn = 0;
		if (!(s.stat[i].op)) s.stat[i].op = 0;
		if (s.stat[i].okd) s.stat[i].opk = s.stat[i].okd / s.stat[i].utk; else s.stat[i].opk = 0;
		if (s.stat[i].o7d) s.stat[i].op7 = s.stat[i].o7d / s.stat[i].utk; else s.stat[i].op7 = 0;
		if (s.stat[i].o6d) s.stat[i].op6 = s.stat[i].o6d / s.stat[i].utk; else s.stat[i].op6 = 0;
		if (s.stat[i].o9d) s.stat[i].op9 = s.stat[i].o9d / s.stat[i].utk; else s.stat[i].op9 = 0;
		if (s.stat[i].opd) s.stat[i].oppp = s.stat[i].opd / s.stat[i].utk; else s.stat[i].oppp = 0;
		if (s.stat[i].oknd) s.stat[i].opkn = s.stat[i].oknd / s.stat[i].utk; else s.stat[i].opkn = 0;
		if (!(s.stat[i].obrd)) s.stat[i].obrd = 0;
		if (!(s.stat[i].okd)) s.stat[i].okd = 0;
		if (!(s.stat[i].o7d)) s.stat[i].o7d = 0;
		if (!(s.stat[i].o9d)) s.stat[i].o9d = 0;
		if (!(s.stat[i].o6d)) s.stat[i].o6d = 0;
		if (!(s.stat[i].opd)) s.stat[i].opd = 0;
		if (!(s.stat[i].oknd)) s.stat[i].oknd = 0;
		if (s.stat[i].obrp) s.stat[i].prim = s.stat[i].obrp - s.stat[i].obrd; else s.stat[i].prim = 0;
		if ( s.stat[i].okp) s.stat[i].primk = s.stat[i].okp - s.stat[i].okd; else s.stat[i].primk = 0;
		if ( s.stat[i].o7p) s.stat[i].prim7 = s.stat[i].o7p - s.stat[i].o7d; else s.stat[i].prim7 = 0;
		if ( s.stat[i].o9p) s.stat[i].prim9 = s.stat[i].o9p - s.stat[i].o9d; else s.stat[i].prim9 = 0;
		if ( s.stat[i].o6p) s.stat[i].prim6 = s.stat[i].o6p - s.stat[i].o6d; else s.stat[i].prim6 = 0;
		if ( s.stat[i].opp) s.stat[i].primpk = s.stat[i].opp - s.stat[i].opd; else s.stat[i].primpk = 0;
		if ( s.stat[i].oknp) s.stat[i].primkn = s.stat[i].oknp - s.stat[i].oknd; else s.stat[i].primkn = 0;
		s.stat[i].primp = s.stat[i].prim / s.stat[i].utk;
		s.stat[i].primkp = s.stat[i].primk / s.stat[i].utk;
		s.stat[i].prim7p = s.stat[i].prim7 / s.stat[i].utk;
		s.stat[i].prim9p = s.stat[i].prim9 / s.stat[i].utk;
		s.stat[i].prim6p = s.stat[i].prim6 / s.stat[i].utk;
		s.stat[i].primppk = s.stat[i].primpk / s.stat[i].utk;
		s.stat[i].primknp = s.stat[i].primkn / s.stat[i].utk;
		s.stat[i].sutpp = s.stat[i].sutp / s.stat[i].utk;
		s.stat[i].skdp = s.stat[i].skd / s.stat[i].utk;
		s.stat[i].s7dp = s.stat[i].s7d / s.stat[i].utk;
		s.stat[i].s9dp = s.stat[i].s9d / s.stat[i].utk;
		s.stat[i].s6dp = s.stat[i].s6d / s.stat[i].utk;
		s.stat[i].spdp = s.stat[i].spd / s.stat[i].utk;
		s.stat[i].skndp = s.stat[i].sknd / s.stat[i].utk;
		s.stat[i].skpp = s.stat[i].skp / s.stat[i].utk;
		s.stat[i].s7pp = s.stat[i].s7p / s.stat[i].utk;
		s.stat[i].s9pp = s.stat[i].s9p / s.stat[i].utk;
		s.stat[i].s6pp = s.stat[i].s6p / s.stat[i].utk;
		s.stat[i].sppp = s.stat[i].spp / s.stat[i].utk;
		s.stat[i].sknpp = s.stat[i].sknp / s.stat[i].utk;
		if (s.stat[i].obrp) s.stat[i].obrpp = s.stat[i].obrp / s.stat[i].utk; else s.stat[i].obrpp = 0;
		if (s.stat[i].okp) s.stat[i].okpp = s.stat[i].okp / s.stat[i].utk; else s.stat[i].okpp = 0;
		if (s.stat[i].o7p) s.stat[i].o7pp = s.stat[i].o7p / s.stat[i].utk; else s.stat[i].o7pp = 0;
		if (s.stat[i].o9p) s.stat[i].o9pp = s.stat[i].o9p / s.stat[i].utk; else s.stat[i].o9pp = 0;
		if (s.stat[i].o6p) s.stat[i].o6pp = s.stat[i].o6p / s.stat[i].utk; else s.stat[i].o6pp = 0;
		if (s.stat[i].opp) s.stat[i].proppp = s.stat[i].opp / s.stat[i].utk; else s.stat[i].proppp = 0;
		if (s.stat[i].oknp) s.stat[i].oknpp = s.stat[i].oknp / s.stat[i].utk; else s.stat[i].oknpp = 0;
	}
	var t = "";prvaKategorijaStatistika = -1;
	for (var i = 0; i < PS.length; i++)
    {
        var moze = true;
        if (PS[i].mvp) 
            moze = s.mvp>0;
        if (moze)
        {
            if (prvaKategorijaStatistika == -1) prvaKategorijaStatistika = i;
            if (tip == 1) t += '<button type="button" class="btn-type-2" id=\"kat'+nt+"_"+i+'\" onclick="PromjeniKategorijuStatistika('+nt+", "+i+", "+rb+', '+tip+');">'+PS[i].n[klijent.jezik]+"</button>"; else
            t += "<li class=\"sp_sl-c-nav__item\" id=\"kat"+nt+"_"+i+"\"><a target=\"_self\" href=\"javascript:PromjeniKategorijuStatistika("+nt+", "+i+", "+rb+");\" class=\"sp_sl-c-nav__link\">"+PS[i].n[klijent.jezik]+"</a></li>";
        }
    }
    return t;
}

function kolo(brojkola, kola)
{
    var nk = "";
    if (kola)
    {
        var ok = kola.find(x => x.r == brojkola);
        if (ok) 
            if (ok.n) nk = ok.n;
    }
    if (nk == "") if (brojkola>0) nk = brojkola+". "+sviprijevodi[klijent.jezik].kolo;
    return nk;
}

function Tablica(klijent, natjecanjeobjekt, punatablica, jednaliga, tip)
{
    tablica = "";svelige = 1;
    if (jednaliga) svelige = 0;
    for (i = 0; i < natjecanjeobjekt.lige.length; i++) if (natjecanjeobjekt.lige[i].t == 0) if (natjecanjeobjekt.lige[i].tablica.length>1) if ((svelige)||(natjecanjeobjekt.lige[i].broj == jednaliga)) {
        if ((natjecanjeobjekt.lige.length > 1)&&(svelige))
            tablica += "<h5 class=\"sp_sl-c-section__title sp_sl-c-section__title__to-down\">" + natjecanjeobjekt.lige[i].naziv + "</h5>";
        if ((jednaliga)&&(tip)) tablica += '<h3 class="widget-subtitle">'+sviprijevodi[klijent.jezik].tablica+'</h3>';
        tb = natjecanjeobjekt.lige[i].tablica;
        ut = natjecanjeobjekt.lige[i].utakmice;
        var kraj = true;
        for (k = 0; k < ut.length; k++) {
            if (!((ut[k].st >= 2) && (ut[k].st <= 4) || (ut[k].st == 7))) kraj = false;
        }
        var zavrsnatablica = false;
        if (kraj)
        {
/*            var uk = 0;
            for (k=0; k < tb.length; k++) uk += tb[k].utk;
            if (ut.length == uk / 2)
                zavrsnatablica = true;*/
            zavrsnatablica = true;

        }
        var medjusobne = false;
        if (zavrsnatablica)
        {
            var pk = natjecanjeobjekt.lige[i].poredakkraj;
            if (pk)
            for (k = 0 ; k < pk.length; k++) if ((pk[k].pravilo>0)&&(pk[k].pravilo<6)) medjusobne = true;
        }

        /*
        (medjusobne?"<td class=\"ts-w-season-standings__gd\"></td>":"")+
        +(medjusobne?"<th class=\"ts-w-season-standings__p\"><abbr title=\"Međusobne\">Međ.</abbr></th>":"")*/

        if (tip) tablica += '<div class="external-table external-table--group">'
        tablica += "<table width=\"100%\" border=\"0\" class=\"ts-w-season-standings ts-w-season-standings--large\"><thead><tr><th scope=\"row\">&nbsp;</th>" +
            "<th class=\"ts-w-season-standings__logo\">&nbsp;</th><th class=\"ts-w-season-standings__name\">&nbsp;</th><th class=\"ts-w-season-standings__g\"><abbr title=\""+sviprijevodi[klijent.jezik].utakmica+"\">"+sviprijevodi[klijent.jezik].utakmicaK+"</abbr>" +
            "</th><th class=\"ts-w-season-standings__w\"><abbr title=\""+sviprijevodi[klijent.jezik].pobjeda+"\">"+sviprijevodi[klijent.jezik].pobjedaK+"</abbr></th><th class=\"ts-w-season-standings__d\"><abbr title=\""+sviprijevodi[klijent.jezik].neodlucenih+"\">"+sviprijevodi[klijent.jezik].neodlucenihK+"</abbr></th>" +
            "<th class=\"ts-w-season-standings__l\"><abbr title=\""+sviprijevodi[klijent.jezik].izgubljenih+"\">"+sviprijevodi[klijent.jezik].izgubljenihK+"</abbr></th>"+(punatablica?"<th class=\"ts-w-season-standings__gd\"><abbr title=\""+sviprijevodi[klijent.jezik].golrazlika+"\">"+sviprijevodi[klijent.jezik].golrazlikaK+"</abbr></th>":"") +
            "<th class=\"ts-w-season-standings__p\"><abbr title=\""+sviprijevodi[klijent.jezik].bodova+"\">"+sviprijevodi[klijent.jezik].bodovaK+"</abbr></th>"+(((punatablica)&&(medjusobne))?"<th class=\"ts-w-season-standings__p\"><abbr title=\""+sviprijevodi[klijent.jezik].medjusobne+"\">"+sviprijevodi[klijent.jezik].medjusobneK+"</abbr></th>":"")+(punatablica?"<th class=\"ts-w-season-standings__results\"><abbr title=\""+sviprijevodi[klijent.jezik].forma+"\">"+sviprijevodi[klijent.jezik].formaK+"</abbr></th>":"")+"</tr><tbody>";
        for (j = 0; j < tb.length; j++) {
            var medprikaz = false;
            if (medjusobne)
                medprikaz = (tb.findIndex(e => (e.bod == tb[j].bod)&&(e.e != tb[j].e))>-1);
            tablica += "<tr><td>" + tb[j].por + ".</th>"+(tip?'<td><span class="team-flag team-flag--lg"><i class="fi '+logocis(tb[j].e, tb[j].k, tb[j].vr, tb[j].kr)+'></i></span></td>':"<td class=\"ts-w-season-standings__logo\">"+(klijent.bezlogotipa?"":"<img src=\"" + logo(tb[j].e, tb[j].k, tb[j].vr, tb[j].kr) + ".png\" width=\"25\" height=\"20\" " + (klijent.wordpressispravak ? " style=\"margin-bottom: 0px;margin-left:0px;\"" : "") + ">"))+"</td>" +
                "<td class=\"ts-w-season-standings__name\">" + ((klijent.linkklubovi)&&(klijent.linkklubovi!="")?"<a href=\""+klijent.linkklubovi+(klijent.klubovieksterniid?tb[j].keid:tb[j].k)+"\">":"")+tb[j].n +((klijent.linkklubovi)&&(klijent.linkklubovi!="")?"</a>":"")+ "</td><td class=\"ts-w-season-standings__g\">" + tb[j].utk + "</td><td class=\"ts-w-season-standings__w\">" +
                tb[j].pob + "</td><td class=\"ts-w-season-standings__d\">" + tb[j].ner + "</td><td class=\"ts-w-season-standings__l\">" + tb[j].izg + "</td>"+(punatablica?"<td class=\"ts-w-season-standings__gd\">" +
                tb[j].dat + ":" + tb[j].prim + "</td>":"")+"<td class=\"ts-w-season-standings__p\">" + (natjecanjeobjekt.lige[i].kb ? (1.0*tb[j].bod/2).toFixed(1) : tb[j].bod) + "</td>"
                +(((punatablica)&&(medjusobne))?"<td class=\"ts-w-season-standings__gd\">"+(medprikaz?tb[j].medb+" ("+(tb[j].medr>0?"+":"")+tb[j].medr+")":"")+"</td>":"")+(punatablica?"<td class=\"ts-w-season-standings__results\">":"");
            forma = ""; n = 0;
//            alert(ut.length);
            for (k = ut.length - 1; (n < 6) && (k >= 0); k--) {
                if ((ut[k].st >= 2) && (ut[k].st <= 4) && ((ut[k].e1 == tb[j].n) || (ut[k].e2 == tb[j].n))) {
                    if (forma != "") forma += " ";
                    if ((ut[k].e1 == tb[j].n) && (ut[k].r1 > ut[k].r2) || (ut[k].e2 == tb[j].n) && (ut[k].r2 > ut[k].r1))
                        forma += "<span class=\"ts-w-result-mark ts-w-result-mark--green\"></span>";
                    if ((ut[k].e1 == tb[j].n) && (ut[k].r1 < ut[k].r2) || (ut[k].e2 == tb[j].n) && (ut[k].r2 < ut[k].r1))
                        forma += "<span class=\"ts-w-result-mark ts-w-result-mark--red\"></span>";
                    if ((ut[k].r1 == ut[k].r2))
                        forma += "<span class=\"ts-w-result-mark\"></span>";
                    n++;
                }
            }
            tablica += (punatablica?forma + "</td>":"")+"</tr>";
        }
        tablica += "</tbody></table>";
        if (tip) tablica += "</div>";
    }
    return tablica;
}

function MaleTablice(x, d, klijent, format) {
    var nt = d[2];
    if (d[2] == "*") d[2]=klijent.aktualnonatjecanje;
    jQuery.get(klijent.dataDir + "natjecanje" + d[2] + ".js?" + new Date().getTime(), function (data, status) {
        eval(data);

        x.innerHTML = Tablica(klijent, natjecanjeobjekt, format);
    });
}

function ucitajStatistikuTop(tip)
{
    rz = "";st = trenutninatjecanjeobjekt.statistika.stat;kt = "";
	switch (tip)
	{
		case 0: kt = "sutd"; break;
		case 1: kt = "ast"; break;
		case 2: kt = "opt"; break;
		case 3: kt = "op"; break;
	}
	for (var i = 0; i < 4; i++)
		$$("statlink"+i.toString()).className = "";
	$$("statlink"+tip).className = "active";	
    for (i = 0; i < st.length; i++)
    {
        if (!(st[i].opt)) st[i].opt = 0;
        if (!(st[i].op)) st[i].op = 0;
    }
    st.sort(dynamicSort("-"+kt));var n = 0;var rk = 1;stvr = "";
    for (var i = 0; (i < st.length)&&(n<10); i++) if (st[i].ek.length>0)
    {
        eval("vr = st[i]."+kt);
        if (vr)
        {
            if (tip==3) vr = vr.toFixed(1); 
            if (tip == 2) vr = vr.toFixed(0)+"%";
            if (st[i].dr) 
            {
            var gd = st[i].dr.split("-");
            gdr = parseInt(gd[0])%100;
            if (gdr<10) ngdr ="'0"+gdr; else ngdr = "'"+gdr;
            } else ngdr = "";
            if (stvr != vr) rk = n + 1;
            rz += "<div class=\"ts-w-season-leader\"><div class=\"ts-w-season-leader__item ts-w-season-leader__item--avatar\"><div class=\"ts-w-season-leader__image\">"+
            "<span class=\"ts-w-season-leader__rank\">"+rk+"</span>"+
            "<img src=\""+(st[i].f1?klijent.fotoDir+st[i].f1:klijent.noimage)+"\" alt=\""+st[i].ime+" "+st[i].prezime+"\"></div></div>"+
            "<div class=\"ts-w-season-leader__item ts-w-season-leader__item--info\">"+
            "<div class=\"ts-w-season-leader__name\"><a href=\""+klijent.linkigraci+st[i].ig+"/"+st[i].ek[0].igs+"\" title=\"Player profile: "+st[i].ime+" "+st[i].prezime+"\">"+st[i].ime+" "+st[i].prezime+"</a></div>"+
            "<ul class=\"ts-w-season-leader__data\"><li><abbr>"+st[i].ek[0].n+(st[i].ek.length>1?" / "+st[i].ek[1].n:"")+"</abbr></li>"+
            "<li><abbr >"+ngdr+"</abbr></li></ul></div><div class=\"ts-w-season-leader__item ts-w-season-leader__item--score\"><span class=\"ts-w-season-leader__score\">"+vr+"</span></div>"+
            "</div>";
            stvr = vr;
            n++;
        }
    }
    $$("statistikatop").innerHTML = rz;
}

function TopIgraci(x, d, klijent, format) {
    var nt = d[2];
    if (d[2] == "*") d[2]=klijent.aktualnonatjecanje;
    jQuery.get(klijent.dataDir + "natjecanje" + d[2] + ".js?" + new Date().getTime(), function (data, status) {
        eval(data);
        trenutninatjecanjeobjekt = natjecanjeobjekt;
        x.innerHTML = "<ul class=\"ts-w-season-leaders__nav\" id=\"statistikanavigacija\"><li><a href=\"javascript:ucitajStatistikuTop(0);\" id=\"statlink0\">"+sviprijevodi[klijent.jezik].najboljistrijelac+"</a></li>"+
            "<li><a href=\"javascript:ucitajStatistikuTop(1);\" id=\"statlink1\" >"+sviprijevodi[klijent.jezik].asistencije+"</a></li>"+
            "<li><a href=\"javascript:ucitajStatistikuTop(2);\" id=\"statlink2\">"+sviprijevodi[klijent.jezik].obranepostotak+"</a></li>"+
            "<li><a href=\"javascript:ucitajStatistikuTop(3);\" id=\"statlink3\">"+sviprijevodi[klijent.jezik].obraneprosijek+"</a></li></ul><div id=\"statistikatop\"></div>";
        ucitajStatistikuTop(0);
    
    });
}

function RasporedRezultati(x, d, klijent) {
    jQuery.get(klijent.dataDir + "svanatjecanja" + klijent.licenca + ".js?" + new Date().getTime(), function (data, status) {
        eval(data);
        svanatjecanja = natjecanja;
        var op = "";
        for (i = 0; i < natjecanja.length; i++)
        {
            if (natjecanja[i].tipnatjecanja == parseInt(d[2]))
            {
                var sz = sviprijevodi[klijent.jezik].sezona+" "+natjecanja[i].pg;
                if (natjecanja[i].pg != natjecanja[i].zg) sz+= "/"+natjecanja[i].zg;
                op += "<option value=\""+i+"\""+(i == 0?" selected":"")+">"+sz+"</option>";
            }
        }
        x.innerHTML = "<h4 class=\"sp_sl-c-section__title sp_sl-c-section__title--with-nav\"><div>"+sviprijevodi[klijent.jezik].rasporedpo+"</div><div class=\"sp_sl-c-section__label\"><input type=\"radio\" name=\"league-by\" id=\"league-by-round\" value=\"round\" checked=\"\" onChange=\"nacinprikazarasporeda = 0;prikaziRasporedReze();\"><label for=\"league-by-round\">"+sviprijevodi[klijent.jezik].kolo+"</label></div><div class=\"sl-c-section__label\"><input type=\"radio\" name=\"league-by\" id=\"league-by-date\" value=\"date\" onChange=\"nacinprikazarasporeda = 1;prikaziRasporedReze();\"><label for=\"league-by-date\">"+sviprijevodi[klijent.jezik].datum+"</label></div><div><select name=\"season\" id=\"season\" class=\"sp_sl-c-select sp_sl-c-select--type1\" onChange=\"UcitajNatjecanjeRasporedReze(this.value)\">"+op+"</select></div></h4><div id=\"rasporedcontainer\"></div>";
        nacinprikazarasporeda = 0;
        UcitajNatjecanjeRasporedReze(0);
    });
}

function prikaziRasporedReze()
{
    var natjecanjeobjekt = trenutninatjecanjeobjekt;

    rezultati = "<div class=\"sp_sl-c-section__body sp_sl-c-section--type-1\">";
    for (i = 0; i < natjecanjeobjekt.lige.length; i++) {
        ut = [...natjecanjeobjekt.lige[i].utakmice]; 
        if (natjecanjeobjekt.lige.length > 1) 
        rezultati += "<h5 class=\"sp_sl-c-section__title sp_sl-c-section__title__to-down\">" + natjecanjeobjekt.lige[i].naziv + "</h5>";

        if (nacinprikazarasporeda == 0)
        ut.sort(function (a, b) { if (a.kolo == b.kolo) return Date(a.pc) - Date(b.pc); else return a.kolo - b.kolo; }); else
        ut.sort(function (a, b) { if (a.pc == b.pc) return a.kolo - b.kolo;  else return Date(a.pc) - Date(b.pc); });
        stk = null; stp = null;
        for (k = 0; k < ut.length; k++) {
            if (ut[k].pc)
            {
            var dv = ut[k].pc.split("T");
            var dtd = dv[0].split("-");
            ut[k].d = dtd[2]+"."+dtd[1]+"."+dtd[0];
            } else ut[k].d=""; 
            if (nacinprikazarasporeda == 0) 
                if (ut[k].kolo != stk) {
                    rezultati += "<div class=\"sp_sl-c-section__subtitle\"><span>" + kolo(ut[k].kolo, natjecanjeobjekt.lige[i].kola)+"</span></div>";
                    stk = ut[k].kolo;
                }
            if (nacinprikazarasporeda == 1) 
                if (ut[k].d != stp) {
                    rezultati += "<div class=\"sp_sl-c-section__subtitle\"><span>" + ut[k].d+"</span></div>";
                    stp = ut[k].d;
                }
            rezultati += LiveUtakmica(ut[k], klijent, 1);
            
        }
    }
    rezultati += "</div>";
    $$("rasporedcontainer").innerHTML = rezultati;
}

function UcitajNatjecanjeRasporedReze(indeks)
{
    jQuery.get(klijent.dataDir + "natjecanje" + svanatjecanja[indeks].broj + ".js?" + new Date().getTime(), function (data, status) {
        eval(data);
        trenutninatjecanjeobjekt = natjecanjeobjekt;
        prikaziRasporedReze();
    });
}

function RasporedRezultatiKlub(x, d, klijent) {
    jQuery.get(klijent.dataDir + "natjecanje" + klijent.aktualnonatjecanje + ".js?" + new Date().getTime(), function (data, status) {
        eval(data);

        rezultati = "<div class=\"sp_sl-c-section__body sp_sl-c-section--type-1\">";
        var kl = 0;
        if (d[3].substr(0,1)=="#") kl = parseInt(getParam(parseInt(d[3].substr(1)))); else kl=parseInt(d[3]);
        for (i = 0; i < natjecanjeobjekt.lige.length; i++) {
//            ut = [...natjecanjeobjekt.lige[i].utakmice]; 
            ut = natjecanjeobjekt.lige[i].utakmice; 
            for (k = 0; k < ut.length; k++) if ((ut[k].k1eid==kl)||(ut[k].k2eid==kl))
                rezultati += LiveUtakmica(ut[k], klijent, 1);                            
        }
        rezultati += "</div>";
        x.innerHTML = rezultati;
    });
}

function Roster(x, d, klijent) {
    var kl = 0;var rz = "";var format = parseInt(d[3]);
    if (d[2].substr(0,1)=="#") kl = parseInt(getParam(parseInt(d[2].substr(1)))); else kl=parseInt(d[2]);
    jQuery.get(klijent.dataDir + "kle_" + kl + ".js?" + new Date().getTime(), function (data, status) {
        var osobe;var slike;
        eval(data);

        for (poz = 0; poz < 7; poz++)
        {
            rz += "<h4 class=\"content-box__title\">"+pozicijeDuljeMnozina[klijent.jezik][poz]+"</h4><ul class=\"player-roster-list\">";
            for (i = 0; i < osobe.length; i++) if (osobe[i].pozicija == poz)
            {
                var slika = slike.find(x => ((x.id == osobe[i].broj) && (x.format == format)));
                if (slika) img = klijent.fotoDir+slika.naziv; else img = klijent.noimage;
                if (osobe[i].datumrodjenja)
                {
                    drn = osobe[i].datumrodjenja.split("-");
                    gd = (parseInt(drn[0])%100);
                    dr = drn[2]+"."+drn[1]+"."+(gd<10?"0":"")+gd;
                } else dr="";
                rz+="<li class=\"player-roster-list-item\"><a href=\""+klijent.linkigraci+osobe[i].igrac+"\\"+osobe[i].broj+"\" title=\"To player profile\">"+
                    "<div class=\"player-roster-list-item-in\"><figure class=\"player-card\"><span class=\"player-card-number\">"+(osobe[i].dres?osobe[i].dres:"")+
                    "</span><img src=\""+img+"\" class=\"player-card-image\" alt=\""+osobe[i].ime+" "+osobe[i].prezime+"\"><div class=\"clearfix\"></div>"+
                    "<figcaption class=\"player-card-meta\"><div class=\"player-card-nationality\">"+(osobe[i].prijevod?osobe[i].prijevod:osobe[i].naziv)+"</div>"+
                    "<div class=\"player-card-meta-bottom\"><h5 class=\"player-card-name\">"+osobe[i].ime+" "+osobe[i].prezime+"</h5>"+
                    "<ul class=\"player-card-meta-list\"><li><span>"+dr+"</span></li>"+
                    "<li><span>"+(osobe[i].tezina?osobe[i].tezina+" "+sviprijevodi[klijent.jezik].kg:"")+"</span></li>"+
                    "<li><span>"+(osobe[i].visina?osobe[i].visina+" "+sviprijevodi[klijent.jezik].cm:"")+"</span></li></ul></div></figcaption>"+
                    "</figure></a></div></li>";
                
            }
            rz+="</ul>";
        }

        x.innerHTML = rz;
    });
}

function FotoUtakmica(x, d, klijent) {
    if (d[2].substring(0, 1) == "*") d[2] = getQueryVariable(d[2].slice(1));
    jQuery.get("https://www.sportinfocentar2.com/ziceri/webupitisapi.dll?tab=128&utakmica="+d[2], function (data, status) {
        eval(data);
        var rz = "";
        for (e = 1; e < 3; e++)
        {

            rz +="<h1>Ekipa "+e+"</h1><ul class=\"player-roster-list\">";
            for (i = 0; i < tab128.length; i++) if (tab128[i].rbekipa == e)
            {
                rz+="<li class=\"player-roster-list-item\">"+
                "<div class=\"player-roster-list-item-in\"><figure class=\"player-card\"><span class=\"player-card-number\">"+tab128[i].dres+
                "</span><img src=\"https://www.sportinfocentar2.com/coman/foto/"+tab128[i].sl+"\" class=\"player-card-image\" STYLE=\"margin: auto;max-width:200px\"><div class=\"clearfix\"></div>"+
                "<div class=\"player-card-meta-bottom\"><h5 class=\"player-card-name\" style=\"color:white;\">"+tab128[i].ime+" "+tab128[i].prezime+"</h5>"+
                "</div></figcaption>"+
                "</figure></div></li>";
            }
            
                
                    rz+="</ul>";
        }
        x.innerHTML = rz;
    });
}


function PromjeniSezonuIgrac(param, elid)
{
    pr = param.split("_");
    PrikazIgraca(parseInt(pr[0]), parseInt(pr[1]), $$(elid), parseInt(pr[2]));
}

function datumr(d)
{
    if (d)
    {
        drn = d.split("-");
        gd = (parseInt(drn[0])%100);
        return drn[2]+"."+drn[1]+"."+(gd<10?"0":"")+gd;
    } else return "";

}
function datump(dp)
{

    if (dp)
    {
    drn = dp.split("T")[0].split("-");
    gd = (parseInt(drn[0])%100);
    return drn[2]+"."+drn[1]+"."+(gd<10?"0":"")+gd;
    } else return "";
}


function PrikazIgraca(natjecanje, igs, x, format)
{
    var i = igracisezone.findIndex(x => (x.broj == igs));
    if (i == -1) kl = ""; else kl = igracisezone[i].eksterniid;
    
    var slika = slike.find(x => ((x.id == igracisezone[i].broj) && (x.format == format)));
    if (slika) img = klijent.fotoDir+slika.naziv; else img = klijent.noimage;

    if (osobe[0].datumrodjenja)
    {
        drn = osobe[0].datumrodjenja.split("-");
        gd = (parseInt(drn[0])%100);
        dr = drn[2]+"."+drn[1]+"."+(gd<10?"0":"")+gd;
    } else dr="";

    
    rz="<header class=\"club-page__header\"><div class=\"club-title\"><h1 class=\"club-title__name\">"+osobe[0].ime+" "+osobe[0].prezime+"</h1></div>"+
    "<div class=\"club-image igrac\"><img src=\""+klijent.klubbackground+kl+".jpg\"></div>"+
    "</header>"+
    "<div class=\"sl-l-container player-info\"><div class=\"sp_sl-l-row\"><div class=\"sp_sl-l-col--12 sp_sl-l-sm-col--3 sp_sl-l-md-col--2\">"+
    "<div class=\"player-image sp_sl-u-margin-bottom--2 sp_sl-u-md-margin-bottom--0 sp_sl-u-text-align--center sp_sl-u-md-text-align--left\">"+
    "<img src=\""+img+"\" alt=\""+osobe[0].ime+" "+osobe[0].prezime+"\" title=\""+osobe[0].ime+" "+osobe[0].prezime+"\"></div>"+
    "</div><div class=\"sp_sl-l-col--12 sp_sl-l-sm-col--6 sp_sl-l-md-col--7\"><dl class=\"sp_sl-l-row player-details\">"+
    "<dt class=\"sp_sl-l-col--12 sp_sl-l-md-col--5\">"+sviprijevodi[klijent.jezik].ime+"</dt>"+
    "<dd class=\"sp_sl-l-col--12 sp_sl-l-md-col--7\">"+osobe[0].ime+"</dd>"+
    "<dt class=\"sp_sl-l-col--12 sp_sl-l-md-col--5\">"+sviprijevodi[klijent.jezik].prezime+"</dt>"+
    "<dd class=\"sp_sl-l-col--12 sp_sl-l-md-col--7\">"+osobe[0].prezime+"</dd>"+
    "<dt class=\"sp_sl-l-col--12 sp_sl-l-md-col--5\">"+sviprijevodi[klijent.jezik].drzavljanstvo+"</dt>"+
    "<dd class=\"sp_sl-l-col--12 sp_sl-l-md-col--7\">"+(osobe[0].prijevod?osobe[0].prijevod:osobe[0].naziv)+"</dd>"+
    "<dt class=\"sp_sl-l-col--12 sp_sl-l-md-col--5\">"+sviprijevodi[klijent.jezik].datumrodjenja+"</dt>"+
    "<dd class=\"sp_sl-l-col--12 sp_sl-l-md-col--7\">"+dr+"</dd>"+
    "<dt class=\"sp_sl-l-col--12 sp_sl-l-md-col--5\">"+sviprijevodi[klijent.jezik].tezina+"</dt>"+
    "<dd class=\"sp_sl-l-col--12 sp_sl-l-md-col--7\">"+(igracisezone[i].tezina?igracisezone[i].tezina+" "+sviprijevodi[klijent.jezik].kg:"")+"</dd>"+
    "<dt class=\"sp_sl-l-col--12 sp_sl-l-md-col--5\">"+sviprijevodi[klijent.jezik].visina+"</dt>"+
    "<dd class=\"sp_sl-l-col--12 sp_sl-l-md-col--7\">"+(igracisezone[i].visina?igracisezone[i].visina+" "+sviprijevodi[klijent.jezik].cm:"")+"</dd>"+
    "<dt class=\"sp_sl-l-col--12 sp_sl-l-md-col--5\">"+sviprijevodi[klijent.jezik].pozicija+"</dt>"+
    "<dd class=\"sp_sl-l-col--12 sp_sl-l-md-col--7\">"+pozicijeDulje[klijent.jezik][igracisezone[i].pozicija]+"</dd>"+
    "</dl></div><div class=\"sp_sl-l-col--12 sp_sl-l-sm-col--3 sp_sl-l-md-col--3\"><div class=\"player-club\">"+
    "<div class=\"club-title__logo\"><span class=\"game-team__logo game-team__logo--fluid\">"+
    "<img src=\""+klijent.klubexlogo+kl+".png\" alt=\""+igracisezone[i].nazivkluba+"\" title=\""+igracisezone[i].nazivkluba+"\"></span></div>"+
    "<div class=\"player-number\">"+(igracisezone[i].dres?"#"+igracisezone[i].dres:"")+"</div></div></div>"+
    "</div>";
    if (igracisezone[i].pozicija != 6)  
        naslov = "<th colspan=\"3\" scope=\"col\">&nbsp;</th>"+
        "<th scope=\"col\" title=\""+sviprijevodi[klijent.jezik].utakmica+"\">"+sviprijevodi[klijent.jezik].utakmicaK+"</th>"+
        "<th scope=\"col\" title=\""+sviprijevodi[klijent.jezik].sut+"\">"+sviprijevodi[klijent.jezik].sutK+"</th>"+
        "<th scope=\"col\" title=\""+sviprijevodi[klijent.jezik].sut+" "+pozicije[klijent.jezik][0]+"\">"+pozicije[klijent.jezik][0]+"</th>"+
        "<th scope=\"col\" title=\"Shooting 7m\">7m</th>"+
        "<th scope=\"col\" title=\"Shooting 9m (back)\">9m</th>"+
        "<th scope=\"col\" title=\"Shooting 6m (line)\">6m</th>"+
        "<th scope=\"col\" title=\"Shooting Breakthrough\">Brk.</th>"+
        "<th scope=\"col\" title=\"Shooting Fastbreak\">FB</th>"+
        "<th scope=\"col\" title=\"Assists\">Ass.</th>"+
        "<th scope=\"col\" title=\"Turnovers\">Trn.</th>"+
        "<th scope=\"col\" title=\"Steals\">Stl.</th>"+
        "<th scope=\"col\" title=\"7m received (earned)\">7m.rc.</th>"+
        "<th scope=\"col\" title=\"7m commited\">7m.cm.</th>"+
        "<th scope=\"col\" title=\"2 minutes suspensions\">2m</th>"+
        "<th scope=\"col\" title=\"2 minutes suspensions received (earned)\">2m.rc.</th>"+
        "<th scope=\"col\" title=\"Yellow cards\">YC.</th>"+
        "<th scope=\"col\" title=\"Red cards\">Red</th>"; else 
        naslov ="<th colspan=\"3\" scope=\"col\">&nbsp;</th>"+
        "<th scope=\"col\" title=\"Games\">Gms.</th>"+
        "<th scope=\"col\" title=\"Shooting\">Sht</th>"+
        "<th scope=\"col\" title=\"Saves\">Saves</th>"+
        "<th scope=\"col\" title=\"Saves Wing\">Wing</th>"+
        "<th scope=\"col\" title=\"Saves 7m\">7m</th>"+
        "<th scope=\"col\" title=\"Saves 9m (back)\">9m</th>"+
        "<th scope=\"col\" title=\"Saves 6m (line)\">6m</th>"+
        "<th scope=\"col\" title=\"Saves Breakthrough\">Brk.</th>"+
        "<th scope=\"col\" title=\"Saves Fastbreak\">FB</th>"+
        "<th scope=\"col\" title=\"Assists\">Ass.</th>"+
        "<th scope=\"col\" title=\"Turnovers\">Trn.</th>"+
        "<th scope=\"col\" title=\"Steals\">Stl.</th>"+
        "<th scope=\"col\" title=\"7m commited\">7m.cm.</th>"+
        "<th scope=\"col\" title=\"2 minutes suspensions\">2m</th>"+
        "<th scope=\"col\" title=\"Yellow cards\">YC.</th>"+
        "<th scope=\"col\" title=\"Red cards\">Red</th>";


    if (statistika.length>0)
    {
    rz+="<div class=\"player-stats\"><div class=\"sl-c-table--responsive\"><table width=\"100%\" border=\"0\" class=\"ts-w-table sp_sl-u-margin-bottom--3\"  ><thead>"+
    "<tr id=\"naslov\">"+naslov+"</tr></thead>"+
    "<tbody><tr id=\"prvired\"><td colspan=\"3\" class=\"ts-w-text-align--left ts-w-table-fill--white\"><select name=\"season\" id=\"season\" class=\"sp_sl-c-select sp_sl-c-select--type2\" onchange=\"PromjeniSezonuIgrac(this.value, '"+x.id+"');\">";

    pg = 0; zg = 0;
    for (j = 0; j < statistika.length; j++)
    {
        if ((statistika[j].pg != pg)||(statistika[j].zg != zg))
        {
            var ni = igracisezone.findIndex(x => (x.pg == statistika[j].pg) && (x.zg == statistika[j].zg));
            if (ni == -1) ni = igracisezone.findIndex(x => (x.aktivan == 1));
            if (ni == -1) ni = 0;
            rz += "<option value=\""+statistika[j].natjecanje+"_"+igracisezone[ni].broj+"_"+format+"\" "+(statistika[j].natjecanje==natjecanje?"selected":"")+">"+sviprijevodi[klijent.jezik].sezona+" "+statistika[j].pg+"/"+statistika[j].zg+"</option>";
        }
        pg = statistika[j].pg;
        zg = statistika[j].zg;
    }
    rz+="</select></td>";
    p = statistika.find(x => (x.natjecanje == natjecanje) && (x.ekipa == 0));
    if (p)
    {
    if (igracisezone[i].pozicija != 6)
    rz += "<td>"+p.utakmica+" ("+p.utakmicai+")</td>"+
     "<td>"+p.sutd+"/"+p.sutp+"<br/>"+Math.round(p.sutpst*100)+"%</td>"+
     "<td>"+p.sutkrilod+"/"+p.sutkrilop+"<br/>"+Math.round(p.sutkrilopst*100)+"%</td>"+
     "<td>"+p.sutsedmeracd+"/"+p.sutsedmeracp+"<br/>"+Math.round(p.sutsedmeracpst*100)+"%</td>"+
     "<td>"+p.sutizvanad+"/"+p.sutizvanap+"<br/>"+Math.round(p.sutizvanapst*100)+"%</td>"+
     "<td>"+p.sutcrtad+"/"+p.sutcrtap+"<br/>"+Math.round(p.sutcrtapst*100)+"%</td>"+
     "<td>"+p.sutpolukontrad+"/"+p.sutpolukontrap+"<br/>"+Math.round(p.sutpoluokntrapst*100)+"%</td>"+
     "<td>"+p.sutkontrad+"/"+p.sutkontrap+"<br/>"+Math.round(p.sutkontrapst*100)+"%</td>"+
     "<td>"+p.asistencija+"<br/>"+p.asistencijap.toFixed(2)+"</td>"+
     "<td>"+p.tehnickih+"<br/>"+p.tehnickihp.toFixed(2)+"</td>"+
     "<td>"+p.osvojenih+"<br/>"+p.osvojenihp.toFixed(2)+"</td>"+
     "<td>"+p.izborenih7m+"<br/>"+p.izborenih7mp.toFixed(2)+"</td>"+
     "<td>"+p.skrivljenih7m+"<br/>"+p.skrivljenih7mp.toFixed(2)+"</td>"+
     "<td>"+p.iskljucenja+"<br/>"+p.iskljucenjap.toFixed(2)+"</td>"+
     "<td>"+p.izborenihisk+"<br/>"+p.izborenihiskp.toFixed(2)+"</td>"+
     "<td>"+p.zutih+"<br/>"+p.zutihp.toFixed(2)+"</td>"+
     "<td>"+p.crvenih+"<br/>"+p.crvenihp.toFixed(2)+"</td>"; else
    rz += "<td>"+p.utakmica+" ("+p.utakmicai+")</td>"+
     "<td>"+p.sutd+"/"+p.sutp+"<br/>"+Math.round(p.sutpst*100)+"%</td>"+
     "<td>"+p.obraned+"/"+p.obranep+"<br/>"+Math.round(p.obranepst*100)+"%</td>"+
     "<td>"+p.obranekrilod+"/"+p.obranekrilop+"<br/>"+Math.round(p.obranekrilopst*100)+"%</td>"+
     "<td>"+p.obranesedmeracd+"/"+p.obranesedmeracp+"<br/>"+Math.round(p.obranesedmeracpst*100)+"%</td>"+
     "<td>"+p.obraneizvanad+"/"+p.obraneizvanap+"<br/>"+Math.round(p.obraneizvanapst*100)+"%</td>"+
     "<td>"+p.obranecrtad+"/"+p.obranecrtap+"<br/>"+Math.round(p.obranecrtapst*100)+"%</td>"+
     "<td>"+p.obranepolukontrad+"/"+p.obranepolukontrap+"<br/>"+Math.round(p.obranepolukontrapst*100)+"%</td>"+
     "<td>"+p.obranekontrad+"/"+p.obranekontrap+"<br/>"+Math.round(p.obranekontrapst*100)+"%</td>"+
     "<td>"+p.asistencija+"<br/>"+p.asistencijap.toFixed(2)+"</td>"+
     "<td>"+p.tehnickih+"<br/>"+p.tehnickihp.toFixed(2)+"</td>"+
     "<td>"+p.osvojenih+"<br/>"+p.osvojenihp.toFixed(2)+"</td>"+
     "<td>"+p.skrivljenih7m+"<br/>"+p.skrivljenih7mp.toFixed(2)+"</td>"+
     "<td>"+p.iskljucenja+"<br/>"+p.iskljucenjap.toFixed(2)+"</td>"+
     "<td>"+p.zutih+"<br/>"+p.zutihp.toFixed(2)+"</td>"+
     "<td>"+p.crvenih+"<br/>"+p.crvenihp.toFixed(2)+"</td>";
    }
    rz+="</tr>";
    for (j=0; j < statistika.length; j++)
    {
        if ((statistika[j].natjecanje == natjecanje) && (statistika[j].ekipa>0))
        {
            rz+="<tr><td colspan=\"20\" class=\"ts-w-table-fill--orange ts-w-table-text--title\">"+statistika[j].naziv+"</td></tr>";
            for (k=0; k < utakmice.length; k++)
            {
                if ((utakmice[k].natjecanje == natjecanje)&&(utakmice[k].ekipa==statistika[j].ekipa)&&(utakmice[k].rola==0))
                {
                    u = utakmice[k];
                    if (u.pocetak)
                    {
                        drn = u.pocetak.split("T")[0].split("-");
                        gd = (parseInt(drn[0])%100);
                        dr = drn[2]+"."+drn[1]+"."+(gd<10?"0":"")+gd;
                    } else dr="";
                
                    rz += "<tr><td class=\"ts-w-table-fill--green\">"+dr+".</td><td class=\"ts-w-table-fill--green\">"+sviprijevodi[klijent.jezik].domavani[u.dg]+"</td>"+
                    "<td class=\"ts-w-text-align--left ts-w-table-fill--green\"><a href=\""+klijent.linkutakmica+u.eksterniid+"\" style=\"color:white;\">"+u.protivnik+" "+(u.dg==0?u.r1+":"+u.r2:+u.r2+":"+u.r1)+"</a></td>"+
                         "<td></td><td>"+(u.sutp?u.sutd+"/"+u.sutp:"&nbsp;")+"</td>";
                    if (igracisezone[i].pozicija != 6)
                    rz += "<td>"+(u.sutkrilop?u.sutkrilod+"/"+u.sutkrilop:"&nbsp;")+"</td>"+
                    "<td>"+(u.sutsedmeracp?u.sutsedmeracd+"/"+u.sutsedmeracp:"&nbsp;")+"</td>"+
                    "<td>"+(u.sutizvanap?u.sutizvanad+"/"+u.sutizvanap:"&nbsp;")+"</td>"+
                    "<td>"+(u.sutcrtap?u.sutcrtad+"/"+u.sutcrtap:"&nbsp;")+"</td>"+
                    "<td>"+(u.sutprolazp?u.sutprolazd+"/"+u.sutprolazp:"&nbsp;")+"</td>"+
                    "<td>"+(u.sutkontrap?u.sutkontrad+"/"+u.sutkontrap:"&nbsp;")+"</td>"+
                    "<td>"+(u.asistencija?u.asistencija:"&nbsp;")+"</td>"+
                    "<td>"+(u.tehnickih?u.tehnickih:"&nbsp;")+"</td>"+
                    "<td>"+(u.osvojenih?u.osvojenih:"&nbsp;")+"</td>"+
                    "<td>"+(u.izborenihsedmeraca?u.izborenihsedmeraca:"&nbsp;")+"</td>"+
                    "<td>"+(u.skrivljenihsedmeraca?u.skrivljenihsedmeraca:"&nbsp;")+"</td>"+
                    "<td>"+(u.iskljucenja?u.iskljucenja:"&nbsp;")+"</td>"+
                    "<td>"+(u.izborenihiskljucenja?u.izborenihiskljucenja:"&nbsp;")+"</td>"+
                    "<td>"+(u.zutih?u.zutih:"&nbsp;")+"</td>"+
                    "<td>"+(u.crvenih?u.crvenih:"&nbsp;")+"</td></tr>"; else
                    rz += "<td>"+(u.obranep?u.obraned+"/"+u.obranep:"&nbsp;")+"</td>"+
                    "<td>"+(u.obranekrilop?u.obranekrilod+"/"+u.obranekrilop:"&nbsp;")+"</td>"+
                    "<td>"+(u.obranesedemeracd?u.obranesedemeracd+"/"+u.obranesedemeracp:"&nbsp;")+"</td>"+
                    "<td>"+(u.obraneizvanad?u.obraneizvanad+"/"+u.obraneizvanap:"&nbsp;")+"</td>"+
                    "<td>"+(u.obranecrtad?u.obranecrtad+"/"+u.obranecrtap:"&nbsp;")+"</td>"+
                    "<td>"+(u.obranepolukontrad?u.obranepolukontrad+"/"+u.obranepolukontrap:"&nbsp;")+"</td>"+
                    "<td>"+(u.obranekontrad?u.obranekontrad+"/"+u.obranekontrap:"&nbsp;")+"</td>"+
                    "<td>"+(u.asistencija?u.asistencija:"&nbsp;")+"</td>"+
                    "<td>"+(u.tehnickih?u.tehnickih:"&nbsp;")+"</td>"+
                    "<td>"+(u.osvojenih?u.osvojenih:"&nbsp;")+"</td>"+
                    "<td>"+(u.skrivljenihsedmeraca?u.skrivljenihsedmeraca:"&nbsp;")+"</td>"+
                    "<td>"+(u.iskljucenja?u.iskljucenja:"&nbsp;")+"</td>"+
                    "<td>"+(u.zutih?u.zutih:"&nbsp;")+"</td>"+
                    "<td>"+(u.crvenih?u.crvenih:"&nbsp;")+"</td></tr>";

                }
            }
        }
    }
    rz+=
    "</tbody>"+
    "</table></div></div>";
    }   
    rz+=
    "</div>";
    x.innerHTML = rz;

}

function Igrac(x, d, klijent) {
    var ig = 0;var rz = "";
    if (d[2].substr(0,1)=="#") ig = parseInt(getParam(parseInt(d[2].substr(1)))); else ig=parseInt(d[2]);
    if (d[3].substr(0,1)=="#") igs = parseInt(getParam(parseInt(d[3].substr(1)))); else igs=parseInt(d[3]);
    var format = parseInt(d[4]);
    jQuery.get(klijent.dataDir + "igraci\\ig_" + ig + ".js?" + new Date().getTime(), function (data, status) {
        eval(data);
        var i = igracisezone.findIndex(x => (x.broj == igs));
        var st = statistika.findIndex(x => (x.pg == igracisezone[i].pg)&&(x.zg == igracisezone[i].zg));
        if (st == -1) st = 0;
        nt = 0;
        if (statistika.length > 0) nt = statistika[st].natjecanje;
        PrikazIgraca(nt, igs, x, format);
    });
}



function RasporedRezultatiKlub(x, d, klijent) {
    jQuery.get(klijent.dataDir + "natjecanje" + klijent.aktualnonatjecanje + ".js?" + new Date().getTime(), function (data, status) {
        eval(data);

        rezultati = "<div class=\"sp_sl-c-section__body sp_sl-c-section--type-1\">";
        var kl = 0;
        if (d[3].substr(0,1)=="#") kl = parseInt(getParam(parseInt(d[3].substr(1)))); else kl=parseInt(d[3]);
        for (i = 0; i < natjecanjeobjekt.lige.length; i++) {
//            ut = [...natjecanjeobjekt.lige[i].utakmice]; 
            ut = natjecanjeobjekt.lige[i].utakmice; 
            for (k = 0; k < ut.length; k++) if ((ut[k].k1eid==kl)||(ut[k].k2eid==kl))
                rezultati += LiveUtakmica(ut[k], klijent, 1);                            
        }
        rezultati += "</div>";
        x.innerHTML = rezultati;
    });
}

function getTextAfterLastSpace(str) {
  const lastSpaceIndex = str.lastIndexOf(" ");
  if (lastSpaceIndex === -1) {
    // Ako nema razmaka, vrati cijeli string
    return str;
  }
  return str.substring(lastSpaceIndex + 1);
}

function statistikaEHF(br, ob)
{
  if (br == 0) naslov = "Top Scorers";
  if (br == 1) naslov = "Top Scorers 7m";
  if (br == 2) naslov = "Assists";
  if (br == 3) naslov = "Goalkeeper Saves";
  if (br == 4) naslov = "Goalkeeper Saves 7m";
  if (br == 5) naslov = "Top Scorers";
  if (br == 6) naslov = "Top Scorers 7m";
  if (br == 7) naslov = "Assists";
  if (br == 8) naslov = "Steals";
  if (br == 9) naslov = "Goalkeeper Saves";
  if (br == 10) naslov = "Goalkeeper Saves 7m";
  if (br>=5) pl = "-players"; else pl = "";

  $$("spanStatistics"+pl).innerHTML = naslov;
  st = '<div class="container-full-width"><div class="container margin--bottom-sm"><div class="table-responsive"><div class="sl-table-head"><h3 class="sl-title">'+naslov+'</h2></div></div></div>'
  var statistika = natjecanjaspremljeno[0].statistika;
  if (statistika)
  {
     st += '<table class="table table--responsive statistic-leaderboard " title="'+naslov+'"><tbody>';
    for (i = 0 ; i < statistika.stat.length; i++)
    {
      if (statistika.stat[i].obrd == null) statistika.stat[i].obrd = 0;
      if (statistika.stat[i].o7d == null) statistika.stat[i].o7d = 0;
    }
		statistika.stat.sort(dynamicSort(ehfstat[br].s));
		var k = 0;
		for (var j = 0; (j < statistika.stat.length)&&(k<ehfstat[br].max); j++)
		{
			x = statistika.stat[j];
			if ((ehfstat[br].tp == 0)&&(x.ig>0)||(ehfstat[br].tp == 1)&&(x.ig == 0))
			{
			if (eval(ehfstat[br].mn))
			{
				k++;
				st += '<tr'+(k<4?' class="statistic-leaderboard--top-three"':'')+'><td class="sl-position"><span>'+k+'</span></td>';
				if (ehfstat[br].tp == 0)
				{
					st +='<td class="sl-name'+(k<4?' sl-name--lg':'')+'" style="white-space: nowrap;"><a href="#"><span class="firstname">'+x.prezime+'</span> <span class="lastname">'+x.ime+'</span></a></td><td class="sl-country"><img class="team-flag" src="/frontend.kw/dist/assets/img/flags/'+x.ekkr+'.svg"></td>';
				} else if (ehfstat[br].tp == 1)
				{
          st += '<td class="sl-team"><a href="#"><img class="country-flag" src="/frontend.kw/dist/assets/img/flags/'+x.ekkr+'.svg" "><span class="country-name">'+x.ne+'</span></a></td>';
				}
				for (l = 0; l < ehfstat[br].p.length; l++)
					st+='<td class="sl-data">'+eval(ehfstat[br].p[l])+(k<4?'<span class="label">'+ehfstat[br].n[l]+'</span>':'')+"</td>";
				st += "</tr>";
			}
			}
		}
     
      
     st += '</tbody></table>';
    
  }

  $$("statistics-response"+pl).innerHTML = st;
}

function NatjecanjeEHFPrikaz(x, d, klijent, tab, rb, natjecanjeobjekt, liveobnova) {
  sve = '<div class="table-caption"><span class="caption-text">Final Tournament</span> <a class="btn btn--primary caption-link" href="https://sportinfocentar2.com/coman/natjecanja/'+d[2]+'/summary.pdf" title="Round Report"><span class="caption-link-text">Round Report</span><span class="icon ehf-file-pdf" aria-hidden="true"></span></a></a></div>';
  lg = [...natjecanjeobjekt.lige];
  lg.sort(function (a, b) { if (a.f == b.f) return Date(a.r) - Date(b.r); else return a.f - b.f; });
  sve += '<div class="margin--top-sm">';
  for (var i = 0; i < lg.length; i++) 
  {

        if (lg[i].t == 0)
        {
        sve += '<div class="margin--bottom-sm"><div class="table-responsive"><table class="table table--big table--theme" title="'+lg[i].naziv+'"><thead><tr><th>'+lg[i].naziv+'</th><th class="align--right"><abbr title="Games Played">GP</abbr></th><th class="align--right mobile--hidden"><abbr title="Wins">W</abbr></th><th class="align--right mobile--hidden"><abbr title="Loss">L</abbr></th><th class="align--right mobile--hidden"><abbr title="Sets">Sets</abbr></th><th class="align--right mobile--hidden"><abbr title="Sets Difference">Set Diff</abbr></th><th class="align--right mobile--hidden">Goals</th><th class="align--right mobile--hidden"><abbr title="Goals Difference">GOAL DIFF</abbr></th><th class="align--right"><abbr title="Points">PTS</abbr></th></tr></thead>';

        sve += "<tbody>";
    
        tb = lg[i].tablica;
        for (var j = 0; j < tb.length; j++) 
            sve += "<tr><td>"+ tb[j].por +". "+tb[j].n+' </td><td class="align--right">'+tb[j].utk +'</td><td class="align--right mobile--hidden">'+tb[j].pob +'</td><td class="align--right mobile--hidden">'+tb[j].izg +'</td>'+
               '<td class="align--right mobile--hidden">'+tb[j].dat + " : " + tb[j].prim +'</td><td class="align--right mobile--hidden">'+(tb[j].raz>0?"+":"")+tb[j].raz +'</td><td class="align--right mobile--hidden">'+tb[j].poendat + " : " + tb[j].poenprim +'</td><td class="align--right mobile--hidden">'+(tb[j].poenraz>0?"+":"")+tb[j].poenraz +'</td><td class="align--right">'+tb[j].bod +'</td></tr>';

        }

        if (lg[i].t == 0)
        {
          sve += '<tr><td colspan="9" class="cell--padding-reset"><div class="pagination-collapse-wrapper"><span class="pagenation-toggle-text">Matches</span></div>';
          sve += '<div><div id="pagination-pages" class="pagination-pages"><div>';
          sve += '<div class="results-table"><div class="table-header table-header--results"><span data-header="matches">Matches</span><span data-header="date">DATE &#x2022; TIME (CET)</span><span data-header="results">RESULTS</span><span data-header="round">Round</span><span data-header="group">GROUP</span></div>';
        }

        ut = [...lg[i].utakmice];
        if (lg[i].t == 0)
        ut.sort(function (a, b) { if (a.kolo == b.kolo) {return new Date(a.pc) - new Date(b.pc);} else return a.kolo - b.kolo; });
        sve += '<div class="table-body">';stk = 0;
        for (var k = 0; k < ut.length; k++) {
          d = new Date(ut[k].pc);
          var n1 = (ut[k].e1!=''?ut[k].e1:ut[k].o1);
          var n2 = (ut[k].e2!=''?ut[k].e2:ut[k].o2);
          if ((ut[k].kolo != stk)&&(lg[i].t == 1))
          {
            if (stk != 0)  sve += '</div></div></div>';
            sve += '<div class="margin--top-sm"><div class="results-table"><div class="table-caption"><span class="caption-text">'+kolo(ut[k].kolo, lg[i].kola)+'</span></div>';
            sve += '<div class="results-table"><div class="table-header table-header--results"><span data-header="matches">Matches</span><span data-header="date">DATE &#x2022; TIME (CET)</span><span data-header="results">RESULTS</span><span data-header="round">Round</span><span data-header="group">GROUP</span></div>';
          }
          if (klijent.linkutakmica.indexOf("[utakmica]") == -1)
          linkutakmica =  klijent.linkutakmica + (klijent.eksterniID?ut[k].eksterniid:ut[k].broj); else
          linkutakmica =  (klijent.linkutakmica.replace("[utakmica]", (klijent.eksterniID?ut[k].eksterniid:ut[k].broj)).replace("[naziv]", slugify(ut[k].e1)+"-"+slugify(ut[k].e2)));

          sve += '<a href="'+linkutakmica+'" class="table-row table-row--results"><div class="time-and-location-block"><span class="date">'+d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'2-digit',year:'numeric'})+'</span>'+
            '<span class="time-and-location">'+d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})+' (CET), '+ut[k].mmjesto+'</span></div>'+
            '<div class="team-block team-block--first"><span class="name">'+n1+'</span> '+(ut[k].kr1!=''?'<img class="flag" data-src="/frontend.kw/dist/assets/img/flags/'+ut[k].kr1+'.svg" src="/frontend.kw/dist/assets/img/flags/'+ut[k].kr1+'.svg" lazy="loaded">':'')+' <span class="score">'+(((ut[k].st >= 1) && (ut[k].st <= 4) || (ut[k].st == 7))?ut[k].r1:'')+'</span></div><span class="vs-block">vs</span> '+
            '<div class="team-block team-block--second"><span class="name">'+n2+'</span> '+(ut[k].kr2!=''?'<img class="flag" data-src="/frontend.kw/dist/assets/img/flags/'+ut[k].kr2+'.svg" src="/frontend.kw/dist/assets/img/flags/'+ut[k].kr2+'.svg" lazy="loaded">':'')+' <span class="score">'+(((ut[k].st >= 1) && (ut[k].st <= 4) || (ut[k].st == 7))?ut[k].r2:'')+'</span></div>'+
            '<span class="round-block">Final Tournament</span> <span class="group-block">'+(lg[i].t==0?getTextAfterLastSpace(lg[i].naziv):'')+'</span></a>';
          stk = ut[k].kolo;
        }
        sve += '</div>';
        
        sve += '</div></div></div>';
        if (lg[i].t == 0)
        {
        sve +  '</td></tr>';
        sve += '</tbody></table></div></div>';
        }
  }
  sve += "</div>";

  sve += '<br/><br/><br/><br/><div class="page-intro-wrapper page-intro-tag page-intro-wrapper--noshadow page-intro-wrapper—borderbottom"><div class="container"><div class="page-intro-container"><h2 class="page-intro-title has--image"><span class="page-intro-title-inner">Team Stats</span></h1>'+
          '<div class="dropdown"><button id="btnStatistics" class="dropdown-toggle js-dropdown" aria-haspopup="true" aria-expanded="true" type="button" aria-selected="false">'+
          '<span id="spanStatistics" class="competition">Top Scorers 7M</span></button><div id="dropdownStatisticItems" class="dropdown-menu dropdown--left" aria-labelledby="btnStatistics">'+
          '<ul class="dropdown-ul">'+
          '<li class="dropdown-li"><a class="dropdown-a" href="javascript:;" onclick="statistikaEHF(0, this);">Top Scorers</a></li>'+
          '<li class="dropdown-li"><a class="dropdown-a" href="javascript:;" onclick="statistikaEHF(1, this);">Top Scorers 7m</a></li>'+
          '<li class="dropdown-li"><a class="dropdown-a" href="javascript:;" onclick="statistikaEHF(2, this);">Assists</a></li>'+
          '<li class="dropdown-li"><a class="dropdown-a" href="javascript:;" onclick="statistikaEHF(3, this);">Goalkeeper Saves</a></li>'+
          '<li class="dropdown-li"><a class="dropdown-a" href="javascript:;" onclick="statistikaEHF(4, this);">Goalkeeper Saves 7m</a></li>'+
          '</ul></div></div></div></div></div>';

  sve += '<div id="statistics-response"></div>';


  sve += '<br/><br/><br/><br/><div class="page-intro-wrapper page-intro-tag page-intro-wrapper--noshadow page-intro-wrapper—borderbottom"><div class="container"><div class="page-intro-container"><h2 class="page-intro-title has--image"><span class="page-intro-title-inner">Player Stats</span></h1>'+
          '<div class="dropdown"><button id="btnStatistics" class="dropdown-toggle js-dropdown" aria-haspopup="true" aria-expanded="true" type="button" aria-selected="false">'+
          '<span id="spanStatistics-players" class="competition">Top Scorers 7M</span></button><div id="dropdownStatisticItems" class="dropdown-menu dropdown--left" aria-labelledby="btnStatistics">'+
          '<ul class="dropdown-ul">'+
          '<li class="dropdown-li"><a class="dropdown-a" href="javascript:;" onclick="statistikaEHF(5, this);">Top Scorers</a></li>'+
          '<li class="dropdown-li"><a class="dropdown-a" href="javascript:;" onclick="statistikaEHF(6, this);">Top Scorers 7m</a></li>'+
          '<li class="dropdown-li"><a class="dropdown-a" href="javascript:;" onclick="statistikaEHF(7, this);">Assists</a></li>'+
          '<li class="dropdown-li"><a class="dropdown-a" href="javascript:;" onclick="statistikaEHF(8, this);">Steals</a></li>'+
          '<li class="dropdown-li"><a class="dropdown-a" href="javascript:;" onclick="statistikaEHF(9, this);">Goalkeeper Saves</a></li>'+
          '<li class="dropdown-li"><a class="dropdown-a" href="javascript:;" onclick="statistikaEHF(10, this);">Goalkeeper Saves 7m</a></li>'+
          '</ul></div></div></div></div></div>';

  sve += '<div id="statistics-response-players"></div>';

  if (liveobnova == 0)
  {
     x.innerHTML = sve;
     statistikaEHF(0, this);
     statistikaEHF(5, this);
  }
}

function NatjecanjePuniPrikaz(x, d, klijent, tab, rb, natjecanjeobjekt, liveobnova) {
  sve = "";
  lg = [...natjecanjeobjekt.lige];
  lg.sort(function (a, b) { if (a.f == b.f) return Date(a.r) - Date(b.r); else return a.f - b.f; });
  for (var i = 0; i < lg.length; i++) 
  {
        sve += "<h5 class=\"sp_sl-c-section__supertitle sp_sl-c-section__title__to-down\">" +lg[i].naziv + "</h5>";
        if (lg[i].t == 0) sve += Tablica(klijent, natjecanjeobjekt, 1, lg[i].broj);

        ut = [...lg[i].utakmice];
        if (lg[i].t == 0)
        ut.sort(function (a, b) { if (a.kolo == b.kolo) {return new Date(a.pc) - new Date(b.pc);} else return a.kolo - b.kolo; });
        stk = 0; stt = 0;
        for (var k = 0; k < ut.length; k++) {
                if (ut[k].kolo != stk) {
                    sve += "<h6 class=\"sp_sl-c-section__subtitle\">" + kolo(ut[k].kolo, lg[i].kola)+"</h6>";
                    stk = ut[k].kolo;
                }
            if ((ut[k].st >= 1) && (ut[k].st <= 4) || (ut[k].st == 7)) {
                sve += LiveUtakmica(ut[k], klijent, 1);
            } else sve += RasporedUtakmica(ut[k], klijent, lg[i].sudionici);
        }
  }

  sve += "<br/><h5 class=\"sp_sl-c-section__supertitle sp_sl-c-section__title__to-down\">Cumulative statistics</h5>"+"<div class=\"stats-nav\"><div class=\"stats-nav__level-2\"><ul class=\"sp_sl-c-nav sp_sl-c-nav--pills\" id=\"menisezona"+d[2]+"\">"+ProcesirajStatistiku(natjecanjeobjekt.statistika, d[2], rb)+"</ul></div>"+
         "<div class=\"stats-nav__level-3\"><ul class=\"sp_sl-c-nav sp_sl-c-nav--pills\" id=\"menikategorija"+d[2]+"\"></ul></div></div>"+
         "<div class=\"sl-l-container\"><div class=\"sp_sl-c-table--responsive\" id=\"statistika"+d[2]+"\"></div></div>";

  if (liveobnova == 0)
     x.innerHTML = sve;
}

function NatjecanjePrikaz(x, d, klijent, tab, rb, natjecanjeobjekt, liveobnova) {
    for (i = 0; i < lv.length; i++) {
        var lgi = natjecanjeobjekt.lige.findIndex(x => x.broj == lv[i].liga);
        if (lgi > -1) {
//            alert(lv);
            var j = natjecanjeobjekt.lige[lgi].utakmice.findIndex(x => x.broj == lv[i].broj);
            if (j > -1)
            { natjecanjeobjekt.lige[lgi].utakmice[j] = lv[i];
            }
        }
    };
    tablica = Tablica(klijent, natjecanjeobjekt, 1);
    rezultati = "<div class=\"sp_sl-c-section__body sp_sl-c-section--type-1\">";
    raspored = rezultati; aktualno = rezultati; rezk = rezultati; raspk = rezultati; ukod = 0;
    for (i = 0; i < natjecanjeobjekt.lige.length; i++) {
        ut = [...natjecanjeobjekt.lige[i].utakmice]; nrez = ""; nakt = ""; nrezk = ""; nraspk = ""; if (natjecanjeobjekt.lige[i].tablica) var n = Math.trunc(natjecanjeobjekt.lige[i].tablica.length / 2); if (n ==0) n=5; nod = 0;
        for (k = ut.length - 1; k >= 0; k--) {
            if ((ut[k].st >= 1) && (ut[k].st <= 4) || (ut[k].st == 7)) {
                //                var utstring =  RezultatUtakmica(ut[k], klijent);
                var utstring = LiveUtakmica(ut[k], klijent, 1);
                nrez += utstring;
                nod++;
                if (nod <= n) nakt += utstring;
            }
        }
        nrasp = ""; ukod += nod; nr = 0;
        for (k = 0; k < ut.length; k++) {
            if (((ut[k].st >= 1) && (ut[k].st <= 4)) ) {
                utstring = RasporedUtakmica(ut[k], klijent, natjecanjeobjekt.lige[i].sudionici);
                nrasp += utstring;
                nr++;
                if (nr <= n) nakt += utstring;
            }
        }

        if (natjecanjeobjekt.lige[i].tr)
        ut.sort(function (a, b) { if (a.kolo == b.kolo) {if (a.tr == b.tr) {if (a.pc == b.pc) return a.broj-b.broj; else return Date(a.pc) - Date(b.pc);} else return a.tr-b.tr;} else return a.kolo - b.kolo; }); else
        ut.sort(function (a, b) { if (a.kolo == b.kolo) return Date(a.pc) - Date(b.pc); else return a.kolo - b.kolo; });
        stk = 0; stt = 0;
        for (k = ut.length - 1; k >= 0; k--) {
            if ((ut[k].st >= 1) && (ut[k].st <= 4) || (ut[k].st == 7)) {
                if (ut[k].kolo != stk) {
                    nrezk += "<h6 class=\"sp_sl-c-section__subtitle\">" + kolo(ut[k].kolo, natjecanjeobjekt.lige[i].kola)+"</h6>";
                    stk = ut[k].kolo;
                }
                if (natjecanjeobjekt.lige[i].tr)
                {
                    if (ut[k].tr != stt)
                    {
                        tr = natjecanjeobjekt.lige[i].turniri.find(x => x.b == ut[k].tr);
                        if (tr)
                        nrezk += "<h6 class=\"sp_sl-c-section__subtitle2\">Skupina " + tr.n +(tr.ok?" ("+tr.okn+")":"") + "</h6>";
                        stt = ut[k].tr;    
                    }
                }
                nrezk += LiveUtakmica(ut[k], klijent, 1);
            }
        }
        stk = 0; stt = 0;
        for (k = 0; k < ut.length; k++) {
            if (!((ut[k].st >= 1) && (ut[k].st <= 4)) && (ut[k].st != 7)) {
                if (ut[k].kolo != stk) {
                    nraspk += "<h6 class=\"sp_sl-c-section__subtitle\">" + kolo(ut[k].kolo, natjecanjeobjekt.lige[i].kola) + "</h6>";
                    stk = ut[k].kolo;
                }
                if (natjecanjeobjekt.lige[i].tr)
                {
                    if (ut[k].tr != stt)
                    {
                        tr = natjecanjeobjekt.lige[i].turniri.find(x => x.b == ut[k].tr);
                        if (tr)
                        nraspk += "<h6 class=\"sp_sl-c-section__subtitle2\">Skupina " + tr.n +(tr.ok?" ("+tr.okn+")":"") + "</h6>";
                        stt = ut[k].tr;    
                    }
                }
                nraspk += RasporedUtakmica(ut[k], klijent, natjecanjeobjekt.lige[i].sudionici);
            }
        }


        if (natjecanjeobjekt.lige.length > 1) {
            if (nrez != "") rezultati += "<h5 class=\"sp_sl-c-section__title sp_sl-c-section__title__to-down\">" + natjecanjeobjekt.lige[i].naziv + "</h5>" + nrez;
            if (nrasp != "") 
            {
                if (klijent.fazeredoslijed == 1) raspored = "<h5 class=\"sp_sl-c-section__title sp_sl-c-section__title__to-down\">" + natjecanjeobjekt.lige[i].naziv + "</h5>" + nrasp + raspored; else
                raspored += "<h5 class=\"sp_sl-c-section__title sp_sl-c-section__title__to-down\">" + natjecanjeobjekt.lige[i].naziv + "</h5>" + nrasp;
            }
            if (nakt != "") aktualno += "<h5 class=\"sp_sl-c-section__title sp_sl-c-section__title__to-down\">" + natjecanjeobjekt.lige[i].naziv + "</h5>" + nakt;
            if (nrezk != "") rezk += "<h5 class=\"sp_sl-c-section__title sp_sl-c-section__title__to-down\">" + natjecanjeobjekt.lige[i].naziv + "</h5>" + nrezk;
            if (nraspk != "") 
            {
                if (klijent.fazeredoslijed == 1) raspk = "<h5 class=\"sp_sl-c-section__title sp_sl-c-section__title__to-down\">" + natjecanjeobjekt.lige[i].naziv + "</h5>" + nraspk + raspk; else
                raspk += "<h5 class=\"sp_sl-c-section__title sp_sl-c-section__title__to-down\">" + natjecanjeobjekt.lige[i].naziv + "</h5>" + nraspk;
            }
        } else {
            rezultati += nrez; raspored += nrasp; aktualno += nakt; rezk += nrezk; raspk += nraspk;
        }
    }
    rezultati += "</div>";
    raspored += "</div>";
    aktualno += "</div>";


    strijelci = "";
    if (natjecanjeobjekt.strijelci) {
        strijelci = "<table width=\"100%\" border=\"0\" class=\"ts-w-season-standings ts-w-season-standings--large\">"; p = 1; st = 0; r = 1;
        for (i = 0; i < natjecanjeobjekt.strijelci.length; i++) {
            if (st != natjecanjeobjekt.strijelci[i].g) { r = p; st = natjecanjeobjekt.strijelci[i].g; }; p++;
            if (natjecanjeobjekt.strijelci[i].i != "")
                ip = natjecanjeobjekt.strijelci[i].i + " " + natjecanjeobjekt.strijelci[i].p; else ip = natjecanjeobjekt.strijelci[i].p;
            strijelci += "<tr><th scope=\"row\">" + r + ".</th><td class=\"ts-w-season-standings__logo logoScorers\">";
            for (j = 0; j < natjecanjeobjekt.strijelci[i].e.length; j++)
                strijelci += "<img src=\"" + klijent.logoDir + natjecanjeobjekt.strijelci[i].e[j].b + ".png\" width=\"25\" height=\"20\" title=\"" + natjecanjeobjekt.strijelci[i].e[j].n + "\">";
            strijelci += "</td><td class=\"ts-w-season-standings__name\">" + ip + "</td><td class=\"ts-w-season-standings__p\">" + natjecanjeobjekt.strijelci[i].g + "</td></tr>";
        }
        strijelci += "</table>";
    }
    var strijelci = "";
    
    var statistika = "";
    if (natjecanjeobjekt.statistika) if (natjecanjeobjekt.statistika.stat.length>0)
    {
//        if (klijent.licenca == 4)
        statistika = "<div class=\"stats-nav\"><div class=\"stats-nav__level-2\"><ul class=\"sp_sl-c-nav sp_sl-c-nav--pills\" id=\"menisezona"+d[2]+"\">"+ProcesirajStatistiku(natjecanjeobjekt.statistika, d[2], rb)+"</ul></div>"+
         "<div class=\"stats-nav__level-3\"><ul class=\"sp_sl-c-nav sp_sl-c-nav--pills\" id=\"menikategorija"+d[2]+"\"></ul></div></div>"+
         "<div class=\"sl-l-container\"><div class=\"sp_sl-c-table--responsive\" id=\"statistika"+d[2]+"\"></div></div>";
    }
    var dokumenti = "";
    if (natjecanjeobjekt.dokumenti) if (natjecanjeobjekt.dokumenti.length>0)
    {
        for (i = 0; i < natjecanjeobjekt.dokumenti.length; i++)
        {
            var dok = "";
            if (natjecanjeobjekt.dokumenti[i].tip == 6) dok = "<a href=\""+klijent.dataDir + "\\pdf\\ros_"+d[2]+"_"+natjecanjeobjekt.dokumenti[i].ekipa+".pdf\" target=_new>"+sviprijevodi[klijent.jezik].teamroster+" "+natjecanjeobjekt.dokumenti[i].nazivekipe+"</a>";
            dokumenti += "<div class=\"sp_sl-c-media entry-preview entry-preview--document sp_sl-u-margin-bottom--2  sp_sl-u-margin-top--2\">"+
             "<div class=\"sl-c-media__body\"><h6 class=\"entry-preview__title\">"+dok+"</h6>"+
             "</div></div></div>";
        }
    }
    var ekipe = "";
    if (natjecanjeobjekt.ekipe) if (natjecanjeobjekt.ekipe.length>0)
    {
      ekipe = "<div class=\"stats-nav\"><div class=\"stats-nav__level-2\"><ul class=\"sp_sl-c-nav sp_sl-c-nav--pills\" id=\"meniekipegl"+d[2]+"\">";
      for (i = 0; i < natjecanjeobjekt.ekipe.length; i++)
        ekipe += "<li class=\"sp_sl-c-nav__item\" id=\"ekipa_"+d[2]+'_'+i+"\"><a href=\"javascript:PostaviEkipu("+d[2]+', '+i+", "+rb+");\" class=\"sp_sl-c-nav__link\">"+natjecanjeobjekt.ekipe[i].naziv+"</a></li>";
      ekipe += "</ul></div>"+
      "<div class=\"stats-nav__level-3\"><ul class=\"sp_sl-c-nav sp_sl-c-nav--pills\" id=\"meniekipe"+d[2]+"\"></ul></div></div>"+
         "<div class=\"sl-l-container\"><div class=\"sp_sl-c-table--responsive\" id=\"statistikaekipe"+d[2]+"\"></div></div>";

    }
    

    var sadrzaj = "";
    if (d[3] == "1") {
        eval("akt_" + d[2] + "=aktualno; rezk_" + d[2] + "=rezk; raspk_" + d[2] + "=raspk;");
        sadrzaj = "<div style=\"margin:15px\"><div class=\"sp_naslov\">"+sviprijevodi[klijent.jezik].tablica+"</div>" + tablica + "</div><div  style=\"margin:15px\"><div class=\"sp_naslov\">"+sviprijevodi[klijent.jezik].rezultatiraspored+"</div><input "+(izborAktuelno==0?"checked=\"\"":"")+" type=\"radio\" name=\"league-by\" value=\"round\" onchange=\"promjeniSadrzaj('rz_" + d[2] + "', akt_" + d[2] + ", 0);\"/> <label for=\"league-by-round\">"+sviprijevodi[klijent.jezik].aktualno+"</label> <input "+(izborAktuelno==1?"checked=\"\"":"")+" type=\"radio\" name=\"league-by\" value=\"round\" onchange=\"promjeniSadrzaj('rz_" + d[2] + "', rezk_" + d[2] + ", 1);\"/> <label for=\"league-by-round\">"+sviprijevodi[klijent.jezik].rezultati+"</label> <input "+(izborAktuelno==2?"checked=\"\"":"")+" type=\"radio\" name=\"league-by\" value=\"round\" onchange=\"promjeniSadrzaj('rz_" + d[2] + "', raspk_" + d[2] + ", 2);\"/> <label for=\"league-by-round\">"+sviprijevodi[klijent.jezik].raspored+"</label><div id=\"rz_" + d[2] + "\">" + (izborAktuelno==0?aktualno:(izborAktuelno==1?rezk:raspk)) + "</div></div>";
        sve = "<div class=\"sp_sadrzaj\" id=\"sadrzaj_"+d[2]+"\">"+sadrzaj+"</div>";
        if (statistika != "")
        sve += "<div class=\"sp_naslov\">"+sviprijevodi[klijent.jezik].statistika+"</div>"+statistika;
    
    } else {
        sve = "<h5 class=\"sp_sl-c-section__supertitle sp_sl-c-section__title__to-down\">" + natjecanjeobjekt.naziv + "</h5>";
        sve += "<nav  id=\"tbs" + d[2] + "\"  class=\"sp_sl-u-padding-bottom--2\"><ul class=\"sp_sl-c-nav sp_sl-c-nav--tabs sp_sl-u-flex--column sp_sl-u-sm-flex--row game-page__nav\" " + (klijent.wordpressispravak ? " style=\"margin-bottom: 0px;margin-left:0px;\"" : "") + ">";
        var samost = false;var bezt = false;
        if (d.length>3) samost = (d[3] == "st");
        if (d.length>3) bezt = (d[3] == "bezt");
        if (natjecanjeobjekt.djelomicnopracenje) bezt = true;
        if ((tablica != "") && (samost == false) && (bezt == false))
            sve += "<li id=\"tbs" + d[2] + "_tablica\" class=\"sp_sl-c-nav__item\"" + (klijent.wordpressispravak ? " style=\"margin-bottom: 0px;margin-left:0px;\"" : "") + "><a class=\"sp_sl-c-nav__link\">"+sviprijevodi[klijent.jezik].tablica.toUpperCase()+"</a></li>";
        if (klijent.rasporedispred)
        {
            if (samost == false)
            sve += "<li id=\"tbs" + d[2] + "_raspored\" class=\"sp_sl-c-nav__item\"" + (klijent.wordpressispravak ? " style=\"margin-bottom: 0px;margin-left:0px;\"" : "") + "><a class=\"sp_sl-c-nav__link\">"+sviprijevodi[klijent.jezik].raspored.toUpperCase()+"</a></li>";
            if ((ukod > 0) && (samost == false))
            sve += "<li id=\"tbs" + d[2] + "_reze\" class=\"sp_sl-c-nav__item\"" + (klijent.wordpressispravak ? " style=\"margin-bottom: 0px;margin-left:0px;\"" : "") + "><a class=\"sp_sl-c-nav__link\">"+sviprijevodi[klijent.jezik].rezultati.toUpperCase()+"</a></li>";

        } else
        {
            if ((ukod > 0) && (samost == false))
                sve += "<li id=\"tbs" + d[2] + "_reze\" class=\"sp_sl-c-nav__item\"" + (klijent.wordpressispravak ? " style=\"margin-bottom: 0px;margin-left:0px;\"" : "") + "><a class=\"sp_sl-c-nav__link\">"+sviprijevodi[klijent.jezik].rezultati.toUpperCase()+"</a></li>";
            if (samost == false)
                sve += "<li id=\"tbs" + d[2] + "_raspored\" class=\"sp_sl-c-nav__item\"" + (klijent.wordpressispravak ? " style=\"margin-bottom: 0px;margin-left:0px;\"" : "") + "><a class=\"sp_sl-c-nav__link\">"+sviprijevodi[klijent.jezik].raspored.toUpperCase()+"</a></li>";
        }
        if (strijelci != "")
            sve += "<li id=\"tbs" + d[2] + "_strijelci\" class=\"sp_sl-c-nav__item\"" + (klijent.wordpressispravak ? " style=\"margin-bottom: 0px;margin-left:0px;\"" : "") + "><a class=\"sp_sl-c-nav__link\">"+sviprijevodi[klijent.jezik].strijelci.toUpperCase()+"</a></li>";
        if ((statistika != "")  && (bezt == false))
            sve += "<li id=\"tbs" + d[2] + "_statistika_"+rb+"\" class=\"sp_sl-c-nav__item\"" + (klijent.wordpressispravak ? " style=\"margin-bottom: 0px;margin-left:0px;\"" : "") + "><a class=\"sp_sl-c-nav__link\">"+sviprijevodi[klijent.jezik].statistika.toUpperCase()+"</a></li>";
        if (dokumenti != "")
            sve += "<li id=\"tbs" + d[2] + "_dokumenti\" class=\"sp_sl-c-nav__item\"" + (klijent.wordpressispravak ? " style=\"margin-bottom: 0px;margin-left:0px;\"" : "") + "><a class=\"sp_sl-c-nav__link\">"+sviprijevodi[klijent.jezik].dokumenti.toUpperCase()+" ("+natjecanjeobjekt.dokumenti.length+")</a></li>";
//        if (ekipe != "")
//            sve += "<li id=\"tbs" + d[2] + "_ekipe_"+rb+"\" class=\"sp_sl-c-nav__item\"" + (klijent.wordpressispravak ? " style=\"margin-bottom: 0px;margin-left:0px;\"" : "") + "><a class=\"sp_sl-c-nav__link\">"+sviprijevodi[klijent.jezik].ekipe.toUpperCase()+"</a></li>";
        sve += "</ul><div id=\"sadrzajtbs" + d[2] + "\"></div>";
        
        if (klijent.transliteracija == 1)
        {
          tablica = transliterateHtmlLatinToMkCyrillic(tablica);
          rezk = transliterateHtmlLatinToMkCyrillic(rezk);
          raspk = transliterateHtmlLatinToMkCyrillic(raspk);
          strijelci = transliterateHtmlLatinToMkCyrillic(strijelci);
          statistika = transliterateHtmlLatinToMkCyrillic(statistika);
          dokumenti = transliterateHtmlLatinToMkCyrillic(dokumenti);
          ekipe = transliterateHtmlLatinToMkCyrillic(ekipe);
        }

        tbs["tbs" + d[2] + "_tablica"] = tablica;
        //        tbs["tbs"+d[2]+"_reze"] = rezultati;
        //tbs["tbs"+d[2]+"_raspored"] = raspored;
        tbs["tbs" + d[2] + "_reze"] = rezk;
        tbs["tbs" + d[2] + "_raspored"] = raspk;
        tbs["tbs" + d[2] + "_strijelci"] = strijelci;
        tbs["tbs" + d[2] + "_statistika_"+rb] = statistika;
        tbs["tbs" + d[2] + "_dokumenti"] = dokumenti;
        tbs["tbs" + d[2] + "_ekipe_"+rb] = ekipe;
    }
    if (klijent.transliteracija == 1) sve = transliterateHtmlLatinToMkCyrillic(sve);

    if (tab == "") {
        if (liveobnova == 0)
            x.innerHTML = sve;
        if (liveobnova == 1)
        if (jQuery("#tbs" + d[2] + "_reze").children("a").hasClass("active"))
            jQuery("#sadrzaj" + "tbs" + d[2]).html(rezk);
        if ((d[3] == "1") && (statistika != "") && (liveobnova == 0))
            PromjeniKategorijuStatistika(d[2], prvaKategorijaStatistika, rb);
    } else {
        tbs[tab] = sve;
        if ((rb == 0))
        if (liveobnova == 0)
        {
            jQuery("#tbsm" + d[1] + " ul li:first").click();
        }
        if (liveobnova)
        {
            if (jQuery("#"+tab).children("a").hasClass("active"))
                $$("sadrzaj_"+d[2]).innerHTML = sadrzaj;
//             jQuery("#sadrzaj" + tab.split("_")[0]).html(sve);
        }
        //alert(tab +" "+sve);
    }
    if ((d[3] != "1") && (tab == "")) {
        if (liveobnova == 0)
        {
            PostaviClickTab();
            jQuery("#tbs" + d[2] + " ul li:first").click();
        }
    }
}

function NatjecanjeObnova(x, d, klijent, tab, rb, natjecanjeobjekt, liveobnova, puni) {
    if ((tab != "") || !(klijent.obnovalivenatjecanje)) 
    {
      if (puni==1) NatjecanjePuniPrikaz(x, d, klijent, tab, rb, natjecanjeobjekt, liveobnova); else 
      if (puni==2) NatjecanjeEHFPrikaz(x, d, klijent, tab, rb, natjecanjeobjekt, liveobnova); else 
        NatjecanjePrikaz(x, d, klijent, tab, rb, natjecanjeobjekt, liveobnova); 
    } else
    jQuery.get(klijent.dataDir + "lv" + klijent.licenca + ".js?" + new Date().getTime(), function (data, status) {
            eval(data);
            if (puni==1)  NatjecanjePuniPrikaz(x, d, klijent, tab, rb, natjecanjeobjekt, liveobnova); else
            if (puni==2)  NatjecanjeEHFPrikaz(x, d, klijent, tab, rb, natjecanjeobjekt, liveobnova); else
            NatjecanjePrikaz(x, d, klijent, tab, rb, natjecanjeobjekt, liveobnova);
        });
}

function Natjecanje(x, d, klijent, tab, rb, liveobnova, puni) {
    if (d[2].substring(0, 1) == "*") d[2] = getQueryVariable(d[2].slice(1));

    //if (tab != "") natjecanjeobjekt = natjecanjaspremljeno[rb.toString()]; else natjecanjeobjekt = natjecanjaspremljeno["0"];
    if (rb>0) natjecanjeobjekt = natjecanjaspremljeno[rb.toString()]; else natjecanjeobjekt = natjecanjaspremljeno["0"];
    
        if (natjecanjeobjekt) NatjecanjeObnova(x, d, klijent, tab, rb, natjecanjeobjekt, liveobnova, puni); else
        jQuery.get(klijent.dataDir + "natjecanje" + d[2] + ".js?" + new Date().getTime(), function (data, status) {
        eval(data);
      //  if (tab != "") natjecanjaspremljeno[rb.toString()] = natjecanjeobjekt; else natjecanjaspremljeno["0"] = natjecanjeobjekt;
      if (rb>0) natjecanjaspremljeno[rb.toString()] = natjecanjeobjekt; else natjecanjaspremljeno["0"] = natjecanjeobjekt;
        if (tab == "") liveobnova = 0;
        NatjecanjeObnova(x, d, klijent, tab, rb, natjecanjeobjekt, liveobnova, puni);
        if (tab == "") DodajInterval(setInterval(NatjecanjeObnova, 15000, x, d, klijent, tab, rb, natjecanjeobjekt, 1, puni));
    });
}

function DohvatiNovo(x, d, klijent, natjecanja, liveobnova) {
    jQuery.get(klijent.dataDir + "lv" + klijent.licenca + ".js?" + new Date().getTime(), function (livedata, status) {
        eval(livedata);
        
        sve = "<nav  id=\"tbsm" + d[1] + "\"  class=\"sp_sl-u-padding-bottom--2 sp_centar\" ><select onchange=\"javascript:natjecanjaspremljeno = [];Menu(document.getElementById('"+x.id+"'), ('"+x.id+"').split('_'), klijent, this.value)\" class=\"sp_sl-c-select\" ><option value=14 "+((Sezona==14)||(Sezona==0)?" selected=true":"")+">Sezona 2022/23</option><option value=4 "+((Sezona==4)?" selected=true":"")+">Sezona 2021/22</option><option value=3 "+((Sezona==3)?" selected=true":"")+">Sezona 2020/21</option></select><br/>";
        sve = "<nav  id=\"tbsm" + d[1] + "\"  class=\"sp_sl-u-padding-bottom--2 sp_centar\" ><ul class=\"sp_sl-c-nav sp_sl-c-nav--tabs sp_sl-u-flex--column sp_sl-u-sm-flex--row game-page__nav\">";

        for (var i = 0; i < natjecanja.length; i++) {
            sve += "<li id=\"tbsm" + d[1] + "_" + natjecanja[i].broj+"_"+ i + "\" class=\"sp_sl-c-nav__item muski\"><a class=\"sp_sl-c-nav__link\">" + natjecanja[i].naziv + "</a></li>";
            Natjecanje(null, ["0", d[1], natjecanja[i].broj.toString(), "1"], klijent, "tbsm" + d[1] + "_" + natjecanja[i].broj+"_"+i, i, liveobnova);
        }
        sve += "</ul><div id=\"sadrzajtbsm" + d[1] + "\"></div></nav>";
        if (liveobnova == 0)
        {
//            x.innerHTML = "<A href=\"javascript:natjecanjaspremljeno = [];Menu(document.getElementById('"+x.id+"'), ('"+x.id+"').split('_'), klijent, 3)\">sezona</a><br/>"+sve;
              x.innerHTML = sve;
            PostaviClickTab();
        }
    });
}

function postavimenu(nz, natbroj)
{
//    alert(natbroj);
    BrisiIntervale();
    if (natbroj == 0)
    Livescore($$("sadrzajtbsm"+nz), ("ls_"+nz+"_").split("_"), klijent); else
    if (natbroj == 1)
        Livescore($$("sadrzajtbsm"+nz), ("ls_"+nz+"_").split("_"), klijent, 1); else
    {
        natjecanjaspremljeno["0"] = null; 
        Natjecanje($$("sadrzajtbsm"+nz), ("nt_"+nz+"_"+natbroj+"__").split("_"), klijent, "", 0);
    }
}

function postavimenuspol(nz, spol)
{
    BrisiIntervale();
    sve = "<div class=\"stats-nav\"><div class=\"stats-nav__level-2\"><ul class=\"sp_sl-c-nav sp_sl-c-nav--pills\" id=\"menispol"+spol+"\">";
//    alert(svanatjecanja.length);
    svanatjecanja.sort(dynamicSort("stupanj"));
    sts = -1;
        for (var i = 0; i < svanatjecanja.length; i++) {
            if (svanatjecanja[i].spol == spol)
            {
                if ((sts != -1) && (sts != svanatjecanja[i].stupanj)) sve += "</ul><ul class=\"sp_sl-c-nav sp_sl-c-nav--pills\" id=\"menispol"+spol+"\">";
                sve += "<li class=\"sl-c-nav__item\" id=\"tbsm" + nz + "_" + svanatjecanja[i].broj+"_"+ i + "\"><a href=\"javascript:postavimenu("+d[1]+", "+svanatjecanja[i].broj+");\" class=\"sp_sl-c-nav__link\">" + svanatjecanja[i].naziv + "</a></li>";
                sts = svanatjecanja[i].stupanj;
            }
            
//            sve += "<li id=\"tbsm" + nz + "_" + svanatjecanja[i].broj+"_"+ i + "\" class=\"sp_sl-c-nav__item\"><a class=\"sp_sl-c-nav__link "+(svanatjecanja[i].spol==1?"zene":"muski")+"\" href=\"javascript:postavimenu("+nz+", "+svanatjecanja[i].broj+");\">" + svanatjecanja[i].naziv + "</a></li>";
        }
    sve +="</ul></div></div>"
    $$("sadrzajtbsm"+nz).innerHTML = sve;
}

function Menu(x, d, klijent, sezona) {
    Sezona = sezona;
    jQuery.get(klijent.dataDir + "natjecanja" + klijent.licenca + (sezona>0?"_"+sezona:"")+ ".js?" + new Date().getTime(), function (data, status) {
        eval(data);
        svanatjecanja = natjecanja;
        sve = "<nav  id=\"tbsm" + d[1] + "\"  class=\"sp_sl-u-padding-bottom--2 sp_centar\" ><ul class=\"sp_sl-c-nav sp_sl-c-nav--tabs sp_sl-u-flex--column sp_sl-u-sm-flex--row game-page__nav\">";
        sve += "<li id=\"tbsm" + d[1] + "_0_c\" class=\"sp_sl-c-nav__item\"><a class=\"sp_sl-c-nav__link current\" href=\"javascript:postavimenu("+d[1]+", 0);\">CURRENT GAMES</a></li>";
        sve += "<li id=\"tbsm" + d[1] + "_0_c\" class=\"sp_sl-c-nav__item\"><a class=\"sp_sl-c-nav__link current\" href=\"javascript:postavimenu("+d[1]+", 1);\">TODAY GAMES</a></li>";
        if (d[2] == "1")
        {
            for (i = 0; i < 2; i ++)
            sve += "<li id=\"tbsm" + d[1] + "_sp_" + i + "\" class=\"sp_sl-c-nav__item\"><a class=\"sp_sl-c-nav__link "+(i==1?"zene":"muski")+"\" href=\"javascript:postavimenuspol("+d[1]+", "+i+");\">" + (i == 1?"Feminin":"Masculin") + "</a></li>";
            
        } else
        for (var i = 0; i < natjecanja.length; i++) {
            sve += "<li id=\"tbsm" + d[1] + "_" + natjecanja[i].broj+"_"+ i + "\" class=\"sp_sl-c-nav__item\"><a class=\"sp_sl-c-nav__link "+(natjecanja[i].spol==1?"zene":"muski")+"\" href=\"javascript:postavimenu("+d[1]+", "+natjecanja[i].broj+");\">" + natjecanja[i].naziv + "</a></li>";
//            Natjecanje(null, ["0", d[1], natjecanja[i].broj.toString(), "1"], klijent, "tbsm" + d[1] + "_" + natjecanja[i].broj+"_"+i, i, liveobnova);
        }
        sve += "</ul><div id=\"sadrzajtbsm" + d[1] + "\"></div></nav>";
        x.innerHTML = sve;
        PostaviClickTab();
        postavimenu(d[1], 0);
        jQuery("#tbsm" + d[1] + "_0_c").children("a").addClass("active");
    });
}

function MenuOld(x, d, klijent, sezona) {
    Sezona = sezona;
    jQuery.get(klijent.dataDir + "natjecanja" + klijent.licenca + (sezona>0?"_"+sezona:"")+ ".js?" + new Date().getTime(), function (data, status) {
        eval(data);
        DohvatiNovo(x, d, klijent, natjecanja, 0);
        setInterval(DohvatiNovo, 15000, x, d, klijent, natjecanja, 1);
    });
}

function prikaziUtakmiceCIS(klijent, tp)
{
    var s = '';
    for (i= 0; i < utcis.length; i++)
        s += LiveUtakmica(utcis[i], klijent, null, tp);
    $$("utakmice").innerHTML = s;
}

function obnoviutakmiceuNatjecanju(lv)
{
    nt = natjecanjaspremljeno['0'];
    for (i = 0; i < lv.length; i++)
    {
        
        for (j = 0; j < nt.lige.length; j++)
        {
            k = nt.lige[j].utakmice.findIndex(x => x.broj == lv[i].broj);
            if (k > - 1)
                nt.lige[j].utakmice[k] = lv[i];
            
        }
    };

}

function ObnoviLiveCIS(x, d, klijent, tp)
{
    jQuery.get(klijent.dataDir + "lv" + klijent.licenca + ".js?" + new Date().getTime(), function (data, status) {
        eval(data);
        livedata = data;
        for (i = 0; i < lv.length; i++)
        {
            var j = utcis.findIndex(x => x.broj == lv[i].broj);
            if (j > -1) 
                utcis[j] = lv[i];
        };
        obnoviutakmiceuNatjecanju(lv);
        for (i = 0; i < utcis.length; i++)
         if ((utcis[i].ts == 2 ) || (utcis[i].ts == 1)) utcis[i].live = 1; else utcis[i].live = 0;
         s = "";
         for (i = 0; i < utcis.length; i++) 
         {
            utcis[i].datum = new Date(utcis[i].pc);
            utcis[i].datum.setHours(0,0,0,0);
            utcis[i].pocetak = new Date(utcis[i].pc);
         }
//         alert(s);
         utcis.sort(function (a, b) { if (a.datum == b.datum)
        {
            if (a.live == b.live)
            {
                if (a.ts == b.ts)
                {
                    return b.pocetak.getTime()-a.pocetak.getTime();
                } else return b.ts - a.ts;
            }
            return b.live - a.live;
        } else return b.datum.getTime()-a.datum.getTime(); });
        s = "";
        if (aktivnaCIS == -1) 
        {
            aktivnaCIS = utcis[0].broj;
            CISUtakmica();
            DodajInterval(setInterval(CISUtakmica, 5000));
        }
        prikaziUtakmiceCIS(klijent, tp);
        if (desnoCIS==2) PromjeniLigu(trligaCIS);
    });
    
}

function DohvatiUtakmiceCIS(x, d, klijent)
{
    var endToday = new Date();
    endToday.setHours(24, 0, 0, 0);
    tipDohvataCIS = parseInt(d[3]);
    if (d[3]=='0') jQuery.get(klijent.dataDir + "licenca" + klijent.licenca + ".js?" + new Date().getTime(), function (data, status) {
        eval(data);
        for (i = 0; i < sveut.ut.length; i++)
        {
            var dut = new Date(sveut.ut[i].pc);
            if (dut < endToday) 
                utcis.push(sveut.ut[i]);
        }
        ObnoviLiveCIS(x, d, klijent, 1)
        DodajInterval(setInterval(ObnoviLiveCIS, 5000, x, d, klijent, 1));

    });
    if (d[3]=='1') jQuery.get(klijent.dataDir + "natjecanje" + d[2] + ".js?" + new Date().getTime(), function (data, status) {
        eval(data);
        natjecanjaspremljeno['0'] = natjecanjeobjekt;
//        alert(natjecanjeobjekt);
        for (i = 0; i < natjecanjeobjekt.lige.length; i++)
        {
            var lg = natjecanjeobjekt.lige[i];
            for (j = 0; j < lg.utakmice.length; j++)
            {

            var dut = new Date(lg.utakmice[j].pc);
            lg.utakmice[j].liga = lg.broj;
            if (dut < endToday) 
                utcis.push(lg.utakmice[j]);
            }
        }
        natjecanjeCIS = parseInt(d[2]);
        $$("menistatistika").innerHTML = ProcesirajStatistiku(natjecanjeobjekt.statistika, natjecanjeCIS.toString(), 0, 1);
//        if (natjecanjeobjekt.statistika.stat.length == 0)  $$("statistikat").innerHTML = "No games played."; else
        PromjeniKategorijuStatistika(natjecanjeCIS.toString(), prvaKategorijaStatistika, 0, 1);
        s = '';
        lg = [...natjecanjeobjekt.lige];var p = -1;
        for (f = 3; f >=0 ; f--)
        {
            s += '<div class="btn-group secondary-nav">'
        for (i = 0 ; i < lg.length; i++) if (lg[i].f == f)
        {
            s += '<button type="button" class="btn-type-2" id=\"lg_'+lg[i].broj+'\" onclick="PromjeniLigu('+lg[i].broj+');">'+lg[i].naziv+"</button>";
            if (p == -1) p = lg[i].broj;
        }
            s += '</div>';
        }
        $$("meninatjecanje").innerHTML = s;
        if (p != -1)
        PromjeniLigu(p);
        if (natjecanjeobjekt.statistika.stat.length == 0)  postaviDesno(2, $$("desno2"));
        ObnoviLiveCIS(x, d, klijent, 2)
        DodajInterval(setInterval(ObnoviLiveCIS, 5000, x, d, klijent, 2));
        DodajInterval(setInterval(obnovinatjecanjeCIS, 60000, x, d, klijent, 2));
    });
}

function obnovinatjecanjeCIS()
{
    jQuery.get(klijent.dataDir + "natjecanje" + natjecanjeCIS + ".js?" + new Date().getTime(), function (data, status) {
        eval(data);
        natjecanjaspremljeno['0'] = natjecanjeobjekt;
        eval(livedata); obnoviutakmiceuNatjecanju(lv);
        ProcesirajStatistiku(natjecanjeobjekt.statistika, natjecanjeCIS.toString(), 0, 1);
//        if (desnoCIS==3) PromjeniPodKategorijuStatistika(traktivnakatetorijaCIS[0], traktivnakatetorijaCIS[1], traktivnakatetorijaCIS[2], traktivnakatetorijaCIS[3], traktivnakatetorijaCIS[4]);
        if (desnoCIS==2) PromjeniLigu(trligaCIS);
    });
}

function PromjeniLigu(lg)
{
//    alert(lg);
    if (trligaCIS != -1) $$("lg_"+trligaCIS).className = "btn-type-2";
    trligaCIS = lg;
    s = Tablica(klijent, natjecanjaspremljeno['0'], 1, lg, 1);
    liga = natjecanjaspremljeno['0'].lige.find(x => x.broj == lg);
    if (liga.t == 0) s += "<br/>"; else s = "";
    v = "";u = "";
    if (liga)
    {
        if (liga.t == 0)
        {
            for (i = 0 ; i < liga.utakmice.length; i++)
            {
            if (i == 0) v = liga.utakmice[i].mmjesto+", "+liga.utakmice[i].mnaziv;
            if ((i > 0) && (v != liga.utakmice[i].mmjesto+", "+liga.utakmice[i].mnaziv)) v = "";
            u += LiveUtakmica(liga.utakmice[i], klijent, 1, 3);
            }
            s += '<h3 class="widget-subtitle">Results and schedule'+(v!=''?' ('+v+')':'')+'</h5>'+u;
        } else
        {
            for (k = 0; k < liga.kola.length; k++)
            {
                u += '<h3 class="widget-subtitle">'+liga.kola[k].n+'</h3>';
                for (i = 0 ; i < liga.utakmice.length; i++) if (liga.utakmice[i].kolo == liga.kola[k].r)
                    u += LiveUtakmica(liga.utakmice[i], klijent, 1, 3, 1);
            }
            s+= u;

        }
    }
    

    $$("sadrzajlige").innerHTML = s;
    $$("lg_"+lg).className = "btn-type-2 active";
}

function postaviDesno(t, el)
{
    if (t != desnoCIS)
    {
        var x = $$("desno"+desnoCIS);
        x.setAttribute('aria-expanded', 'false');
        x.classList.remove('active');
        el.classList.add('active');
        $$(desnoCIStabovi[desnoCIS]).classList.remove('visible');
        desnoCIS = t;
        $$(desnoCIStabovi[desnoCIS]).classList.add('visible');
        $$(desnoCIStabovi[desnoCIS]).setAttribute('aria-expanded', true);
    }
}

function CIS(x, d, klijent)
{
//    jQuery('head').append(jQuery(''));
    var s = '<header class="games-nav"><div class="container scroll" data-simplebar><div class="row row-cols-auto flex-nowrap align-items-start" id="utakmice">';
/*    for (i= 0; i < sveut.ut.length; i++)
    {
        s += LiveUtakmica(sveut.ut[i], klijent, null, 1);
    
    }*/
    s += "</div></div></header>";
    s += '<main><div class="container"><div class="row"><div class="col col-lg-7"><div class="row"><div class="col col-lg-8"><div class="row"><div class="col col-lg-6" id="tim1"></div><div class="col col-lg-6" id="tim2"></div>';
    s += '</div>';
    s += '<div class="row"><div class="col"><div class="widget widget-match-statistics"><div class="widget-header">'+
         '<div class="widget-header__name"><strong>Match statistics</strong></div></div><div class="widget-body" id="statistika">';
    s += '</div></div></div><div>';
    s += '</div></div></div>';
    
    s += '<div class="col col-lg-4"><div class="widget widget-play-by-play"><div class="widget-header">'+
            '<div class="widget-header__name"><strong>Play-by-Play</strong></div>'+
            '<div class="widget-header__controls" role="group" aria-label="Navigation">'+
            '<button role="button" class="active" onclick="postavipbp(0);" id="pbp0">All actions</button><button role="button" onclick="postavipbp(1);" id="pbp1">Only goals</button></div></div>';

    s += '<div class="widget-body"><div class="widget-body-scroll" data-simplebar style="max-height: 845px"><table class="table table-play-by-play" id="pbp">';
    s += '</table></div></div>';

    s += '</div></div>';

    s += '</div></div>';

    s += '<div class="col col-lg-5"><div class="widget widget-overall-stats"><div class="widget-header">'+
            '<div class="widget-header__tabs primary-nav" role="group" aria-label="Navigation">'+
            '<button type="button" class="btn-type-1" aria-expanded="false" aria-controls="dummyPlayerInfo" onclick="postaviDesno(0, this);" id="desno0">Player info</button>'+
//            '<button type="button" class="btn-type-1" aria-expanded="false" aria-controls="dummyGameInfo" onclick="postaviDesno(1, this);" id="desno1">Game info</button>'+
            '<button type="button" class="btn-type-1" aria-expanded="false" onclick="postaviDesno(2, this);" id="desno2">Competition info</button>'+
            '<button type="button" class="btn-type-1 active" aria-expanded="true" aria-controls="dummyOverallStats" onclick="postaviDesno(3, this);" id="desno3">Cumulative stats</button>'+
        '</div></div>';

    s += '<div class="widget-body"><div class="widget-body-scroll" data-simplebar style="max-height: 823px"><div class="widget-body__content">';
    s += '<div id="dummyOverallStats" class=\"sample-tab-switch visible\">';
    s += '<div class="btn-group secondary-nav" id="menistatistika"></div>';
    s += '<div class="btn-group tertiary-nav" id="menikategorija"></div>'
    s += "<div class=\"sl-l-container\"><div id=\"statistikat\"></div></div>";
    s += '</div></div></div>';

    s += '<div id="dummyPlayerInfo" class="sample-tab-switch">';

    s += '</div>'; //dummyplayerinfo
    s += '<div id="dummyGameInfo" class="sample-tab-switch">';
    s += 'Prematch information about current game (latest games, h2h)';
    s += '</div>'; 

    s += '<div id="dummyCompetitionInfo" class="sample-tab-switch"><div class="widget-body-scroll" data-simplebar style="max-height: 823px"><div class="widget-body__content">';
    s += '<span id="meninatjecanje"></span><div id="sadrzajlige"></div>';
//    s += 'Group standings & results & schedules';
    s += '</div></div>'; 


    s += '</div>'; //widget body content
    
    s += '</div></div>';

    s += '</main>';

    x.innerHTML = s;
    DohvatiUtakmiceCIS(x, d, klijent);
    
}

function DodajStat(s, st)
{
    s.sutp += st.sutp;
    s.sut7d += st.sutsedmeracd;
    s.sut7p += st.sutsedmeracp;
    s.sut9d += st.sutizvanad;
    s.sut9p += st.sutizvanap;
    s.sutkontrad += st.sutkontrad;
    s.sutkontrap += st.sutkontrap;
    s.sutzd += st.sutprolazd;
    s.sutzp += st.sutprolazp;
    s.sutzd += st.sutkrilod;
    s.sutzp += st.sutkrilop;
    s.sutzd += st.sutcrtad;
    s.sutzp += st.sutcrtap;
    s.obraned += st.obraned;
    s.obranep += st.obranep;
    s.izgubljene += st.tehnickih;
    s.iskljucenja += st.iskljucenja;
}
function CISUtakmicaPromjena(nbroj)
{
    var nid = utcis.find(x => x.broj == nbroj);
    if (nid != -1)
    {
        aktivnaCIS = nbroj;
        igracCIS = -1;
        CISUtakmica();
        prikaziUtakmiceCIS(klijent, tipDohvataCIS+1);
    }
}

function ucitajNatjecanjeCIS()
{
    jQuery.get(klijent.dataDir + "natjecanje" + natjecanjeCIS + ".js?" + new Date().getTime(), function (data, status) {
        eval(data);
        natjecanjaspremljeno['0'] = natjecanjeobjekt;
        $$("menistatistika").innerHTML = ProcesirajStatistiku(natjecanjeobjekt.statistika, natjecanjeCIS.toString(), 0, 1);
        PromjeniKategorijuStatistika(natjecanjeCIS.toString(), 0, 0, 1);
    });
}

function ispisiPbp()
{
    u = nu.ut[0];
    s = "<tbody>";
    for (j = 0; j < nu.dogadjaji.length; j++) if ((pbpCIS == 0) || (nu.dogadjaji[j].ish ==0) && (nu.dogadjaji[j].td == 0)) {
        dg = nu.dogadjaji[j]; if (dg.e == 1) { kl = u.k1; ek = u.ekipa1; nz = u.n1; vr = u.v1; dr = u.dr1; } else { kl = u.k2; ek = u.ekipa2; nz = u.n2;vr = u.v2; dr = u.dr2; }
        if (dg.td == 0) {
                if (dg.ish == 0) akcija = ishodi[klijent.jezik][0] + ((dg.ps <= 2)&&(dg.ss != null) ? " " + strane[klijent.jezik][dg.ss] : "") + " " + (dg.ps==null?'':pozicije[klijent.jezik][dg.ps]); else
                    akcija = tipovidogadjaja[klijent.jezik][dg.td] + " " + (dg.ps <= 2 ? " " + strane[klijent.jezik][dg.ss] : "") + " " + pozicije[klijent.jezik][dg.ps] + " " + ishodi[klijent.jezik][dg.ish];
        } else akcija = tipovidogadjaja[klijent.jezik][dg.td];
        ss = nu.sastavi.find(x => x.igrac == dg.ig);
        if (ss) igs = ss.igs; else igs = 0;
        s += "<tr ><td >" + dg.vr + "</td>" +
            '<td><span class="team-flag team-flag--lg"><i class="fi '+logocis(ek, kl, vr, dr)+'></i></span></td>' + "<td>" + ((dg.td == 0) && (dg.ish == 0) ? '<strong>'+dg.r1 + ":" + dg.r2 + '</strong>' : "") + "</td>" +
            "<td>" + (dg.ekp ? nz : ((klijent.linkigraci)&&(klijent.linkigraci!="")?"<a href=\""+klijent.linkigraci+dg.ig+"\\"+igs+"\\\">":"") + dg.i.substring(0, 1) + ". " + dg.p + ((klijent.linkigraci)&&(klijent.linkigraci!="")?"</a>":"")) + " " + akcija + "</td></tr>";

    }
    s += '</tbody>';

    $$('pbp').innerHTML = s;
}

function postavipbp(n)
{
    jQuery("#pbp"+pbpCIS).removeClass("active");
    pbpCIS = n;
    jQuery("#pbp"+pbpCIS).addClass("active");
    ispisiPbp();
}

function UcitajIgracaCIS(tip)
{
    if (igracCIS == -1) $$('dummyPlayerInfo').innerHTML = ''; else
    jQuery.get(klijent.dataDir + "igraci\\ig_" + igracCIS + ".js?" + new Date().getTime(), function (data, status) {
        eval(data);
        var st = nu.sastavi.find(x => x.igrac == igracCIS);
        var ut = nu.ut[0];
        if (st)
        {
            var s = '<div class="player-info"><div class="player-name"><div class="player-name__country">'+
            '<span class="team-flag team-flag--lg"><i class="fi '+(st.rbekipa==1?logocis(ut.br1, ut.k1, ut.v1, ut.dr1):logocis(ut.br2, ut.k2, ut.v2, ut.dr2))+'></i></span></div>'+
            '<div class="player-name__text">'+st.ime+' '+st.prezime+'</div><div class="player-name__number">'+st.dres+'</div></div>';
            iss = igracisezone.find(x => (x.natjecanje == natjecanjeCIS) || (x.klub == (st.rbekipa==1?ut.k1:ut.k2)) && (x.aktivan == 1));
//            pozicijeDulje[klijent.jezik][igracisezone[i].pozicija]
            s += '<div class="player-stats"><div class="player-stat"><div class="player-stat__name">Date of birth</div><div class="player-stat__value">'+datumr(osobe[0].datumrodjenja)+'</div></div>';
            if (iss != null)
            {
                 s += '<div class="player-stat"><div class="player-stat__name">Position</div><div class="player-stat__value">'+pozicijeDulje[klijent.jezik][iss.pozicija]+'</div></div>';
                 if (iss.klub == null)
                 s += '<div class="player-stat"><div class="player-stat__name">Club</div><div class="player-stat__value">'+iss.klubnaziv+'</div></div>';
                if (iss.visina)
                 s += '<div class="player-stat"><div class="player-stat__name">Height</div><div class="player-stat__value">'+iss.visina+' cm</div></div>';
                if (iss.tezina)
                s += '<div class="player-stat"><div class="player-stat__name">Weight</div><div class="player-stat__value">'+iss.tezina+' kg</div></div>';
                if (iss.ruka != null)
                s += '<div class="player-stat"><div class="player-stat__name">Throwing hand</div><div class="player-stat__value">'+rukapucanja[klijent.jezik][iss.ruka]+'</div></div>';
                if (iss.klub == null)
                {
                 s+='<div class="player-stat"><div class="player-stat__name">Int. Matches</div><div class="player-stat__value">'+iss.intnastupa+'</div></div>'+
                 '<div class="player-stat"><div class="player-stat__name">Int. Goals</div><div class="player-stat__value">'+iss.intgolova+'</div></div>';
                }
                s+='</div>';
            }
            stat = natjecanjaspremljeno['0'].statistika.stat.find(x => x.ig == igracCIS);

            s += '<div class="player-tables"><div class="row"><div class="col-md-6"><table class="table table-player-info">'+
                 '<tbody><tr><th scope="col" class="text-start table-caption">'+(st.tipigraca==0?'Shooting stats':'Saves stats')+'</th><th colspan="2" scope="col" class="text-center featured-cell">Game</th>'+
                 '<th colspan="2" scope="col" class="text-center">Competition</th></tr>';
            
            
            if (st.tipigraca == 0)
            {
                var zv = [
                {n: 'Total', up: st.sutp, ud: st.sutd, np: (stat?stat.sutp:''), nd: (stat?stat.sutd:'')},
                {n: '7m', up: st.sutsedmeracp, ud: st.sutsedmeracd, np: (stat?stat.s7p:''), nd: (stat?stat.s7d:'')},
                {n: '9m', up: st.sutizvanap, ud: st.sutizvanad, np: (stat?stat.s9p:''), nd: (stat?stat.s9d:'')},
                {n: '6m', up: st.sutcrtap, ud: st.sutcrtad, np: (stat?stat.s6:''), nd: (stat?stat.s6d:'')},
                {n: 'Wing', up: st.sutkrilop, ud: st.sutkrilod, np: (stat?stat.sknp:''), nd: (stat?stat.sknd:'')},
                {n: 'Fastbreak', up: st.sutkontrap, ud: st.sutkontrad, np: (stat?stat.sknp:''), nd: (stat?stat.sknd:'')},
                {n: 'Breakthrough', up: st.sutprolazp, ud: st.sutprolazd, np: (stat?stat.spp:''), nd: (stat?stat.spd:'')},
                {n: 'Long distance', up: st.sutizdalekap, ud: st.sutizdalekad, np: (stat?stat.sip:''), nd: (stat?stat.sid:'')},
                ];
                for (i = 0; i < zv.length; i++)
                s += '<tr><th scope="row" class="text-start">'+zv[i].n+'</th><td class="featured-cell">'+(zv[i].up?zv[i].ud+'/'+zv[i].up:'')+'</td><td class="featured-cell">'+(zv[i].up?Math.round(zv[i].ud/zv[i].up*100)+'%':'')+'</td><td>'+(zv[i].np?zv[i].nd+'/'+zv[i].np:'')+'</td><td>'+(zv[i].np?Math.round(zv[i].nd/zv[i].np*100)+'%':'')+'</td></tr>';
            } else
            {
                var zv = [{n: 'Saves total', up: st.obranep, ud: st.obraned, np: stat?stat.obrp:'', nd: stat?stat.obrd:''},
                {n: 'Saves 7m', up: st.obranesedmeracp, ud: st.obranesedmeracd, np: stat?stat.o7p:'', nd: stat?stat.o7d:''},
                {n: 'Saves 9m', up: st.obraneizvanap, ud: st.obraneizvanad, np: stat?stat.o9p:'', nd: stat?stat.o9d:''},
                {n: 'Saves 6m', up: st.obranecrtap, ud: st.obranecrtad, np: stat?stat.o6p:'', nd: stat?stat.o6d:''},
                {n: 'Saves wing', up: st.obranekrilop, ud: st.obranekrilod, np: stat?stat.okp:'', nd: stat?stat.okd:''},
                {n: 'Saves fastbreak', up: st.obranekontrap, ud: st.obranekontrad, np: stat?stat.oknp:'', nd: stat?stat.oknd:''},
                {n: 'Saves breakthrough', up: st.obraneprolazp, ud: st.obraneprolazd, np: stat?stat.opp:'', nd: stat?stat.opd:''},
                {n: 'Saves long distance', up: st.obraneizdalekap, ud: st.obraneizdalekad, np: stat?stat.oip:'', nd: stat?stat.oid:''},
                {n: 'Shooting total', up: st.sutp, ud: st.sutd, np: stat?stat.sutp:'', nd: stat?stat.sutd:''}
                ];
                for (i = 0; i < zv.length; i++)
                s += '<tr><th scope="row" class="text-start">'+zv[i].n+'</th><td class="featured-cell">'+(zv[i].up?zv[i].ud+'/'+zv[i].up:'')+'</td><td class="featured-cell">'+(zv[i].up?Math.round(zv[i].ud/zv[i].up*100)+'%':'')+'</td><td>'+(zv[i].np?zv[i].nd+'/'+zv[i].np:'')+'</td><td>'+(zv[i].np?Math.round(zv[i].nd/zv[i].np*100)+'%':'')+'</td></tr>';
            }

            s += '</tbody></table></div>';

            s += '<div class="col-md-6"><table class="table text-center table-player-info"><tbody><tr><th scope="col" class="text-start table-caption">Other stats</th>'+
                        '<th scope="col" class="text-center featured-cell">Game</th><th scope="col" class="text-center">Total</th><th scope="col" class="text-center">Avg.</th></tr>';

            zvo = [{n: 'Assists', u: st.asistencija, nt: (stat?stat.ast:'')},
                   {n: 'Passes for clear chance', u: st.pasova, nt: (stat?stat.pas:'')},
                   {n: 'Turnovers', u: st.tehnickih, nt: (stat?stat.teh:'')},
                   {n: '7m received', u: st.izborenihsedmeraca, nt: (stat?stat.iz7:'')},
                   {n: 'Suspension drawn', u: st.izborenihiskljucenja, nt: (stat?stat.iz2:'')},
                   {n: '7m commited', u: st.skrivljenihsedmeraca, nt: (stat?stat.sk7:'')},
                   {n: 'Suspensions', u: st.iskljucenja, nt: (stat?stat.isk:'')},
                   {n: 'Steals', u: st.osvojenih, nt: (stat?stat.osv:'')},
                   {n: 'Blocks', u: st.blokova, nt: (stat?stat.blk:'')},
                   {n: 'Playing time', u: sekvrijeme(st.sekundi), nt: (stat?stat.sek:''), sek:1}
                   
                    ];
            for (i = 0; i < zvo.length; i++)
                s += '<th scope="row" class="text-start">'+zvo[i].n+'</th><td class="featured-cell">'+(zvo[i].u?zvo[i].u:'')+'</td><td>'+(zvo[i].nt?(zvo[i].sek?sekvrijeme(zvo[i].nt):zvo[i].nt):'')+'</td><td>'+(zvo[i].nt?(zvo[i].sek?sekvrijeme(Math.round(zvo[i].nt/stat.utk)):(1.000*zvo[i].nt/stat.utk).toFixed(1)):'')+'</td></tr>';
            s += '</tbody></table></div>';
            
            s += '</div></div>';

            s += '<div class="player-game-log"><table class="table table-player-game-log"><thead><tr>'+
                        '<th colspan="2" title="Games" scope="col" class="text-start table-caption border-0">Game log</th>';
            if (stat)
            {
            if (st.tipigraca == 0)
                    gli = [
                        {n: 'Starter', k: 'S', km: 1, p:'(us.starter?"S":"")'},
                        {n: 'Shooting', k: 'SHT.', s: 1, sd: 'sutd', sp: 'sutp', ps:1},
                        {n: 'Shooting 7m', k: '7m', s: 1, sd: 'sutsedmeracd', sp: 'sutsedmeracp', ps:0},
                        {n: 'Shooting 9m', k: '9m', s: 1, sd: 'sutizvanad', sp: 'sutizvanap', ps:0},
                        {n: 'Shooting 6m', k: '6m', s: 1, sd: 'sutcrtad', sp: 'sutcrtap', ps:0},
                        {n: 'Shooting wing', k: 'WN', s: 1, sd: 'sutkrilod', sp: 'sutkrilop', ps:0},
                        {n: 'Shooting breakthrough', k: 'BR', s: 1, sd: 'sutprolazd', sp: 'sutprolazp', ps:0},
                        {n: 'Shooting fastbreak', k: 'FB', s: 1, sd: 'sutkontrad', sp: 'sutkontrap', ps:0},
                        {n: 'Shooting long distance', k: 'LD', s: 1, sd: 'sutizdalekad', sp: 'sutizdalekap', ps:0},
                        {n: 'Assists', k: 'AS', v: 'asistencija'},
                        {n: 'Pass for clear chance', k: 'PC', v: 'pasova'},
                        {n: 'Turnovers', k: 'TR', v: 'tehnickih'},
                        {n: '7m received', k: '7mR', v: 'izborenihsedmeraca'},
                        {n: 'Suspension drawn', k: '2mR', v: 'izborenihiskljucenja'},
                        {n: '7m commited', k: '7mC', v: 'skrivljenihsedmeraca'},
                        {n: 'Suspensions', k: '2m', v: 'iskljucenja'},
                        {n: 'Steals', k: 'ST', v: 'osvojenih'},
                        {n: 'Blocks', k: 'BL', v: 'blokova'},
                        {n: 'Valorization', k: 'VAL.', v: 'valgolman'},
                        {n: 'Playing time', k: 'TIME', km:1, p:'(us.sekundi?Math.floor(us.sekundi/60)+":"+(us.sekundi%60<10?"0":"")+(us.sekundi%60):"")'}
                        ]; else
                    gli = [
                            {n: 'Starter', k: 'S', km: 1, p:'(us.starter?"S":"")'},
                            {n: 'Saves', k: 'SAVES', s: 1, sd: 'obraned', sp: 'obranep', ps:1},
                            {n: 'Saves 7m', k: '7m', s: 1, sd: 'obranesedmeracd', sp: 'obranesedmeracp', ps:0},
                            {n: 'Saves 9m', k: '9m', s: 1, sd: 'obraneizvanad', sp: 'obraneizvanap', ps:0},
                            {n: 'Saves 6m', k: '6m', s: 1, sd: 'obranecrtad', sp: 'obranecrtap', ps:0},
                            {n: 'Saves wing', k: 'WN', s: 1, sd: 'obranekrilod', sp: 'obranekrilop', ps:0},
                            {n: 'Saves breakthrough', k: 'BR', s: 1, sd: 'obraneprolazd', sp: 'obraneprolazp', ps:0},
                            {n: 'Saves fastbreak', k: 'FB', s: 1, sd: 'obranekontrad', sp: 'obranekontrap', ps:0},
                            {n: 'Shooting', k: 'SHT.', s: 1, sd: 'sutd', sp: 'sutp', ps:1},
                            {n: 'Assists', k: 'AS', v: 'asistencija'},
                            {n: 'Pass for clear chance', k: 'PC', v: 'pasova'},
                            {n: 'Turnovers', k: 'TR', v: 'tehnickih'},
                            {n: 'Suspensions', k: '2m', v: 'iskljucenja'},
                            {n: 'Steals', k: 'ST', v: 'osvojenih'},
                            {n: 'Valorization', k: 'VAL.', v: 'valgolman'},
                            {n: 'Playing time', k: 'TIME', km:1, p:'(us.sekundi?Math.floor(us.sekundi/60)+":"+(us.sekundi%60<10?"0":"")+(us.sekundi%60):"")'}
                        ];
    
            for (i = 0; i < gli.length; i++)
                s += '<th scope="col" title="'+gli[i].n+'"'+(gli[i].ps?' colspan=2':'')+'>'+gli[i].k+'</th>';
    
            s += '</tr></thead><tbody>';
            
            for (i = 0; i < utakmice.length; i++) 
            if ((utakmice[i].natjecanje == natjecanjeCIS)&&(utakmice[i].ekipa==(st.rbekipa==1?u.ekipa1:u.ekipa2))&&(utakmice[i].rola==0))
            {
                us = utakmice[i];
                s += '<tr><td class="text-start">'+datump(us.pocetak)+'</td><td class="text-start">'+us.protivnik+" "+(us.dg==0?us.r1+":"+us.r2:+us.r2+":"+us.r1)+'</td>';
                for (j = 0; j < gli.length; j++)
                {
                    if (gli[j].s) {sd = eval('us.'+gli[j].sd);sp = eval('us.'+gli[j].sp)} else v = eval('us.'+gli[j].v);
                    s += '<td>'+(gli[j].s?(sp?(gli[j].sd=='sutd'?'<b>':'')+sd+'/'+(gli[j].sd=='sutd'?'</b>':'')+sp+(gli[j].ps?'</td><td>'+Math.round(sd/sp*100)+'%':''):gli[j].ps?'</td><td>':''):(gli[j].km?eval(gli[j].p):(v?v:'')))+'</td>';
                }
                s += '</tr>';
            }

        }
/*
                "<td>"+(u.crvenih?u.crvenih:"&nbsp;")+"</td></tr>"; else
                rz += "<td>"+(u.obranep?u.obraned+"/"+u.obranep:"&nbsp;")+"</td>"+
                "<td>"+(u.obranekrilop?u.obranekrilod+"/"+u.obranekrilop:"&nbsp;")+"</td>"+
                "<td>"+(u.obranesedemeracd?u.obranesedemeracd+"/"+u.obranesedemeracp:"&nbsp;")+"</td>"+
                "<td>"+(u.obraneizvanad?u.obraneizvanad+"/"+u.obraneizvanap:"&nbsp;")+"</td>"+
                "<td>"+(u.obranecrtad?u.obranecrtad+"/"+u.obranecrtap:"&nbsp;")+"</td>"+
                "<td>"+(u.obranepolukontrad?u.obranepolukontrad+"/"+u.obranepolukontrap:"&nbsp;")+"</td>"+
                "<td>"+(u.obranekontrad?u.obranekontrad+"/"+u.obranekontrap:"&nbsp;")+"</td>"+
                "<td>"+(u.asistencija?u.asistencija:"&nbsp;")+"</td>"+
                "<td>"+(u.tehnickih?u.tehnickih:"&nbsp;")+"</td>"+
                "<td>"+(u.osvojenih?u.osvojenih:"&nbsp;")+"</td>"+
                "<td>"+(u.skrivljenihsedmeraca?u.skrivljenihsedmeraca:"&nbsp;")+"</td>"+
                "<td>"+(u.iskljucenja?u.iskljucenja:"&nbsp;")+"</td>"+
                "<td>"+(u.zutih?u.zutih:"&nbsp;")+"</td>"+
                "<td>"+(u.crvenih?u.crvenih:"&nbsp;")+"</td></tr>";

*/


            s += '</tbody></table></div>';
            if (!(stat)) s += "No games played";

            s += '</div>';
            
        } else s = '';
        $$('dummyPlayerInfo').innerHTML = s;
        if (tip == 1) postaviDesno(0, $$('desno0'));
    });   
}

function promjenaIgraca(ni)
{
    if (ni != igracCIS)
    {
        igracCIS = ni;
        UcitajIgracaCIS(1);
    }
}

function CISUtakmica()
{
    if (tipDohvataCIS == 0)
    {
        var u = utcis.find(x => x.broj == aktivnaCIS);
        if (u) var l = sveut.lg.find(x => x.broj == u.liga);
        if (l.nb != natjecanjeCIS)
        {
            natjecanjeCIS = l.nb;
            ucitajNatjecanjeCIS();
        }
    }
    
    jQuery.get(klijent.dataDir + "utakmice/"  + aktivnaCIS + ".js?" + new Date().getTime(), function (data, status) {
        eval("nu = " + data); r = nu.role[0]; u = nu.ut[0];
//    u = nu.ut[0];
    stu = [{}, {}, {}];
    zadnjesekundi = r.minuta*60+r.sekundi;
    for (j = 0; j < nu.dogadjaji.length; j++) if (nu.dogadjaji[j].sk>zadnjesekundi) zadnjesekundi = nu.dogadjaji[j].sk;
    for (i = 0; i < nu.sastavi.length; i++) {nu.sastavi[i].igra = 0; nu.sastavi[i].startao = 0; nu.sastavi[i].usao = 0; nu.sastavi[i].sekundi = 0;}
    for (i = 0; i < nu.zamjene.length; i++)
    {
        z = nu.zamjene[i];
        if (z.u)
        {
        su = nu.sastavi.find(x => x.igrac == z.u);
//        if (su == undefined) alert(z.u);
        if ((z.sk == 0)&&(z.i == null)) su.startao = 1;
        su.usao = z.sk;
        su.igra = 1;
        }
        if (z.i)
        {
            si = nu.sastavi.find(x => x.igrac == z.i);
            si.igra = 0;
            si.sekundi += z.sk - si.usao;
        }
    }
    for (i = 0; i < nu.sastavi.length; i++) if (nu.sastavi[i].igra) {nu.sastavi[i].sekundi += zadnjesekundi - nu.sastavi[i].usao;}

    for (var e = 1; e < 3; e++)
    {
        if ((e==1)&&(u.r1>u.r2)||(e==2)&&(u.r2>u.r1)) tl = " widget-team--leading"; else tl = "";
        s = '<div class="widget widget-team'+tl+'"><div class="widget-header"><div class="widget-header__name"><div class="team">'+
        '<span class="team-flag team-flag--lg"><i class="fi '+(e==1?logocis(u.br1, u.k1, u.v1, u.dr1):logocis(u.br2, u.k2, u.v2, u.dr2))+'></i></span><strong class="team-name">'+(e==1?u.n1:u.n2)+'</strong></div></div>';
//        s += '<div class="widget-header__score"><span>Score</span><strong>'+(e==1?u.r1:u.r2)+'</strong></div>';
s+='<div class="widget-header__score"><span>'+(r?(r.unesenisastavi!=1?'Unofficial':''):'')+'</span><strong>'+(e==1?(u.r1==null?'':u.r1):(u.r2==null?'':u.r2))+'</strong></div>';
        s += "</div>" ;  
        s += '<div class="widget-body">';
        s += '<table class="table table-team"><thead><tr><th scope="col">#</th><th scope="col">Player</th>'+
                '<th scope="col">Gls</th><th scope="col">Ast</th><th scope="col">Trn</th><th scope="col">2m</th><th scope="col">Val</th></tr></thead>';
        s += "<tbody>";
        stu[e].sutp = 0; stu[e].sut7d = 0; stu[e].sut7p = 0; stu[e].sut9d = 0; stu[e].sut9p = 0;
        stu[e].sutzd = 0; stu[e].sutzp = 0;stu[e].sutkontrad = 0; stu[e].sutkontrap = 0;
        stu[e].obraned = 0; stu[e].obranep = 0; stu[e].izgubljene = 0; stu[e].iskljucenja = 0; stu[e].posjeda = 0; stu[e].trajanjeposjeda = 0;
        for (j = 0; j < nu.dogadjaji.length; j++) if (nu.dogadjaji[j].e == e)
        {
            if (nu.dogadjaji[j].sk>zadnjesekundi) zadnjesekundi = nu.dogadjaji[j].sk;
            if (nu.dogadjaji[j].krp) 
            {
                stu[e].posjeda++;
                stu[e].trajanjeposjeda += nu.dogadjaji[j].trp;
            }
        }
        for (j = 0; j < nu.sastavi.length; j++) if ((nu.sastavi[j].rbekipa == e)&&(nu.sastavi[j].tipigraca == 0)) {
            st = nu.sastavi[j];

            s += '<tr><td><span class="round-number">'+(st.dres ? st.dres : "")+'</span></td>'+
             '<td><button type="button" class="btn-link" onclick="promjenaIgraca('+st.igrac+');")>'+(st.p==""?smanji(st.ime, st.prezime, 20) : smanji(st.i, st.p, 20))+'</button></td>'+
             '<td><b>'+((st.sutd)||(st.sutp)?st.sutd:'')+'</b>'+(st.sutp?'/'+st.sutp:'')+'</td>'+
             '<td>'+(st.asistencija?st.asistencija:'')+'</td>'+
 //            '<td>'+(st.pasova?st.pasova:'')+'</td>'+
             '<td>'+(st.tehnickih?st.tehnickih:'')+'</td>'+
             '<td>'+(st.iskljucenja?st.iskljucenja:'')+'</td>'+
//             '<td>'+(st.sekundi?Math.floor(st.sekundi/60)+":"+(st.sekundi%60<10?"0":"")+(st.sekundi%60):"")+'</td>'+
            '<td>'+(st.valgolman?st.valgolman.toFixed(2):'')+'</td>'+
             '</tr>';
             DodajStat(stu[e], st);
        }
        
        s += '</tbody></table>';
        s += '<table class="table table-team"><thead><tr><th scope="col">#</th><th scope="col">Goalkeeper</th>'+
                '<th scope="col">Sav.</th><th scope="col">%</th><th scope="col">7m</th><th scope="col">9m</th><th scope="col">Val.</th></tr></thead>';
        s += "<tbody>";
        for (j = 0; j < nu.sastavi.length; j++) if ((nu.sastavi[j].rbekipa == e)&&(nu.sastavi[j].tipigraca == 1)) {
            st = nu.sastavi[j];
            var dop = st.obranep-st.obranesedmeracp-st.obraneizvanap;
            var dod = st.obraned-st.obranesedmeracd-st.obraneizvanad;
            s += '<tr><td><span class="round-number">'+(st.dres ? st.dres : "")+'</span></td>'+
             '<td><button type="button" class="btn-link" onclick="promjenaIgraca('+st.igrac+');")>'+(st.p==""?smanji(st.ime,st.prezime, 20) : smanji(st.i, st.p, 20))+'</button></td>'+
             '<td><b>'+(st.obranep?st.obraned:'')+'</b>'+(st.obranep?'/'+st.obranep:'')+'</td>'+
             '<td>'+(st.obranep?Math.round(st.obraned/st.obranep*100):'')+'</td>'+
             '<td>'+(st.obranesedmeracp?st.obranesedmeracd+'/'+st.obranesedmeracp:'')+'</td>'+
             '<td>'+(st.obraneizvanap?st.obraneizvanad+'/'+st.obraneizvanap:'')+'</td>'+
//             '<td>'+(dop?dod+'/'+dop:'')+'</td>'+
             '<td>'+(st.valgolman?st.valgolman.toFixed(2):'')+'</td>'+
             '</tr>';
             DodajStat(stu[e], st);

        }
        s += '</tbody></table>';
        s += '</div>';
        s += '</div>';
        $$('tim'+e).innerHTML = s;
        
    }

    s = '<div class="row g-1"><div class="col-md-6"><table class="table table-match-statistics">'+
        '<thead><tr><th scope="col"><div class="team '+tl1+'"><span class="team-flag team-flag--lg">'+
        '<i class="fi '+logocis(u.br1, u.k1, u.v1, u.dr1)+'></i></span><strong class="team-name">'+u.n1+'</strong></div>'+
        '</th><th scope="col"><div class="team"><strong class="team-name">'+u.n2+'</strong>'+
        '<span class="team-flag team-flag--lg"><i class="fi '+logocis(u.br2, u.k2, u.v2, u.dr2)+'   ></i></span></div></th></tr></thead></table><table class="table table-match-statistics">';
    s += '<tbody><tr><td>'+(u.r1?u.r1:0)+'/'+stu[1].sutp+' '+(stu[1].sutp==0?'0':Math.round(u.r1/stu[1].sutp*100))+'%</td><td>Shooting efficiency</td>'+
         '<td>'+(u.r2?u.r2:0)+'/'+stu[2].sutp+' '+(stu[2].sutp==0?'0':Math.round(u.r2/stu[2].sutp*100))+'%</td></tr>'+
         '<tr><td>'+stu[1].sut7d+'/'+stu[1].sut7p+' '+(stu[1].sut7p==0?'0':Math.round(stu[1].sut7d/stu[1].sut7p*100))+'%</td><td>7m penalties</td>'+
         '<td>'+stu[2].sut7d+'/'+stu[2].sut7p+' '+(stu[2].sut7p==0?'0':Math.round(stu[2].sut7d/stu[2].sut7p*100))+'%</td></tr>'+
         '<tr><td>'+stu[1].sutkontrad+'/'+stu[1].sutkontrap+' '+(stu[1].sutkontrap==0?'0':Math.round(stu[1].sutkontrad/stu[1].sutkontrap*100))+'%</td><td>Fastbreaks</td>'+
         '<td>'+stu[2].sutkontrad+'/'+stu[2].sutkontrap+' '+(stu[2].sutkontrap==0?'0':Math.round(stu[2].sutkontrad/stu[2].sutkontrap*100))+'%</td></tr>'+
         '<tr><td>'+stu[1].sut9d+'/'+stu[1].sut9p+' '+(stu[1].sut9p==0?'0':Math.round(stu[1].sut9d/stu[1].sut9p*100))+'%</td><td>Shooting 9m</td>'+
         '<td>'+stu[2].sut9d+'/'+stu[2].sut9p+' '+(stu[2].sut9p==0?'0':Math.round(stu[2].sut9d/stu[2].sut9p*100))+'%</td></tr>'+
         '<tr><td>'+stu[1].sutzd+'/'+stu[1].sutzp+' '+(stu[1].sutzp==0?'0':Math.round(stu[1].sutzd/stu[1].sutzp*100))+'%</td><td>Other clear shots</td>'+
         '<td>'+stu[2].sutzd+'/'+stu[2].sutzp+' '+(stu[2].sutzp==0?'0':Math.round(stu[2].sutzd/stu[2].sutzp*100))+'%</td></tr>';
         '</tbody>';


    s += '</table></div>';
    s += '<div class="col-md-6"><table class="table table-match-statistics">'+
        '<thead><tr><th scope="col"><div class="team '+tl1+'"><span class="team-flag team-flag--lg">'+
        '<i class="fi '+logocis(u.br1, u.k1, u.v1, u.dr1)+'></i></span><strong class="team-name">'+u.n1+'</strong></div>'+
        '</th><th scope="col"><div class="team"><strong class="team-name">'+u.n2+'</strong>'+
        '<span class="team-flag team-flag--lg"><i class="fi '+logocis(u.br2, u.k2, u.v2, u.dr2)+'></i></span></div></th></tr></thead></table><table class="table table-match-statistics">';
     s += '<tbody><tr><td>'+stu[1].obraned+'/'+stu[1].obranep+' '+(stu[1].obranep==0?'0':Math.round(stu[1].obraned/stu[1].obranep*100))+'%</td><td>Goalkeeper saves</td>'+
        '<td>'+stu[2].obraned+'/'+stu[2].obranep+' '+(stu[2].obranep==0?'0':Math.round(stu[2].obraned/stu[2].obranep*100))+'%</td></tr>'+
        '<tr><td>'+stu[1].izgubljene+'</td><td>Turnovers</td>'+
        '<td>'+stu[2].izgubljene+'</td></tr>'+
        '<tr><td>'+stu[1].iskljucenja+'</td><td>Suspensions</td>'+
        '<td>'+stu[2].iskljucenja+'</td></tr>'+
        '<tr><td>'+(u.r1?u.r1:0)+'/'+stu[1].posjeda+' '+(stu[1].posjeda==0?'0':Math.round(u.r1/stu[1].posjeda*100))+'%</td><td>Attack efficiency</td>'+
        '<td>'+(u.r2?u.r2:0)+'/'+stu[2].posjeda+' '+(stu[2].posjeda==0?'0':Math.round(u.r2/stu[2].posjeda*100))+'%</td></tr>'+
        '<tr><td>'+(stu[1].posjeda?(stu[1].trajanjeposjeda*1.000/stu[1].posjeda).toFixed(2):'')+'</td><td>Attack duration (secs)</td>'+
        '<td>'+(stu[2].posjeda?(stu[2].trajanjeposjeda*1.000/stu[2].posjeda).toFixed(2):'')+'</td></tr>';
   s += '</table></div>';
    s += '</div>';
    $$('statistika').innerHTML = s;

    ispisiPbp();
    if (igracCIS == -1)
    {
        if (nu.sastavi.length == 0) igracCIS = -1; else igracCIS = nu.sastavi[0].igrac;
        if (igracCIS != -1)
        UcitajIgracaCIS(0);
    }
    });

}

function prikazilogin()
{
    x[i].innerHTML = '<div style="><label for="uname"><b>Username: </b></label><input type="text" placeholder="Enter Username" name="uname" id="korisnik" required style="  background:#ecf0f1;border: #ccc 1px solid;border-bottom: #ccc 2px solid;padding: 8px;width:250px;color:#AAAAAA;margin-top:10px;border-radius:4px;"><br/><label for="psw"><b>Password: </b></label>'+
            '<input type="password" placeholder="Enter Password" name="psw" id="sifra" required style="  background:#ecf0f1;border: #ccc 1px solid;border-bottom: #ccc 2px solid;padding: 8px;width:250px;color:#AAAAAA;margin-top:10px;border-radius:4px;"><br/>'+
            '<button type="submit" onclick="napravilogin();" STYLE="  background:#2ecc71;width:290px;padding-top:5px;padding-bottom:5px;color:white;border-radius:4px;border: #27ae60 1px solid;margin-top:20px;margin-bottom:20px;margin-left:16px;font-weight:800;">Login</button><label></div>';
}

function napravilogin()
{
    jQuery.get("https://www.sportinfocentar2.com/ziceri/webupitisapi.dll?tab=133&at_korisnik=" + $$("korisnik").value+"&at_sifra="+$$("sifra").value, function (data, status) {
            if (data.search("author") > -1) alert("Wrong username or password"); else
            {
                x = jQuery(".sportinfoContainer");
                if (x.length > 0) {
                    d = x[0].id.split("_");
                    jQuery.get(baseDir + "config/" + d[1] + ".js?" + new Date().getTime(), function (data, status) {
                        eval(data);
                        if ((klijent.css != '')&&(d[0] != 'cis'))
                        jQuery('head').append(jQuery('<link rel="stylesheet" type="text/css" />').attr('href', klijent.css + "?" + new Date().getTime()));
                        for (i = 0; i < x.length; i++) {
                            login = false;divn = x[i].id;
                            if (divn.substring(0, 3) == "LG/") {login = true; divn = divn.substring(3);}
                            d = divn.split("_");
                                if (d[0] == "ut") Utakmica(x[i], d, klijent, "");
                                if (d[0] == "rut") { RUtakmica(x[i], d, klijent, ""); setInterval(RUtakmica, 15000, x[i], d, klijent, ""); }
                                if (d[0] == "foto") { FotoUtakmica(x[i], d, klijent);  }
                                if (d[0] == "nt") { var rb = 0; if (d.length>4) rb=parseInt(d[4]); Natjecanje(x[i], d, klijent, "", rb); }
                                if (d[0] == "mn") Menu(x[i], d, klijent, 0)
                                if (d[0] == "ls") Livescore(x[i], d, klijent);
                                if (d[0 ] == "sve") PrikazSvihUtakmicaFiks(x[i], d, klijent);
                                if (d[0] == "mtb") MaleTablice(x[i], d, klijent, 0);
                                if (d[0] == "vtb") MaleTablice(x[i], d, klijent, 1);
                                if (d[0] == "fxr") RasporedRezultati(x[i], d, klijent);
                                if (d[0] == "fxe") RasporedRezultatiKlub(x[i], d, klijent);
                                if (d[0] == "roster") Roster(x[i], d, klijent);
                                if (d[0] == "igrac") Igrac(x[i], d, klijent);
                                if (d[0] == "top") TopIgraci(x[i], d, klijent);
                                if (d[0] == "info") MatchInfo(x[i], d, klijent);
                                if (d[0] == "cis") CIS(x[i], d, klijent);                            
                        }
                    });
                }            
            }
    });
}

function pozovifunkciju(x, d, klijent, i)
{
}

jQuery(document).ready(function () {
    x = jQuery(".sportinfoContainer");
    if (x.length > 0) {
        d = x[0].id.split("_");
        jQuery.get(baseDir + "config/" + d[1] + ".js?" + new Date().getTime(), function (data, status) {
            eval(data);
            if ((d[0] == "rut")&&(d[1] == "34")) d[0] = "rutehf";
            if ((klijent.css != '')&&(d[0] != 'cis')&&(d[0] != 'ntehf')&&(d[0] != 'rutehf'))
            jQuery('head').append(jQuery('<link rel="stylesheet" type="text/css" />').attr('href', klijent.css + "?" + new Date().getTime()));
            login = false;prikazanlogin = false;
            for (i = 0; i < x.length; i++) {
                divn = x[i].id;
                if (divn.substring(0, 3) == "LG/") {login = true; divn = divn.substring(3);}
                d = divn.split("_");
                if ((d[0] == "rut")&&(d[1] == "34")) d[0] = "rutehf";
                if (login) 
                {
                    if (prikazanlogin == false)
                    prikazilogin(x, d, klijent, i); 
                    prikazanlogin = true;
                } else
                {
                  
                    if (d[0] == "ut") Utakmica(x[i], d, klijent, "");
                    if (d[0] == "rut") { RUtakmica(x[i], d, klijent, ""); setInterval(RUtakmica, 15000, x[i], d, klijent, ""); }
                    if (d[0] == "rutehf") { RUtakmicaEHF(x[i], d, klijent, ""); setInterval(RUtakmicaEHF, 15000, x[i], d, klijent, ""); }
                    if (d[0] == "foto") { FotoUtakmica(x[i], d, klijent);  }
                    if (d[0] == "nt") { var rb = 0; if (d.length>4) rb=parseInt(d[4]); Natjecanje(x[i], d, klijent, "", rb, 0, 0); }
                    if (d[0] == "nte") { var rb = 0; if (d.length>4) rb=parseInt(d[4]); Natjecanje(x[i], d, klijent, "", rb, 0, 1); }
                    if (d[0] == "ntehf") { var rb = 0; if (d.length>4) rb=parseInt(d[4]); Natjecanje(x[i], d, klijent, "", rb, 0, 2); }
                    if (d[0] == "mn") Menu(x[i], d, klijent, 0)
                    if (d[0] == "ls") Livescore(x[i], d, klijent);
                    if (d[0 ] == "sve") PrikazSvihUtakmicaFiks(x[i], d, klijent);
                    if (d[0] == "mtb") MaleTablice(x[i], d, klijent, 0);
                    if (d[0] == "vtb") MaleTablice(x[i], d, klijent, 1);
                    if (d[0] == "fxr") RasporedRezultati(x[i], d, klijent);
                    if (d[0] == "fxe") RasporedRezultatiKlub(x[i], d, klijent);
                    if (d[0] == "roster") Roster(x[i], d, klijent);
                    if (d[0] == "igrac") Igrac(x[i], d, klijent);
                    if (d[0] == "top") TopIgraci(x[i], d, klijent);
                    if (d[0] == "info") MatchInfo(x[i], d, klijent);
                    if (d[0] == "cis") CIS(x[i], d, klijent);
                
                
                }
            }
        });
    }

});

