/**
 * PX KABEL — Comprehensive Business, Engineering & Product Data Model
 * Authorized Distributor of PX Manufacturing Ltd (UK)
 */
(() => {
  const CORPORATE_INFO = {
    name: "PX Kabel Sp. z o.o.",
    group: "PX Manufacturing & Distribution Co. Ltd (Wielka Brytania)",
    capital: "3 000 000,00 PLN",
    capitalPaid: "Opłacony w całości",
    krs: "0000807368",
    nip: "677-244-78-91",
    regon: "384738596",
    hq: {
      address: "ul. W. Łokietka 8D/17",
      city: "Kraków",
      postalCode: "30-010",
      country: "Polska"
    },
    warehousePL: {
      address: "Stróżewko 2/1",
      city: "Płock",
      postalCode: "09-410",
      country: "Polska",
      phones: ["+48 783 828 373", "+48 737 499 643"],
      emails: ["office@pxkabel.pl", "sprzedaz@pxkabel.eu"]
    },
    hubCEE: {
      name: "Centralny Hub Logistyczny CEE",
      address: "Levinestrasse 16",
      city: "Cottbus",
      postalCode: "03044",
      country: "Niemcy",
      area: "58 500 m²",
      distanceToPL: "35 km do granicy (węzeł A15/A18)",
      sla: "Dostawy w 24h na każdą inwestycję w Polsce"
    },
    factoryUK: {
      name: "PX Manufacturing & Distribution Co. Ltd",
      address: "40 Thorby Avenue, March",
      city: "Cambridgeshire",
      postalCode: "PE15 0AZ",
      country: "Wielka Brytania"
    },
    certifications: [
      "TÜV Rheinland (PN-EN 50618 / 2Pfg 1169)",
      "BBJ-SEP (Biuro Badawcze ds. Jakości)",
      "VDE Verband der Elektrotechnik",
      "Certyfikacja HAR (Harmonized)",
      "British Standards (BS 5467, BS 6724)",
      "Rozporządzenie CPR (PN-EN 50575, DoP B2ca/Cca/Eca)",
      "Norma Miedzi Elektrolitycznej PN-EN 60228 (Cu-ETP / OFC 99.99%)"
    ]
  };

  // Semantic Dropdown Navigation Hierarchy
  const NAV_SECTIONS = [
    {
      title: "Asortyment",
      id: "nav-products",
      items: [
        { label: "Fotowoltaika PV (H1Z2Z2-K 1.5kV)", href: "#products", badge: "TÜV · CPR Cca", desc: "Kable solarne 4–16 mm² do farm fotowoltaicznych i dachów" },
        { label: "Kable Pancerne SWA (0.6/1 kV Cu)", href: "#products", badge: "BS 5467 · 50 kN", desc: "Do bezpośredniego układania w wykopie ziemnym bez rur" },
        { label: "Bezhalogenowe LSOH (N2XH / NHXMH)", href: "#products", badge: "CPR B2ca / E90", desc: "Obiekty użyteczności publicznej, serwerownie, szpitale" },
        { label: "Średnie Napięcie SN 15/20kV (XRUHAKXS)", href: "#products", badge: "IEC 60502-2", desc: "Linie kablowe GPZ i wyprowadzenie mocy z farm wiatrowych/PV" },
        { label: "Kable Ziemne nN (YKY / YAKY 0.6/1 kV)", href: "#products", badge: "PN-HD 603", desc: "Zasilanie obiektów przemysłowych, miedź Cu i aluminium Al" },
        { label: "Przewody Giętkie (H07RN-F Guma)", href: "#products", badge: "PN-EN 50525", desc: "Odporność olejowa i mechaniczna w trudnych warunkach" }
      ]
    },
    {
      title: "Inżynieria & Narzędzia",
      id: "nav-engineering",
      items: [
        { label: "Kalkulator Doboru Kabla & Spadków ΔU", href: "#calculator", badge: "Narzędzie B2B", desc: "Precyzyjny dobór przekrojów dla PV DC 1.5kV, nN 400V i SN 20kV" },
        { label: "Przekrój Techniczny 3D Kabla", href: "#anatomy", badge: "Wizualizacja", desc: "Wielowarstwowa architektura dielektryczna i pancerz SWA" },
        { label: "Deklaracje DoP CPR & Karty TDS", href: "#documentation", badge: "Atesty UDT", desc: "Pobierz dokumentację odbiorową, certyfikaty TÜV/VDE i TDS" }
      ]
    },
    {
      title: "Logistyka & Standardy",
      id: "nav-logistics",
      items: [
        { label: "Centralny Hub Cottbus (58 500 m²)", href: "#logistics", badge: "SLA 24h", desc: "Węzeł A15/A18 · 35 km od granicy PL · 1 500+ pozycji na stanie" },
        { label: "Gospodarka Bębnami & Cięcie", href: "#logistics", badge: "fi 1200–2600 mm", desc: "Konfekcjonowanie pod projekt i bezpłatny odbiór bębnów" },
        { label: "Realizacje Inwestycyjne SPV / EPC", href: "#case-studies", badge: "Portfolio", desc: "Farmy PV 45 MWp, parki logistyczne 120 000 m², stacje GPZ" },
        { label: "FAQ Handlowo-Inżynieryjne", href: "#faq", badge: "Procedury", desc: "Kredyt kupiecki, atesty 3.1 EN 10204, dostawy JIT" }
      ]
    }
  ];

  const HERO_SPECS = [
    { icon: "shield-check", label: "TÜV Rheinland & BBJ-SEP" },
    { icon: "award", label: "Miedź Elektrolityczna Cu-ETP 99.99%" },
    { icon: "sun", label: "Odporność UV wg EN 50289-4-17" },
    { icon: "box", label: "Hub Cottbus 58 500 m² · A15/A18" },
    { icon: "flame", label: "Klasy CPR B2ca / Cca / Eca (DoP)" },
    { icon: "truck", label: "Dostawy DDP w 24h z windą i HDS" },
    { icon: "file-text", label: "Świadectwa Odbioru 3.1 EN 10204" },
    { icon: "check-circle", label: "Kapitał 3 000 000 PLN w całości" }
  ];
  const HERO_SPECS_LOOP = Object.freeze([...HERO_SPECS, ...HERO_SPECS, ...HERO_SPECS]);

  const ANATOMY_LAYERS = [
    {
      num: "01",
      name: "POWŁOKA ZEWNĘTRZNA: Polietylen usieciowany HDPE (PN-EN 50618)",
      category: "01 · POWŁOKA ZEWNĘTRZNA",
      summary: "Zewnętrzna powłoka bezhalogenowa LSOH o podwyższonej odporności na promieniowanie UV (EN 50289-4-17), ozon i hydrolizę. Zakres temperatury pracy: -40°C do +90°C (dopuszczalna temp. żyły +120°C). Klasa reakcji na ogień CPR Cca-s1b,d1,a1.",
      specLabel: "Grubość ścianki · Reakcja na ogień CPR",
      specVal: "2.5 mm (CPR Cca)",
      material: "Polietylen usieciowany HDPE / LSOH bezhalogenowy",
      benefit: "Odporność na degradację UV, agresywne środowisko glebowe i ujemne temperatury",
      targetProgress: 0.10,
      targetFrame: 16
    },
    {
      num: "02",
      name: "PANCERZ MECHANICZNY: Ocynkowane druty stalowe SWA (BS 5467)",
      category: "02 · PANCERZ WZDŁUŻNY",
      summary: "Pancerz z galwanizowanych drutów ze stali ocynkowanej PN-EN 10257-1 o wytrzymałości na rozciąganie >450 N/mm². Umożliwia bezpośrednie układanie w wykopie ziemnym bez dodatkowych rur osłonowych (ochrona przed gryzoniami i naciskiem osiowym).",
      specLabel: "Średnica drutu stalowego · Norma stali",
      specVal: "1.6 mm (PN-EN 10257)",
      material: "Galwanizowana stal ocynkowana PN-EN 10257-1 / BS 5467",
      benefit: "Bezpośredni montaż w gruncie, odporność na zgniecenie do 50 kN i naciąg mechaniczny",
      targetProgress: 0.32,
      targetFrame: 52
    },
    {
      num: "03",
      name: "IZOLACJA DIELEKTRYCZNA: Usieciowany polietylen XLPE (IEC 60502-1)",
      category: "03 · IZOLACJA ELEKTRYCZNA",
      summary: "Jednorodna izolacja z usieciowanego polietylenu o rezystywności skrośnej >10¹⁴ Ω·cm i współczynniku stratności tg δ < 0.0005. Wytrzymałość zwarciowa żyły do +250°C przez 5 sekund.",
      specLabel: "Tłumienność dielektryczna · Temp. zwarciowa",
      specVal: "-85 dB (+250°C)",
      material: "Polietylen usieciowany XLPE o podwyższonej gęstości",
      benefit: "Minimalne straty pojemnościowe, wysoka odporność termiczna na przetężenia zwarciowe",
      targetProgress: 0.58,
      targetFrame: 92
    },
    {
      num: "04",
      name: "ŻYŁA ROBOCZA: Miedź elektrolityczna Cu-ETP / OFC 99.99% (PN-EN 60228)",
      category: "04 · PRZEWODNIK ELEKTRYCZNY",
      summary: "Wielodrutowa żyła giętka klasy 5 wg PN-EN 60228 z czystej miedzi elektrolitycznej o konduktywności >58.0 MS/m (100% IACS) i rezystancji jednostkowej <0.085 Ω/km (dla 240 mm²). Minimalizacja strat mocy ΔP przy ciągłym obciążeniu prądowym.",
      specLabel: "Rezystancja żyły · Klasa giętkości",
      specVal: "< 0.085 Ω/km (Klasa 5)",
      material: "Miedź beztlenowa Cu-OFHC / Cu-ETP 99.99% Klasa 5",
      benefit: "Maksymalna przewodność elektryczna, niska rezystancja i elastyczność montażu na trasie",
      targetProgress: 0.85,
      targetFrame: 140
    }
  ];

  // 6 Core Focus Categories (De-cluttered B2B View)
  const CORE_PRODUCTS = [
    {
      id: "prod-1",
      name: "Kable Fotowoltaiczne H1Z2Z2-K (1.5 kV DC)",
      cat: "Fotowoltaika (PV)",
      img: "content/card_img/cab2.png",
      icon: "sun",
      note: "Podwójna izolacja bezhalogenowa. Odporność na promieniowanie UV, ozon i mróz od -40°C do +90°C (+120°C max). Żywotność min. 25 lat.",
      spec: "1,5 kV DC (1,8 kV max) · 4, 6, 10, 16 mm² · Klasa 5 Cu-Sn",
      norm: "PN-EN 50618 / TÜV 2Pfg 1169 / CPR Cca-s1b,d1,a1",
      badge: "TÜV Rheinland · CPR Cca",
      stock: "Dostępne od ręki w Cottbus: 480 000 m (bębny 500/1000m)"
    },
    {
      id: "prod-2",
      name: "Kable Pancerne SWA (0,6/1 kV Cu)",
      cat: "Kable Pancerne SWA",
      img: "content/card_img/cab1.png",
      icon: "shield",
      note: "Bezpośrednie układanie w ziemi bez rur osłonowych. Pancerz z ocynkowanych drutów stalowych chroni przed gryzoniami i naciskiem do 50 kN.",
      spec: "0,6/1 kV · 2–5 żył · 1,5–300 mm² · Druty stalowe SWA",
      norm: "BS 5467 / PN-HD 603 S1 / IEC 60502-1",
      badge: "Stal SWA · Nacisk 50 kN",
      stock: "Dostępne od ręki w Cottbus: 140 000 m"
    },
    {
      id: "prod-3",
      name: "Kable Bezhalogenowe N2XH / NHXMH (LSOH)",
      cat: "Bezhalogenowe (LSOH)",
      img: "content/card_img/cab5.png",
      icon: "flame",
      note: "Dedykowane do budynków użyteczności publicznej, szpitali, serwerowni i tuneli. W warunkach pożaru nie wydzielają toksycznych gazów korozyjnych.",
      spec: "0,6/1 kV · 1,5–240 mm² · CPR B2ca-s1a,d0,a1 / Cca",
      norm: "PN-HD 604 S1 / PN-EN 50575 (CPR)",
      badge: "CPR B2ca-s1a,d0,a1",
      stock: "Dostępne od ręki w Cottbus: 95 000 m"
    },
    {
      id: "prod-4",
      name: "Kable Średniego Napięcia SN XRUHAKXS (12/20 kV Al)",
      cat: "Średnie Napięcie S/N",
      img: "content/card_img/cab4.png",
      icon: "zap",
      note: "Zasilanie stacji GPZ, farm wiatrowych i wielkoskalowych elektrowni PV. Uszczelnienie wzdłużne i poprzeczne, powłoka polietylenowa HDPE.",
      spec: "12/20 kV (24 kV max) · 1x70–1x630 mm² · Żyła Al / Cu",
      norm: "IEC 60502-2 / PN-HD 620 S2 / Atest PSE/OSD",
      badge: "Atest OSD / PSE 20 kV",
      stock: "Dostępne od ręki w Cottbus: 65 000 m"
    },
    {
      id: "prod-5",
      name: "Kable Ziemne Energetyczne YKY / YAKY (0,6/1 kV)",
      cat: "Energetyka N/N",
      img: "content/card_img/cab6.png",
      icon: "cpu",
      note: "Trójfazowe kable zasilające nN do elektroenergetycznych sieci rozdzielczych, obiektów przemysłowych i placów budów. Żyły Cu oraz Al.",
      spec: "0,6/1 kV · 3–5 żył · 10–240 mm² · Izolacja PVC/XLPE",
      norm: "PN-HD 603 S1 / IEC 60502-1",
      badge: "PN-HD 603 S1 · Miedź / Al",
      stock: "Dostępne od ręki w Cottbus: 210 000 m"
    },
    {
      id: "prod-6",
      name: "Przewody Oponowe Gumowe H07RN-F (Heavy Duty)",
      cat: "Przewody Giętkie",
      img: "content/card_img/cab3.png",
      icon: "activity",
      note: "Do pracy w trudnych warunkach mechanicznych, na budowach, w przemyśle i w rolnictwie. Odporność na oleje, ścieranie i warunki atmosferyczne.",
      spec: "450/750 V · 1–5 żył · 1,5–120 mm² · Opona EPR/PCP",
      norm: "PN-EN 50525-2-21 / HAR HD 22.4",
      badge: "Guma EPR · Odporność Olejowa",
      stock: "Dostępne od ręki w Cottbus: 80 000 m"
    }
  ];

  // Compact Technical Sizing & Selection Table Data for Engineers
  const TECHNICAL_CABLE_TABLE = [
    {
      code: "H1Z2Z2-K 1x4",
      type: "Kabel Solarny PV",
      voltage: "1.5 kV DC",
      conductor: "Miedź pobielana Cu-Sn kl. 5",
      crossSection: "1 x 4 mm²",
      outerDiam: "5.4 mm",
      cuWeight: "38.4 kg/km",
      currentAir: "55 A",
      norm: "PN-EN 50618",
      cpr: "Cca-s1b,d1,a1",
      stock: "220 000 m"
    },
    {
      code: "H1Z2Z2-K 1x6",
      type: "Kabel Solarny PV",
      voltage: "1.5 kV DC",
      conductor: "Miedź pobielana Cu-Sn kl. 5",
      crossSection: "1 x 6 mm²",
      outerDiam: "6.2 mm",
      cuWeight: "57.6 kg/km",
      currentAir: "70 A",
      norm: "PN-EN 50618",
      cpr: "Cca-s1b,d1,a1",
      stock: "260 000 m"
    },
    {
      code: "H1Z2Z2-K 1x10",
      type: "Kabel Solarny PV",
      voltage: "1.5 kV DC",
      conductor: "Miedź pobielana Cu-Sn kl. 5",
      crossSection: "1 x 10 mm²",
      outerDiam: "7.4 mm",
      cuWeight: "96.0 kg/km",
      currentAir: "98 A",
      norm: "PN-EN 50618",
      cpr: "Cca-s1b,d1,a1",
      stock: "95 000 m"
    },
    {
      code: "SWA-BS5467 4x16",
      type: "Pancerny Ziemny SWA",
      voltage: "0.6/1 kV AC",
      conductor: "Miedź elektrolityczna kl. 2",
      crossSection: "4 x 16 mm²",
      outerDiam: "21.6 mm",
      cuWeight: "614 kg/km",
      currentAir: "94 A",
      norm: "BS 5467 / HD 603",
      cpr: "Eca",
      stock: "32 000 m"
    },
    {
      code: "SWA-BS5467 4x50",
      type: "Pancerny Ziemny SWA",
      voltage: "0.6/1 kV AC",
      conductor: "Miedź elektrolityczna kl. 2",
      crossSection: "4 x 50 mm²",
      outerDiam: "31.2 mm",
      cuWeight: "1920 kg/km",
      currentAir: "192 A",
      norm: "BS 5467 / HD 603",
      cpr: "Eca",
      stock: "24 000 m"
    },
    {
      code: "SWA-BS5467 4x120",
      type: "Pancerny Ziemny SWA",
      voltage: "0.6/1 kV AC",
      conductor: "Miedź elektrolityczna kl. 2",
      crossSection: "4 x 120 mm²",
      outerDiam: "44.8 mm",
      cuWeight: "4608 kg/km",
      currentAir: "328 A",
      norm: "BS 5467 / HD 603",
      cpr: "Eca",
      stock: "18 000 m"
    },
    {
      code: "N2XH-J 4x25",
      type: "Bezhalogenowy LSOH",
      voltage: "0.6/1 kV AC",
      conductor: "Miedź Cu-ETP kl. 2",
      crossSection: "4 x 25 mm²",
      outerDiam: "24.5 mm",
      cuWeight: "960 kg/km",
      currentAir: "127 A",
      norm: "PN-HD 604 S1",
      cpr: "B2ca-s1a,d0,a1",
      stock: "45 000 m"
    },
    {
      code: "XRUHAKXS 1x120",
      type: "Średnie Napięcie SN",
      voltage: "12/20 kV AC",
      conductor: "Aluminium zagęszczane kl. 2",
      crossSection: "1 x 120/50 mm²",
      outerDiam: "33.5 mm",
      cuWeight: "480 kg/km (ekran)",
      currentAir: "340 A",
      norm: "IEC 60502-2",
      cpr: "Fca",
      stock: "35 000 m"
    },
    {
      code: "XRUHAKXS 1x240",
      type: "Średnie Napięcie SN",
      voltage: "12/20 kV AC",
      conductor: "Aluminium zagęszczane kl. 2",
      crossSection: "1 x 240/50 mm²",
      outerDiam: "39.2 mm",
      cuWeight: "480 kg/km (ekran)",
      currentAir: "510 A",
      norm: "IEC 60502-2",
      cpr: "Fca",
      stock: "30 000 m"
    }
  ];

  // Consolidated Technical Documents & Certifications
  const DOCUMENTS_DATA = [
    {
      id: "doc-1",
      title: "Deklaracja Właściwości Użytkowych DoP: H1Z2Z2-K (CPR Cca-s1b,d1,a1)",
      type: "DoP CPR",
      norm: "PN-EN 50575 / PN-EN 50618",
      cprClass: "Cca-s1b,d1,a1",
      certBody: "TÜV Rheinland LGA Bautechnik (NB 0780)",
      format: "PDF",
      fileSize: "420 KB",
      date: "2026-01-15"
    },
    {
      id: "doc-2",
      title: "Certyfikat Zgodności TÜV Rheinland: Kabel Fotowoltaiczny H1Z2Z2-K 1.5 kV DC",
      type: "Certyfikat",
      norm: "2Pfg 1169/08.07 & EN 50618:2014",
      cprClass: "TÜV Type Approved",
      certBody: "TÜV Rheinland Product Safety GmbH",
      format: "PDF",
      fileSize: "680 KB",
      date: "2025-11-20"
    },
    {
      id: "doc-3",
      title: "Karta Katalogowa TDS: Kabel Pancerny SWA 0.6/1 kV Cu / XLPE / SWA / PVC",
      type: "Karta TDS",
      norm: "BS 5467 / PN-HD 603 S1",
      cprClass: "Klasa Eca (DoP)",
      certBody: "BASEC / British Approvals Service for Cables",
      format: "PDF",
      fileSize: "890 KB",
      date: "2026-02-01"
    },
    {
      id: "doc-4",
      title: "Deklaracja DoP CPR: Kable Bezhalogenowe N2XH-J / N2XH-O (Klasa B2ca)",
      type: "DoP CPR",
      norm: "PN-EN 50575:2015+A1:2016",
      cprClass: "B2ca-s1a,d0,a1 (Najwyższa ochrona)",
      certBody: "Instytut Techniki Budowlanej ITB (NB 1488)",
      format: "PDF",
      fileSize: "510 KB",
      date: "2025-10-10"
    },
    {
      id: "doc-5",
      title: "Atest Średniego Napięcia SN: XRUHAKXS / XRUHKXS 12/20 kV i 18/30 kV",
      type: "Certyfikat",
      norm: "IEC 60502-2 / PN-HD 620 S2",
      cprClass: "Zgodność ze standardami OSD / PSE",
      certBody: "Instytut Energetyki IEn / BBJ-SEP",
      format: "PDF",
      fileSize: "1.2 MB",
      date: "2025-12-04"
    },
    {
      id: "doc-6",
      title: "Karta Parametrów Technicznych TDS: Przewody Giętkie H07RN-F Heavy Duty",
      type: "Karta TDS",
      norm: "PN-EN 50525-2-21 / VDE 0282-4",
      cprClass: "Eca / Odporność Olejowa HD 22.4",
      certBody: "VDE Prüf- und Zertifizierungsinstitut",
      format: "PDF",
      fileSize: "640 KB",
      date: "2026-01-20"
    }
  ];

  const CASE_STUDIES = [
    {
      id: "case-1",
      title: "Farma Fotowoltaiczna 45 MWp (Wielkopolska)",
      location: "Wielkopolska · Inwestor SPV / Generalny Wykonawca EPC",
      scope: "Dostawa 380 000 m kabli solarnych H1Z2Z2-K 1x6 mm² oraz 28 000 m kabli SN XRUHAKXS 1x240 mm².",
      result: "Kompletna realizacja w 6 etapach JIT. Dostawy bębnami fi 2200 mm z rozładunkiem dźwigiem HDS wprost w międzyrzędzia konstrukcji farmy."
    },
    {
      id: "case-2",
      title: "Centrum Logistyczne E-Commerce 120 000 m² (Śląsk)",
      location: "Górny Śląsk · Generalny Wykonawca Obiektu Przemysłowego",
      scope: "Dostawa 95 000 m kabli bezhalogenowych N2XH B2ca-s1a,d0,a1 oraz kabli ognioodpornych NHXHX E90.",
      result: "100% zgodności z rygorystycznymi wymaganiami rzeczoznawcy ds. zabezpieczeń ppoż. i bezusterkowy odbiór Państwowej Straży Pożarnej."
    },
    {
      id: "case-3",
      title: "Główny Punkt Zasilania GPZ 110/20 kV Parku Przemysłowego (Dolny Śląsk)",
      location: "Dolny Śląsk · Operator Sieci Dystrybucyjnej OSD",
      scope: "24 000 m kabli średniego napięcia XRUHAKXS 1x240/50 mm² (20 kV) z uszczelnieniem wzdłużnym i poprzecznym.",
      result: "Dostawy całopojazdowe FTL wprost z hubu Cottbus w 24 godziny od złożenia zapotrzebowania budowy."
    }
  ];

  const FAQ_DATA = [
    {
      q: "Jakie są minimalne ilości zamówienia (MOQ) i czy realizujecie cięcie na odcinki?",
      a: "Dla standardowych kabli solarnych H1Z2Z2-K oraz ziemnych nN (YKY/SWA) nie stosujemy sztucznych minimów logistycznych. Posiadamy nowoczesne przewijarki i oferujemy bezpłatne cięcie kabli na odcinki wykonawcze zgodne z przedmiarem inwestycji. Towar dostarczany jest na oznaczonych bębnach gotowych do natychmiastowego układania."
    },
    {
      q: "Jakie są warunki płatności i kredytu kupieckiego dla spółek celowych (SPV) i wykonawców EPC?",
      a: "Po weryfikacji w wywiadowni gospodarczej (Coface / Euler Hermes) oferujemy odroczone terminy płatności do 30, 60 lub 90 dni, z możliwością dopasowania harmonogramu spłat do kamieni milowych odbiorów budowlanych i transz finansowania bankowego."
    },
    {
      q: "Czy do każdej partii dołączane są świadectwa odbioru 3.1 wg EN 10204 i deklaracje DoP CPR?",
      a: "Tak. Każda partia wysyłana z hubu w Cottbus posiada komplet dokumentacji technicznej: deklarację właściwości użytkowych DoP CPR (PN-EN 50575), atest hutniczy miedzi 3.1 wg EN 10204 oraz fabryczny protokół prób napięciowych."
    },
    {
      q: "Jak zorganizowany jest transport i rozładunek w trudnym terenie farmy fotowoltaicznej?",
      a: "Dostawy realizujemy dedykowaną flotą pojazdów ciężarowych wyposażonych w windy rozładowcze lub dźwigi hydrauliczne HDS. W przypadku trudnych warunków gruntowych na farmach PV podstawiamy samochody z napędem 4x4 / 6x6, umożliwiające bezpieczne posadowienie bębnów kablowych bezpośrednio przy trasie wykopu."
    },
    {
      q: "Jak wygląda rozliczenie i zwrot drewnianych bębnów kablowych (fi 1200–2600 mm)?",
      a: "Bębny drewniane są fakturowane z wydłużonym terminem zwrotu (do 6 miesięcy). Po zakończeniu montażu organizujemy bezpłatny odbiór pustych bębnów naszym transportem z placu budowy i wystawiamy natychmiastową fakturę korygującą 100% wartości kaucji."
    },
    {
      q: "Jaki jest gwarantowany czas dostawy (SLA) z centralnego hubu w Cottbus na plac budowy w Polsce?",
      a: "Dla pozycji znajdujących się na stanie magazynowym (ponad 1 500 SKU) zamówienia złożone do godziny 14:00 dostarczamy w trybie DDP w ciągu 24 godzin roboczych w dowolne miejsce na terenie Polski."
    }
  ];

  const METRICS = [
    { label: "Kapitał Zakładowy", countTo: 3000000, decimals: 0, suffix: " zł", comma: true, note: "100% opłacony kapitał gwarantujący bezpieczeństwo kontraktów EPC/SPV" },
    { label: "Powierzchnia Hubu CEE", countTo: 58500, decimals: 0, suffix: " m²", comma: true, note: "Cottbus (A15/A18) · 35 km od granicy PL · 1 500+ pozycji na stanie" },
    { label: "SLA Dostaw DDP", countTo: 24, decimals: 0, suffix: "h", comma: false, note: "Gwarantowana dostawa bezpośrednio w strefę montażu w całej Polsce" },
    { label: "Czystość Miedzi Cu-ETP", countTo: 99.99, decimals: 2, suffix: "%", comma: false, note: "Miedź beztlenowa Klasy 5 wg PN-EN 60228 o minimalnej rezystancji" }
  ];

  const LANES = [
    { region: "Zachodnia & Centralna Polska", time: "< 24", unit: "godziny DDP", note: "Poznań, Wrocław, Warszawa, Łódź — korytarz A2 / A4 / A18", icon: "truck" },
    { region: "Polska Południowa & Północna", time: "24", unit: "godziny DDP", note: "Katowice, Kraków, Rzeszów, Gdańsk, Szczecin — flota z windą i HDS", icon: "truck" },
    { region: "Inwestycje Lądowe & Farmy PV", time: "24 – 48", unit: "godzin JIT", note: "Dostawy bezpośrednio na koordynaty GPS działki inwestycyjnej", icon: "map-pin" }
  ];

  const CERTS = [
    { name: "Rozporządzenie CPR (PN-EN 50575)", note: "DoP dla klas Cca-s1b,d1,a1 oraz B2ca-s1a,d0,a1 — pełna zgodność ppoż.", issued: "Jednostki NB 0780 / 1488" },
    { name: "Certyfikat TÜV Rheinland", note: "Zgodność z normą PN-EN 50618 dla przewodów solarnych 1.5 kV DC.", issued: "TÜV Product Safety" },
    { name: "Atesty BBJ-SEP & VDE", note: "Badania typu, odporności izolacji i zgodności z PN-HD 603 S1 / IEC 60502.", issued: "Biuro Badawcze Jakości SEP" },
    { name: "Świadectwa Odbioru 3.1 EN 10204", note: "Hutnicze atesty składu chemicznego i czystości miedzi Cu-ETP / Cu-OFC.", issued: "Laboratorium Zakładowe" }
  ];

  const CONTACTS = [
    { label: "Siedziba rejestrowa:", value: "PX Kabel Sp. z o.o., ul. W. Łokietka 8D/17, 30-010 Kraków" },
    { label: "KRS / NIP / REGON:", value: "KRS: 0000807368 · NIP: 677-244-78-91 · REGON: 384738596" },
    { label: "Biuro & Magazyn PL:", value: "Stróżewko 2/1, 09-410 Płock (Tel: +48 783 828 373)" },
    { label: "Centralny Hub CEE:", value: "Levinestrasse 16, 03044 Cottbus, Niemcy (A15/A18)" },
    { label: "E-mail kalkulacji B2B:", value: "office@pxkabel.pl · sprzedaz@pxkabel.eu" }
  ];

  const FOOTER_COLUMNS = [
    {
      title: "Asortyment Kablowy",
      items: [
        "Kable Fotowoltaiczne H1Z2Z2-K",
        "Kable Pancerne SWA BS 5467",
        "Kable Bezhalogenowe N2XH LSOH",
        "Kable Średniego Napięcia SN 20kV",
        "Kable Ziemne Energetyczne YKY/YAKY",
        "Przewody Giętkie Gumowe H07RN-F"
      ]
    },
    {
      title: "Inżynieria & Narzędzia",
      items: [
        "Kalkulator Doboru Kabla & Spadków ΔU",
        "Przekrój Techniczny 3D Kabla",
        "Deklaracje DoP CPR (PN-EN 50575)",
        "Karty Katalogowe TDS (PDF)",
        "Certyfikaty TÜV Rheinland & BBJ-SEP"
      ]
    },
    {
      title: "Logistyka & Inwestycje",
      items: [
        "Hub Logistyczny Cottbus 58 500 m²",
        "Gospodarka Bębnami fi 1200–2600 mm",
        "Dostawy DDP z Windą i Dźwigiem HDS",
        "Realizacje Farm PV i Przemysłowych",
        "FAQ Handlowo-Inżynieryjne"
      ]
    },
    {
      title: "Kontakt & Dane Spółki",
      items: [
        "Kraków (HQ): ul. W. Łokietka 8D/17",
        "Płock: Stróżewko 2/1 (Magazyn PL)",
        "Infolinia: +48 783 828 373",
        "Dział Ofert: sprzedaz@pxkabel.eu",
        "Formularz RFQ i Zestawienia"
      ]
    }
  ];

  const FOOTER_LINKS = [
    "Polityka Prywatności i RODO",
    "Ogólne Warunki Sprzedaży (OWS B2B)",
    "Procedura Zwrotu Bębnów Kablowych",
    "Zgodność z Rozporządzeniem CPR"
  ];

  window.PX_DATA = {
    CORPORATE_INFO,
    NAV_SECTIONS,
    HERO_SPECS,
    HERO_SPECS_LOOP,
    ANATOMY_LAYERS,
    ALL_PRODUCTS: CORE_PRODUCTS,
    CORE_PRODUCTS,
    TECHNICAL_CABLE_TABLE,
    DOCUMENTS_DATA,
    CASE_STUDIES,
    FAQ_DATA,
    METRICS,
    LANES,
    CERTS,
    CONTACTS,
    FOOTER_COLUMNS,
    FOOTER_LINKS
  };
})();
