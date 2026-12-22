export interface Machine {
  id: string;
  name: string;
  category: 'Tornitura' | 'Fresatura/Centri di Lavoro' | 'Controllo Qualità' | 'Attrezzature Ausiliarie';
  specs: string[];
  description: string;
}

export interface Service {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  features: string[];
}

export const COMPANY_INFO = {
  name: "FERRARIS MECCANICA S.a.s.",
  subtitle: "Lavorazioni Meccaniche di Alta Precisione",
  tagline: "...dal disegno alla fornitura completa nei tempi stabiliti",
  experienceYears: 30,
  specialization: "Settore Metalmeccanico, Prototipazione e Serie",
  address: "Via Gritti, 11",
  postalCode: "24020",
  city: "Pradalunga",
  province: "Bergamo",
  country: "Italia",
  email: "info@ferrarismeccanica.com",
  website: "https://ferrarismeccanica.com",
  phone: "327 2061798",
  owner: "Paolo Ferraris",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Via+Gritti+11+Pradalunga+Bergamo"
};

export const SERVICES: Service[] = [
  {
    id: "tornitura-cnc",
    title: "Tornitura di Precisione",
    shortDesc: "Tornitura ad alta precisione per componenti fino a 650mm di diametro.",
    fullDesc: "Specializzati nella lavorazione al tornio di componenti complessi per il settore metalmeccanico e industriale. Garantiamo tolleranze ristrette e finiture superficiali di alto livello.",
    iconName: "Disc",
    features: [
      "Tornitura massima diametro 650 mm",
      "Lunghezza massima di lavoro 1900 mm",
      "Lavorazione leghe speciali (Inconel, Duplex, Inox)",
      "Pezzi singoli, prototipi e serie"
    ]
  },
  {
    id: "fresatura-centri-lavoro",
    title: "Centri di Lavoro Orizzontali Multi-Pallet",
    shortDesc: "Centri di lavoro ad elevata produttività con sistemi multi-pallet a 10 tavole.",
    fullDesc: "Grazie al nostro centro di lavoro MATSUURA a 10 tavole, siamo in grado di gestire produzione continua e flessibile di particolari ad alta complessità geometrica.",
    iconName: "Cpu",
    features: [
      "10 tavole 500x500 mm in continuo",
      "Corse assi X: 750mm | Y: 640mm | Z: 600mm",
      "Teste D'Andrea per barenature e scanalature di precisione",
      "Riduzione drastica dei tempi di fermo macchina"
    ]
  },
  {
    id: "oil-gas-specialization",
    title: "Specializzazione Settore Metalmeccanico",
    shortDesc: "Componenti per l'industria energetica e valvolame ad alte prestazioni.",
    fullDesc: "Esperienza pluridecennale nella realizzazione di corpi valvole, componenti per attuatori e flange destinate agli impianti energetici più esigenti.",
    iconName: "Flame",
    features: [
      "Componentistica per valvole e attuatori",
      "Conformità alle normative stringenti di settore",
      "Tracciabilità completa materiali e lavorazioni",
      "Fornitura completa chiavi in mano"
    ]
  },
  {
    id: "controllo-qualita",
    title: "Controllo Qualità e Metrologia",
    shortDesc: "Collaudo e misurazioni di precisione mediante strumenti digitali avanzati.",
    fullDesc: "Ogni componente viene sottoposto a rigorosi controlli dimensionali. Disponiamo di sala metrologica attrezzata per garantire la conformità al disegno.",
    iconName: "CheckCircle2",
    features: [
      "Altimetro TESA Mod Hite 700 (Utile 700 mm)",
      "Micrometri per interni a 3 punte (0 - 150 mm)",
      "Asta digitale per interni (150 - 1500 mm)",
      "Serie micrometri per esterni (0 - 300 mm)"
    ]
  }
];

export const MACHINERY: Machine[] = [
  {
    id: "imts-tx-300",
    name: "Tornio IMTS TX 300",
    category: "Tornitura",
    specs: [
      "Tornitura Massima Diametro: 650 mm",
      "Lunghezza Massima Lavorabile: 1900 mm",
      "Alta rigidità di taglio per materiali resistenti"
    ],
    description: "Tornio ad elevate prestazioni per la lavorazione di componenti cilindrici di medie e grandi dimensioni con precisione centesimale."
  },
  {
    id: "matsuura-mc-700h",
    name: "Centro di Lavoro Orizzontale MATSUURA MC 700H - 50-PC10",
    category: "Fresatura/Centri di Lavoro",
    specs: [
      "Numero Tavole: 10 Pallet integrati",
      "Dimensione Tavola: 500 x 500 mm",
      "Corsa Assi: X 750 mm | Y 640 mm | Z 600 mm",
      "Equipaggiato con Teste D'Andrea a tornire"
    ],
    description: "Isola produttiva flessibile a 10 pallet, ideale per la produzione non presidiata e per lotti con elevato mix produttivo."
  },
  {
    id: "strumentazione-misura",
    name: "Parco Strumenti di Misura e Metrologia",
    category: "Controllo Qualità",
    specs: [
      "Altimetro TESA Mod Hite 700 (Utile 700 mm)",
      "Micrometri per interni a 3 punte (0 - 150 mm)",
      "Asta digitale per interni (150 - 1500 mm)",
      "Serie micrometri per esterni (0 - 300 mm)"
    ],
    description: "Strumentazione certificata per la verifica dimensionale e geometrica di tutte le tolleranze di progetto."
  },
  {
    id: "attrezzature-ausiliarie",
    name: "Attrezzature di Saldate e Movimentazione",
    category: "Attrezzature Ausiliarie",
    specs: [
      "Saldatrice a filo continuo pulsata",
      "Carrello Elevatore Mod. portata 18 Q.li (1.8 Ton)",
      "Gru di sollevamento e movimentazione pezzi pesanti"
    ],
    description: "Supporto logistico e di carpenteria complementare per la gestione sicura del grezzo e del finito."
  }
];

export interface GalleryImage {
  id: number;
  src: string;
  title: string;
  description: string;
}

export const GALLERY_IMAGES: GalleryImage[] = [
  { id: 1, src: "gallery/cassa_attuatore.jpg", title: "Cassa Attuatore", description: "Cassa Attuatore" },
  { id: 2, src: "gallery/castello_per_attuatore.jpg", title: "castello per attuatore", description: "castello per attuatore" },
  { id: 3, src: "gallery/castello_per_attuatore_2.jpg", title: "castello per attuatore", description: "castello per attuatore" },
  { id: 4, src: "gallery/chiusura_valvola_a_sfera.jpg", title: "chiusura valvola a sfera", description: "chiusura valvola a sfera" },
  { id: 5, src: "gallery/chiusura_valvola_a_sfera_2.jpg", title: "chiusura valvola a sfera", description: "chiusura valvola a sfera" },
  { id: 6, src: "gallery/componenti_pompa.jpg", title: "componenti pompa", description: "componenti pompa" },
  { id: 7, src: "gallery/coperchio_attuatore.jpg", title: "coperchio attuatore", description: "coperchio attuatore" },
  { id: 8, src: "gallery/corpo_attuatore.jpg", title: "corpo attuatore", description: "corpo attuatore" },
  { id: 9, src: "gallery/corpo_e_coperchio_attuatore.jpg", title: "corpo e coperchio attuatore", description: "corpo e coperchio attuatore" },
  { id: 10, src: "gallery/corpo_valvola.jpeg", title: "corpo valvola", description: "corpo valvola" },
  { id: 11, src: "gallery/distributore.jpg", title: "distributore", description: "distributore" },
  { id: 12, src: "gallery/grezzi_bocchelli_caldaieria.jpeg", title: "grezzi bocchelli caldaieria", description: "grezzi bocchelli caldaieria" },
  { id: 13, src: "gallery/pistoni.jpg", title: "pistoni", description: "pistoni" },
  { id: 14, src: "gallery/testate.jpg", title: "testate", description: "testate" },
  { id: 15, src: "gallery/testate_attuatore.jpg", title: "testate attuatore", description: "testate attuatore" }
];
