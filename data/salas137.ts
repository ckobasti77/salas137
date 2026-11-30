export type BookingCategory = "restoran" | "hotel" | "dogadjaj";

export interface NavItem {
  label: string;
  href: string;
}

export interface WorkingHourRow {
  days: string;
  hours: string;
  closed?: boolean;
}

export interface MenuDish {
  name: string;
  detail?: string;
  fasting?: boolean;
}

export interface MenuCategory {
  id: string;
  title: string;
  subtitle: string;
  dishes: MenuDish[];
}

export interface RoomType {
  id: string;
  title: string;
  count: string;
  summary: string;
  details: string[];
  image: string;
  alt: string;
}

export interface EventChapter {
  id: string;
  title: string;
  capacity: string;
  lead: string;
  highlights: string[];
  image: string;
  alt: string;
}

export const SITE_META = {
  name: "Salaš 137",
  tagline: "Vaš susret sa tradicijom",
  address: "Međunarodni put 137",
  city: "21233 Čenej, Novi Sad",
  country: "Srbija",
  distanceNote: "Na svega 10 km od Novog Sada, nadomak autoputa E-75",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=45.3296058,19.876189",
  primaryPhoneDisplay: "062 77 31 37",
  primaryPhoneHref: "tel:+38162773137",
  landlines: [
    { display: "+381 21 714 497", href: "tel:+38121714497" },
    { display: "+381 21 714 501", href: "tel:+38121714501" },
    { display: "+381 21 714 505", href: "tel:+38121714505" },
  ],
  email: "info@salas137.rs",
  arrivalNotice: "Molimo Vas da unapred najavite dolazak i rezervišete sto.",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/salas137/" },
    { label: "Facebook", href: "https://www.facebook.com/Salas137/" },
    {
      label: "YouTube",
      href: "https://www.youtube.com/channel/UCI22_M-qi1tGXmxRVrJz7BA",
    },
    {
      label: "TripAdvisor",
      href: "https://www.tripadvisor.com/Restaurant_Review-g4171807-d4893933-Reviews-Salas_137-Cenej_Novi_Sad_Vojvodina.html",
    },
  ],
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Priča", href: "#prica" },
  { label: "Restoran", href: "#restoran" },
  { label: "Hotel", href: "#hotel" },
  { label: "Sadržaji", href: "#sadrzaji" },
  { label: "Događaji", href: "#dogadjaji" },
  { label: "Kontakt", href: "#rezervacija" },
];

export const WORKING_HOURS: WorkingHourRow[] = [
  { days: "Ponedeljak", hours: "Neradni dan", closed: true },
  { days: "Utorak — Četvrtak", hours: "08:00 — 20:00" },
  { days: "Petak — Subota", hours: "08:00 — 23:00" },
  { days: "Nedelja", hours: "08:00 — 20:00" },
];

export const STORY_COPY = {
  heading: "Jedinstveno mesto na Čeneju, gde vreme teče sporije",
  paragraphs: [
    "Salaš 137 na Čeneju je jedinstveno mesto nadomak Novog Sada, decenijama prepoznatljivo po domaćoj kuhinji, društvenom životu i tamburašima vojvođanske ravnice.",
    "U autentičnom ambijentu čenejskog salaša spajaju se miris sveže pripremljenih jela, 13 hotelskih soba u Alt Deutsche stilu, konjički klub i prostrano imanje na kojem su generacije stvarale uspomene.",
  ],
  tripAdvisor:
    "TripAdvisor Certificate of Excellence — ocenjen najvišom ocenom od strane putnika iz celog sveta.",
};

export const RESTAURANT_DATA = {
  heading: "Tradicionalna vojvođanska kuhinja bez zamrzavanja",
  philosophyQuote:
    "Hrana je najlepša, najukusnija i najzdravija kad je direktno ubrana i zgotovljena tamo gde se rađa. Plodove Čeneja, Bačke i Vojvodine pripremamo na tradicionalan način, obogaćene iskustvima svetske gastronomije — po filozofiji koja veliča minimum: svega po malo. Mi ne zamrzavamo hranu.",
  capacities: "70 mesta u salama · 80 mesta u bašti · 150 mesta u letnjem Gazebu",
  featuredGroups: [
    {
      title: "Predjela i domaći ukusi",
      items: [
        {
          name: "Salašarska daska za dvoje",
          detail:
            "Domaća šunka, kobasica, kulen, goveđa pršuta, kajmak, urnebes, pileća pašteta, tvrdi sir, pita sa sirom i proja",
        },
        {
          name: "Guščija pašteta",
          detail: "Sa konjakom, sosom od malina i kozjeg sira",
        },
        {
          name: "Pečeni beli luk",
          detail: "Zapečen sa domaćim medom i ruzmarinom (posno)",
        },
        {
          name: "Čekić",
          detail: "Suva šljiva punjena sirom u hrskavoj slaninici",
        },
      ],
    },
    {
      title: "Iz peći na drva i zemljane posude",
      items: [
        {
          name: "Ćureći karabatak sa mlincima",
          detail: "U belom sosu, zapečen u staroj seljačkoj peći na drva",
        },
        {
          name: "Rolovana teletina",
          detail: "Služena sa kremastim pireom ili domaćim mlincima",
        },
        {
          name: "Butkica u sosu od rena",
          detail: "Sporo krčkana i servirana u zemljanoj posudi",
        },
        {
          name: "Teleći perkelt uz turoš čusa",
          detail: "Klasik bačke ravnice sa domaćim rezancima i sirom",
        },
      ],
    },
  ],
};

export const FULL_MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "predjela",
    title: "Predjela",
    subtitle: "Hladna i topla salašarska dobrodošlica",
    dishes: [
      {
        name: "Salašarska daska (za 2 osobe)",
        detail:
          "Domaća šunka, kobasica, kulen, goveđa pršuta, kajmak, urnebes, domaća pileća pašteta, tvrdi kravlji sir, domaća pita sa sirom i proja",
      },
      {
        name: "Guščija pašteta",
        detail: "Sa konjakom, sosom od malina i kozjeg sira",
      },
      {
        name: "Biftek rolnice",
        detail: "Sa aromatičnim sosom od bundevinog semena",
      },
      {
        name: "Čekić",
        detail: "Suva šljiva punjena sirom, umotana u slaninicu",
      },
      {
        name: "Grilovani sir",
        detail: "Tradicionalni miročki škripavac sa žara",
      },
      {
        name: "Mladi krompirići sa kajmakom",
      },
      {
        name: "Pohovane nogice",
      },
      {
        name: "Pečeni beli luk",
        detail: "Sa medom i ruzmarinom",
        fasting: true,
      },
      {
        name: "Kukuruzni uštipci",
        fasting: true,
      },
    ],
  },
  {
    id: "supe",
    title: "Supe i čorbe",
    subtitle: "Kuvane polako, baš kao nedeljom u podne",
    dishes: [
      {
        name: "Domaća supa od stare koke",
        detail: "Sa domaćim knedlama i ručno sečenim rezancima",
      },
      {
        name: "Teleća čorba",
        detail: "Bogata, blago začinjena domaća čorba",
      },
      {
        name: "Paradajz čorba",
        fasting: true,
      },
    ],
  },
  {
    id: "glavna",
    title: "Glavna jela",
    subtitle: "Vojvođanski klasici iz seljačke peći i zemljane posude",
    dishes: [
      {
        name: "Ćureći karabatak sa mlincima",
        detail: "U belom sosu, zapečen u staroj seljačkoj peći na drva",
      },
      {
        name: "Rolovana teletina",
        detail: "Sa pire krompirom ili domaćim mlincima",
      },
      {
        name: "Butkica u sosu od rena",
        detail: "Servirana u zemljanoj posudi",
      },
      {
        name: "Teleći perkelt uz turoš čusa",
      },
      {
        name: "Teleća kolenica",
      },
      {
        name: "T-bone odrezak",
      },
      {
        name: "Prebranac sa domaćom kobasicom",
      },
      {
        name: "Mućkalica",
        detail: "Pileća ili svinjska",
      },
      {
        name: "Karađorđeva i Bečka šnicla",
        detail: "Tradicionalno pohovano meso",
      },
      {
        name: "Hajdučki šaran",
        fasting: true,
      },
    ],
  },
  {
    id: "rostilj",
    title: "Jela sa roštilja",
    subtitle: "Sa ćumura na otvorenom",
    dishes: [
      { name: "Jagnjeći kotleti" },
      { name: "Ćevapi" },
      { name: "Pljeskavica" },
      { name: "Sveža rebra sa žara" },
      { name: "Svinjski vrat" },
      { name: "Pileći paketić" },
      { name: "Pileći batak / Pileće belo" },
      { name: "Pastrmka sa žara", fasting: true },
    ],
  },
  {
    id: "bez-mesa",
    title: "Salate i jela bez mesa",
    subtitle: "Plodovi bašte i tradicionalna posna jela",
    dishes: [
      {
        name: "Popaj salata",
        detail: "Spanać, šampinjoni, crveni luk, krutoni i beli dresing",
      },
      {
        name: "Bašta, Seoska, Zaboravljena i Šopska salata",
        detail: "Uz pečenu i ljutu papriku, zelenu i svež kupus",
      },
      { name: "Geršla sa pečurkama ili povrćem", fasting: true },
      { name: "Testo nasuvo", fasting: true },
      { name: "Sataraš i posni prebranac", fasting: true },
      { name: "Pečeni patlidžan ili paradajz sa sirom" },
    ],
  },
  {
    id: "kolaci",
    title: "Domaći kolači",
    subtitle: "Slatki završetak salašarskog ručka",
    dishes: [
      { name: "Šnenokle", detail: "Po starinskoj bačkoj recepturi" },
      { name: "Domaći JAFA kolač" },
      { name: "Krempita" },
      { name: "Kolač od sira sa malinama" },
      { name: "Baklava mak" },
      { name: "Baklava sa višnjama" },
      { name: "Baklava sa orasima", fasting: true },
    ],
  },
];

export const HOTEL_DATA = {
  heading: "Trinaest soba u Alt Deutsche stilu",
  intro:
    "Hotel Salaša 137 pruža mir ravnice i toplinu starinskog nameštaja. Svaka od 13 soba uređena je u autentičnom Alt Deutsche stilu, sa sopstvenim prostranim kupatilom sa komfornom kadom, TV-om i mini linijom — uz saunu u okviru samog kompleksa.",
  rooms: [
    {
      id: "francuski-lezaj",
      title: "Sobe sa francuskim ležajem",
      count: "5 soba",
      summary:
        "Intimne sobe sa masivnim starinskim drvetom, mirnim pogledom na imanje i toplim tekstilom.",
      details: [
        "Alt Deutsche stil uređenja",
        "Veliko kupatilo sa komfornom kadom",
        "TV, mini linija i besplatan WiFi",
      ],
      image: "/images/salas137/hotel-main.jpg",
      alt: "Hotelska soba sa francuskim ležajem, kaljevom peći i nameštajem u Alt Deutsche stilu na Salašu 137",
    },
    {
      id: "dvokrevetna-soba",
      title: "Dvokrevetne sobe",
      count: "8 soba · 4 sa pomoćnim ležajem",
      summary:
        "Prostrane sobe idealne za porodice, vikend beg iz grada ili goste svadbenih proslava.",
      details: [
        "Četiri sobe sa mogućnošću pomoćnog ležaja",
        "Prostrano kupatilo sa kadom",
        "Besplatan parking u okviru salaša",
      ],
      image: "/images/salas137/soba-dvokrevetna.jpg",
      alt: "Dvokrevetna hotelska soba u Alt Deutsche stilu na Salašu 137",
    },
    {
      id: "kupatila-sauna",
      title: "Kupatila i Sauna Salaša",
      count: "Odmor i opuštanje",
      summary:
        "Posle celodnevnog boravka u prirodi, jahanja ili večere uz tamburaše, goste očekuje komforna kada u svakoj sobi i sauna kompleksa.",
      details: [
        "Komforna kada u svakoj sobi",
        "Sauna u sklopu imanja",
        "Rezervacija smeštaja na upit ili telefonom",
      ],
      image: "/images/salas137/kupatilo.jpg",
      alt: "Veliko hotelsko kupatilo sa kadom na Salašu 137",
    },
  ] as RoomType[],
};

export const ACTIVITIES_DATA = {
  heading: "Konjički klub „Viking“ i život na imanju",
  vikingStory:
    "U okviru Salaša 137 još od 1998. godine radi Konjički klub „Viking“, osnovan sa idejom da okupi ljubitelje sportskog i rekreativnog jahanja. Gostima su na raspolaganju travnati i peščani tereni, kao i štala sa 20 konja.",
  amenities: [
    {
      title: "Škola jahanja i pansion za konje",
      note: "KK „Viking“ (osnovan 1998.) · 20 konja, travnati i peščani tereni",
    },
    {
      title: "Vožnja fijakerom i sankama",
      note: "Kroz drvored i čenejsku ravnicu, u skladu sa godišnjim dobom",
    },
    {
      title: "Igralište i avantura park za decu",
      note: "Bezbedan prostor na otvorenom za najmlađe goste",
    },
    {
      title: "Sportski tereni, golf i streličarstvo",
      note: "Škola golfa, gađanje lukom i strelom i tereni za rekreaciju",
    },
    {
      title: "Degustacija vina i organizacija lova",
      note: "Domaća selekcija vina i tradicija lova u bačkim lovištima",
    },
    {
      title: "Punjenje električnih vozila i parking",
      note: "Besplatan parking, WiFi i elektronsko plaćanje",
    },
  ],
};

export const EVENTS_DATA = {
  heading: "Venčanja pod otvorenim nebom i skupovi koji se pamte",
  intro:
    "Mnogo je ljubavi i važnih susreta proteklo Salašem za sve ove godine. Od intimnih porodičnih proslava do svadbi pod lampionima i poslovnih dana u letnjem Gazebu.",
  chapters: [
    {
      id: "vencanja",
      title: "Vaše venčanje na Salašu",
      capacity: "Prostor do 250 mesta",
      lead: "Romantični drvored, ceremonija matičara u bašti, logorska vatra na balama sena, puštanje lampiona i naša jedinstvena tradicija — postavljanje potkovice na zid Salaša za sreću u ljubavi.",
      highlights: [
        "Matičar u bašti, kočije, konji i old timer rekviziti",
        "Smeštaj za mladence i goste u 13 soba hotela",
        "Doručak sutradan uz projekciju kratkog filma sa venčanja",
      ],
      image: "/images/salas137/vencanje-par.jpg",
      alt: "Mladenci na drvorednoj stazi imanja Salaš 137",
    },
    {
      id: "gazebo",
      title: "Poslovni sastanci i Team Building",
      capacity: "Sala „Gazebo“ · 150 mesta",
      lead: "Bilo da organizujete seminar, predavanje, susret sa partnerima ili celodnevni korporativni team building u prirodi, prostrana Gazebo sala i imanje pružaju potpun mir daleko od gradske buke.",
      highlights: [
        "Kapacitet do 150 mesta u Gazebo sali",
        "Kombinacija sa jahanjem, streličarstvom i degustacijom vina",
        "Kompletna domaća gastronomska usluga i obezbeđen parking",
      ],
      image: "/images/salas137/dvoriste-2.jpg",
      alt: "Prostrana letnja bašta pod krošnjama za poslovne susrete i team building na Salašu 137",
    },
    {
      id: "proslave",
      title: "Proslave za pamćenje",
      capacity: "Sale, bašta i večernji ambijent",
      lead: "Krštenja, godišnjice, rođendani i večeri pod otvorenim nebom uz tamburaše, koktel bar, vatromet i svetlost lampiona iznad čenejske ravnice.",
      highlights: [
        "Prilagodljiv raspored sala i bašte za manje i veće grupe",
        "Muzika vojvođanske ravnice, vatromet i lampioni",
        "Meni skrojen po meri Vaše proslave",
      ],
      image: "/images/salas137/vencanje-lampioni.jpg",
      alt: "Večernje puštanje lampiona tokom proslave na Salašu 137",
    },
    {
      id: "manifestacije",
      title: "Tradicionalne i gastro manifestacije",
      capacity: "Otvoreni kompleks imanja",
      lead: "Salaš 137 poznat je kao domaćin tradicionalnog Svinjokolja sa kuvanom rakijom, Salašarskih dana mesa, vinca i tamburica, prazničnih dočeka i velikih gastro događaja na otvorenom.",
      highlights: [
        "Tradicionalni Svinjokolj i praznična okupljanja",
        "Salašarski dani mesa, vinca i tamburica",
        "Veliki otvoreni prostor prilagodljiv festivalima i događajima",
      ],
      image: "/images/salas137/vencanje-vatromet.jpg",
      alt: "Večernji vatromet iznad kompleksa Salaš 137",
    },
  ] as EventChapter[],
};
