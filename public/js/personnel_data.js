
/**
 * MODERN PERSONNEL DATA
 * Optimized Version: Externalized Assets
 */
const PEOPLE = [
  {
    id: 'alvin',
    name: 'Alvin Martinez',
    rank: 'Baş Hekim',
    rankId: 'chief',
    branch: 'Genel Cerrahi & Beyin Cerrahisi',
    number: '01',
    bio: 'Deneyimli cerrah ve hastane yöneticisi. Los Santos EMS departmanının kurucu üyelerinden biri.',
    specialty: 'Cerrahi Operasyonlar',
    hash: 'a8eb068686013f2623d9efb0b86cbc12b67fd2087314c03c71e62a0371dc1d39'
  },
  {
    id: 'lara',
    name: 'Lara Vanes',
    rank: 'Yar. Baş Hekim',
    rankId: 'vchief',
    branch: 'Genel Cerrahi & Beyin Cerrahisi',
    number: '02',
    bio: 'Hastane operasyonlarından sorumlu, disiplinli yönetici.',
    specialty: 'İdari İşler',
    hash: 'bcbfebcbf6fe0637e0bea4f652c8b5101c2414f156f7f02d9765036ab605eb4c'
  },
  {
    id: 'aria',
    name: 'Aria Vanes',
    rank: 'Uzman Doktor',
    rankId: 'expert',
    branch: 'Ortopedi & Acil Servis',
    number: '03',
    bio: 'Acil müdahale ve kemik cerrahisi uzmanı.',
    specialty: 'Travmatoloji',
    hash: 'c172fe64c7880bc9ad62f514cff1be82f7cee5c336899a811d267fb452494a15'
  },
  {
    id: 'carlos',
    name: 'Carlos Roth',
    rank: 'Asistan Doktor',
    rankId: 'asst',
    branch: 'Göz Hastalıkları & Ortopedi',
    number: '04',
    bio: 'Göz hastalıkları ve genel ortopedi alanında uzmanlaşmış asistan.',
    specialty: 'Oftalmoloji',
    hash: '8ba4d3c492c5ed42a55a68ef0bf8da6ab3765202e9a06f25f6545ecc747e961a'
  },
  {
    id: 'wizo',
    name: 'Wizo Schwarz',
    rank: 'Asistan Doktor',
    rankId: 'asst',
    branch: 'Üroloji & Kemik-Kas Sistemi',
    number: '05',
    bio: 'Üroloji ve kas sistemi uzman adayı.',
    specialty: 'Üroloji',
    hash: '902a12259bc794bab280afb9ce409d958dceaf39133ce2b70dbe49947002eb80'
  },
  {
    id: 'john',
    name: 'John Ricard',
    rank: 'Paramedik',
    rankId: 'para',
    branch: 'Acil Müdahale & Saha Tıbbı',
    number: '06',
    bio: 'Saha operasyonlarında uzmanlaşmış kıdemli paramedik.',
    specialty: 'Saha Müdahalesi',
    hash: '8fb2688bc6f23e06210948201d08f2befe28df1c26e4f7eff30273727aa156f1'
  },
  {
    id: 'teo',
    name: 'Teo Martin',
    rank: 'Doktor',
    rankId: 'asst',
    branch: 'Genel Cerrahi & Acil Servis',
    number: '07',
    bio: 'Teo Martin, tıp dünyasına olan merakı ve insan hayatına verdiği değerle tanınan, disiplinli bir doktordur. Stratejik düşünme yeteneği ve cerrahi hassasiyetiyle Los Santos EMS ekibine katılmıştır.',
    specialty: 'Genel Cerrahi',
    hash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'
  }
];

// Externalized Assets (Images extracted from Base64)
var ALVIN2 = "assets/images/personnel/alvin2.png";
var LARA1 = "assets/images/personnel/lara1.png";
var ORTAK = "assets/images/personnel/ortak.png";
var ARIA1 = "assets/images/personnel/aria1.png";
var ARIA2 = "assets/images/personnel/aria2.png";
var CARLOS1 = "assets/images/personnel/carlos1.png";
var CARLOS2 = "assets/images/personnel/carlos2.png";
var WIZO1 = "assets/images/personnel/wizo1.png";
var WIZO2 = "assets/images/personnel/wizo2.png";
var ALVIN4 = "assets/images/personnel/alvin4.png";
var JOHN1 = "assets/images/personnel/john1.png";
var JOHN2 = "assets/images/personnel/john2.png";
var TEO1 = "assets/images/personnel/teo1.jpg";
var TEO2 = "assets/images/personnel/teo2.jpg";

var PERSONNEL = {
  alvin: {
    name: "Alvin Martinez",
    rank: "Bas Hekim",
    rankStyle: "color:#ffd700;background:rgba(255,215,0,0.08);border:1px solid rgba(255,215,0,0.3);",
    meta: [
      { label: "Ad Soyad", value: "Alvin Martinez" },
      { label: "Yas", value: "30" },
      { label: "Dogum Yeri", value: "Ukrayna" },
      { label: "Brans", value: "Genel Cerrahi & Beyin Cerrahisi" }
    ],
    story: "Alvin, zor bir cocukluk gecirdi ve bu hayattan cikis yolunu egitimde buldu. 18 yasinda Los Santos'a tasinarak hem calisip hem okudu. Azmi sayesinde doktor oldu ve bashekimlige kadar yukseldi. Kucuk kiz kardesi Maria'yi yanina alarak ona sahip cikti ve korudu.",
    photos: [ALVIN2, ALVIN4]
  },
  lara: {
    name: "Lara Vanes",
    rank: "Yar. Bas Hekim",
    rankStyle: "color:#e0c060;background:rgba(224,192,96,0.08);border:1px solid rgba(224,192,96,0.3);",
    meta: [
      { label: "Ad Soyad", value: "Lara Vanes" },
      { label: "Yaş", value: "26" },
      { label: "Dogum Yeri", value: "Rusya" },
      { label: "Brans", value: "Genel Cerrahi & Beyin Cerrahisi" }
    ],
    story: "Lara, guclu, disiplinli ve sogukkanli bir kadin. Meslegine bagli, insanlara yardim etmeyi seven ve ozellikle zor anlarda sakin kalabilen biri. Disaridan sert ve ciddi gorunse de, sevdiklerine karsi koruyucu ve sefkatlidir. Ozellikle kardesine cok duskundur.",
    photos: [LARA1, ORTAK]
  },
  aria: {
    name: "Aria Vanes",
    rank: "Uzman Doktor",
    rankStyle: "color:#c084fc;background:rgba(192,132,252,0.08);border:1px solid rgba(192,132,252,0.3);",
    meta: [
      { label: "Ad Soyad", value: "Aria Vanes" },
      { label: "Yaş", value: "23" },
      { label: "Dogum", value: " Petersburg" },
      { label: "Brans", value: "Ortopedi & Acil Servis" }
    ],
    story: "St. Petersburg doğumlu. Hayatındaki en güçlü figür hep ablası Lara oldu. Onu izleyerek büyüdü, onun gibi olmayı seçti. Doktor olması bir tesadüf değil, Lara'nın izinden gitme kararlılığının sonucuydu.",
    photos: [ARIA1, ARIA2]
  },
  carlos: {
    name: "Carlos Roth",
    rank: "Asistan Doktor",
    rankStyle: "color:#60a5fa;background:rgba(96,165,250,0.08);border:1px solid rgba(96,165,250,0.3);",
    meta: [
      { label: "Ad Soyad", value: "Carlos Roth" },
      { label: "Yas", value: "26" },
      { label: "Dogum Yeri", value: "Amerika" },
      { label: "Brans", value: "Göz Hastalıkları & Ortopedi" }
    ],
    story: "Carlos Roth, suc dolu sokaklarda buyumus, hayatin sert yuzunu erken yasta ogrenmis bir karakterdir. Basta korkak ve kararsiz olsa da zamanla sogukkanli, agresif ve guclu birine donusmustur. Ailesi icin kotuyollara sapmis, ancak yasadigi agir olaylar onu degisime zorlamistir. Gecmisindenuzaklasarak hayatini yeniden kurmuss ve doktor olmay secmistir. Artik insanlara zarar veren degil, hayat kurtaran biridir. Sogukkanliligii, dayanikliligii ve yasadiklari onu hem guclu bir lider hem de guvenilir bir insan haline getirmistir.",
    photos: [CARLOS1, CARLOS2]
  },
  wizo: {
    name: "Wizo Schwarz",
    rank: "Asistan Doktor",
    rankStyle: "color:#60a5fa;background:rgba(96,165,250,0.08);border:1px solid rgba(96,165,250,0.3);",
    meta: [
      { label: "Ad Soyad", value: "Wizo Schwarz" },
      { label: "Yaş", value: "23" },
      { label: "Dogum", value: "Milano" },
      { label: "Brans", value: "Üroloji & Kemik-Kas Sistemi" }
    ],
    story: "Wizo Schwarz, Milano dogumlu, zor sartlarda buyumus bir gencdir. Los Santos'ta yasadisi dovusler ve arac modifiye isleriyle adini duyurdu. Beyaz saclari gecmisinin simgesidir. Yeralti dunyasinda taninan, hirssli ve tehlikeli bir isimdir. Simdi bu gucunu doktorluk meslegine yonlendirmekte ve hayat kurtarmaktadir.",
    photos: [WIZO1, WIZO2]
  },
  john: {
    name: "John Ricard",
    rank: "Paramedik",
    rankStyle: "color:#e82020;background:rgba(232,32,32,0.08);border:1px solid rgba(232,32,32,0.3);",
    meta: [
      { label: "Ad Soyad", value: "John Ricard" },
      { label: "Yaş", value: "26" },
      { label: "Dogum", value: "Fransa/Paris" },
      { label: "Brans", value: "Paramedik" }
    ],
    story: "Paris'in sert sokaklarında büyüdü. 14 yaşında bıçaklanan bir arkadaşına ilk müdahaleyi yapan oydu; o andan itibaren ne yapacağını bildi. Paris Acil Tıp Okulu'ndan mezun olup Los Santos'a geçti. Vücudunu kaplayan dövmeler geçmişinin izleri; EMS üniforması ise yeni yolun başlangıcı.",
    photos: [JOHN1, JOHN2]
  },
  teo: {
    name: "Teo Martin",
    rank: "Doktor",
    rankStyle: "color:#60a5fa;background:rgba(96,165,250,0.08);border:1px solid rgba(96,165,250,0.3);",
    meta: [
      { label: "Ad Soyad", value: "Teo Martin" },
      { label: "Yaş", value: "30" },
      { label: "Dogum Yeri", value: "Los Angeles" },
      { label: "Brans", value: "Beyin Cerrahi & Kardiyolog" }
    ],
    story: "28 Haziran 1996’da Los Angeles’ta doğan Teo, 8 yaşında annesini kaybedince hayatı değişti. Babası kendini “Martin’s Garage”a verirken, Teo da çocuk yaşta motorların içinde büyüdü and ustalaştı. Mezun olduğunda artık bir doktordu, ama içinde hâlâ tamirci ruhu vardı.",
    photos: [TEO1, TEO2]
  }
};
