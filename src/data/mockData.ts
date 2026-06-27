import { Player, Trophy, NewsArticle, ForumTopic, BlogPost } from '../types';

export const INITIAL_NEWS: NewsArticle[] = [
  {
    id: 'news-1',
    title: 'Vittoria all\'Allianz: Decisivo Kenan Yildiz',
    subtitle: 'La Juventus batte l\'avversario con una magia del numero 10 nel finale di gara.',
    content: 'Una partita intensa all\'Allianz Stadium si risolve grazie a una prodezza di Kenan Yildiz al minuto 82. Il talento turco riceve palla al limite dell\'area, salta due difensori con un dribbling ubriacante e fa partire un destro a giro imprendibile sotto l\'incrocio dei pali. Mister e tifosi in estasi. Tre punti fondamentali che proiettano i bianconeri sempre più in alto in classifica.',
    date: '2026-06-26T21:00:00Z',
    category: 'Partita',
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=800', // Soccer stadium context
    comments: [
      {
        id: 'c-1',
        author: 'Giovanni B.',
        text: 'Mamma mia che gol di Kenan! Ricorda tantissimo Alex Del Piero nelle sue serate migliori. Che giocatore fantastico!',
        date: '2026-06-26T21:15:00Z',
        avatarColor: 'bg-black text-white'
      },
      {
        id: 'c-2',
        author: 'Bianconero99',
        text: 'Partita difficilissima, ma la solidità difensiva guidata da Bremer e le giocate dei singoli ci fanno sognare. Avanti così, fino alla fine!',
        date: '2026-06-26T21:30:00Z',
        avatarColor: 'bg-amber-500 text-black'
      }
    ]
  },
  {
    id: 'news-2',
    title: 'Dettagli dal J-Medical: Le condizioni di Bremer',
    subtitle: 'Il punto medico ufficiale sul difensore brasiliano dopo il trauma di mercoledì.',
    content: 'Oggi Gleison Bremer è stato sottoposto a esami diagnostici presso il J-Medical che hanno escluso lesioni gravi ai legamenti del ginocchio destro. Per il difensore si tratta di una forte contusione con lieve distorsione della caviglia. I tempi di recupero sono stimati in circa 10-14 giorni, durante i quali svolgerà terapie personalizzate. Un sospiro di sollievo per tutto lo staff tecnico.',
    date: '2026-06-24T14:30:00Z',
    category: 'Infortuni',
    image: 'https://images.unsplash.com/photo-1519766304817-4f37bda74a27?auto=format&fit=crop&q=80&w=800', // Medical / sports science feel
    comments: [
      {
        id: 'c-3',
        author: 'Laura Galli',
        text: 'Meno malissimo! Senza Gleison là dietro balliamo troppo. Torna presto roccia!',
        date: '2026-06-24T14:45:00Z',
        avatarColor: 'bg-neutral-600 text-white'
      }
    ]
  },
  {
    id: 'news-3',
    title: 'Nuovi kit ufficiali presentati all\'Allianz',
    subtitle: 'Svelata la maglia per la prossima stagione: strisce classiche e dettagli oro.',
    content: 'Juventus e Adidas hanno presentato ufficialmente la nuova divisa Home per la prossima stagione. Il design rende omaggio alla tradizione con strisce verticali bianconere di larghezza classica, impreziosite da dettagli dorati sulle maniche e sullo stemma del club. La maglia è realizzata interamente con materiali riciclati e introduce la tecnologia HEAT.RDY per le massime prestazioni in campo.',
    date: '2026-06-20T09:00:00Z',
    category: 'Club',
    image: 'https://images.unsplash.com/photo-1577223625856-7589e2f3df7b?auto=format&fit=crop&q=80&w=800', // Striped pattern / sports clothing feel
    comments: []
  }
];

export const INITIAL_BLOG: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'L\'evoluzione tattica del centrocampo bianconero',
    subtitle: 'Come l\'inserimento di Koopmeiners e Thuram ha cambiato la fisionomia del gioco di squadra.',
    content: 'Nelle ultime stagioni abbiamo assistito a una profonda metamorfosi tattica del centrocampo della Juventus. L\'arrivo di Teun Koopmeiners ha portato qualità palla al piede e tempi di inserimento incredibili, mentre la fisicità debordante e l\'intelligenza di Khéphren Thuram assicurano una transizione difensiva che non si vedeva dai tempi di Pogba e Vidal.\n\nIl mister ha disegnato una struttura ibrida che oscilla tra il 4-2-3-1 e un 4-3-3 asimmetrico, in cui Locatelli agisce da vero e proprio equilibratore di fronte alla difesa. Questa configurazione permette alle ali, in particolare Conceição e Yildiz, di puntare l\'uomo nell\'uno contro uno con la sicurezza di essere costantemente coperti alle spalle.',
    author: 'Marco Rossi (Analista)',
    date: '2026-06-25T16:00:00Z',
    category: 'Analisi Tattica',
    comments: [
      {
        id: 'bc-1',
        author: 'Luca Tattico',
        text: 'Analisi perfetta. Finalmente abbiamo un centrocampo dinamico che aggredisce alto. Gli inserimenti di Koopmeiners creano sempre superiorità numerica.',
        date: '2026-06-25T17:12:00Z',
        avatarColor: 'bg-slate-800 text-white'
      }
    ]
  },
  {
    id: 'blog-2',
    title: 'La leggenda del Numero 10: Da Baggio a Yildiz',
    subtitle: 'La maglia più pesante del calcio italiano sulle spalle di un ragazzo di vent\'anni.',
    content: 'Vestire la maglia numero 10 della Juventus non è semplicemente una questione di scelta di spogliatoio. È un destino, un\'eredità spirituale passata per i piedi fatati di Sivori, Platini, Roberto Baggio, Alessandro Del Piero, Carlos Tevez e Paulo Dybala.\n\nOggi quella maglia appartiene a Kenan Yildiz. Il ragazzo nato nel 2005 ha dimostrato una personalità fuori dal comune, onorando il numero con serietà, esultanze con la lingua fuori (in perfetto stile Del Piero) e giocate spettacolari. C\'è chi dice sia troppo presto per paragonarlo ai giganti del passato, ma l\'inizio di questo cammino fa battere fortissimo il cuore del popolo bianconero.',
    author: 'Andrea Agnelli (Fan Storico)',
    date: '2026-06-18T11:20:00Z',
    category: 'Storie Bianconere',
    comments: []
  }
];

export const INITIAL_PLAYERS: Player[] = [
  // Portieri
  {
    id: 'p-1',
    name: 'Michele Di Gregorio',
    number: 23,
    role: 'Portiere',
    nationality: 'Italiana',
    image: 'https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?auto=format&fit=crop&q=80&w=400',
    birthDate: '27/07/1997',
    height: '1.87 m',
    weight: '82 kg',
    foot: 'Destro',
    stats: {
      matchPlayed: 32,
      goals: 0,
      assists: 0,
      cleanSheets: 16,
      rating: 7.4,
      speed: 18.5
    }
  },
  {
    id: 'p-2',
    name: 'Mattia Perin',
    number: 1,
    role: 'Portiere',
    nationality: 'Italiana',
    image: 'https://images.unsplash.com/photo-1606167668584-78701c57f13d?auto=format&fit=crop&q=80&w=400',
    birthDate: '10/11/1992',
    height: '1.88 m',
    weight: '80 kg',
    foot: 'Destro',
    stats: {
      matchPlayed: 8,
      goals: 0,
      assists: 0,
      cleanSheets: 4,
      rating: 7.1,
      speed: 16.2
    }
  },
  // Difensori
  {
    id: 'p-3',
    name: 'Gleison Bremer',
    number: 3,
    role: 'Difensore',
    nationality: 'Brasiliana',
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=400',
    birthDate: '18/03/1997',
    height: '1.88 m',
    weight: '84 kg',
    foot: 'Destro',
    stats: {
      matchPlayed: 35,
      goals: 3,
      assists: 1,
      cleanSheets: 18,
      rating: 7.8,
      speed: 34.2
    }
  },
  {
    id: 'p-4',
    name: 'Federico Gatti',
    number: 4,
    role: 'Difensore',
    nationality: 'Italiana',
    image: 'https://images.unsplash.com/photo-1518063319789-7217e6706b04?auto=format&fit=crop&q=80&w=400',
    birthDate: '24/06/1998',
    height: '1.90 m',
    weight: '86 kg',
    foot: 'Destro',
    stats: {
      matchPlayed: 31,
      goals: 4,
      assists: 0,
      cleanSheets: 15,
      rating: 7.3,
      speed: 31.8
    }
  },
  {
    id: 'p-5',
    name: 'Andrea Cambiaso',
    number: 27,
    role: 'Difensore',
    nationality: 'Italiana',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400',
    birthDate: '20/02/2000',
    height: '1.82 m',
    weight: '73 kg',
    foot: 'Ambidestro',
    stats: {
      matchPlayed: 36,
      goals: 3,
      assists: 6,
      cleanSheets: 17,
      rating: 7.6,
      speed: 33.5
    }
  },
  {
    id: 'p-6',
    name: 'Pierre Kalulu',
    number: 15,
    role: 'Difensore',
    nationality: 'Francese',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
    birthDate: '05/06/2000',
    height: '1.79 m',
    weight: '75 kg',
    foot: 'Destro',
    stats: {
      matchPlayed: 24,
      goals: 1,
      assists: 1,
      cleanSheets: 12,
      rating: 7.2,
      speed: 32.9
    }
  },
  // Centrocampisti
  {
    id: 'p-7',
    name: 'Manuel Locatelli',
    number: 5,
    role: 'Centrocampista',
    nationality: 'Italiana',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400',
    birthDate: '08/01/1998',
    height: '1.85 m',
    weight: '75 kg',
    foot: 'Destro',
    stats: {
      matchPlayed: 37,
      goals: 2,
      assists: 3,
      rating: 7.4,
      speed: 29.8
    }
  },
  {
    id: 'p-8',
    name: 'Teun Koopmeiners',
    number: 8,
    role: 'Centrocampista',
    nationality: 'Olandese',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    birthDate: '28/02/1998',
    height: '1.86 m',
    weight: '77 kg',
    foot: 'Sinistro',
    stats: {
      matchPlayed: 33,
      goals: 8,
      assists: 9,
      rating: 7.7,
      speed: 30.5
    }
  },
  {
    id: 'p-9',
    name: 'Weston McKennie',
    number: 16,
    role: 'Centrocampista',
    nationality: 'Statunitense',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400',
    birthDate: '28/08/1998',
    height: '1.85 m',
    weight: '84 kg',
    foot: 'Destro',
    stats: {
      matchPlayed: 31,
      goals: 3,
      assists: 5,
      rating: 7.2,
      speed: 31.0
    }
  },
  {
    id: 'p-10',
    name: 'Khéphren Thuram',
    number: 19,
    role: 'Centrocampista',
    nationality: 'Francese',
    image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=400',
    birthDate: '26/03/2001',
    height: '1.92 m',
    weight: '80 kg',
    foot: 'Destro',
    stats: {
      matchPlayed: 28,
      goals: 2,
      assists: 2,
      rating: 7.3,
      speed: 32.1
    }
  },
  // Attaccanti
  {
    id: 'p-11',
    name: 'Dušan Vlahović',
    number: 9,
    role: 'Attaccante',
    nationality: 'Serba',
    image: 'https://images.unsplash.com/photo-1489980508314-941910ded1f4?auto=format&fit=crop&q=80&w=400',
    birthDate: '28/01/2000',
    height: '1.90 m',
    weight: '88 kg',
    foot: 'Sinistro',
    stats: {
      matchPlayed: 34,
      goals: 21,
      assists: 3,
      rating: 7.6,
      speed: 33.8
    }
  },
  {
    id: 'p-12',
    name: 'Kenan Yildiz',
    number: 10,
    role: 'Attaccante',
    nationality: 'Turca',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400',
    birthDate: '04/05/2005',
    height: '1.85 m',
    weight: '74 kg',
    foot: 'Ambidestro',
    stats: {
      matchPlayed: 36,
      goals: 11,
      assists: 7,
      rating: 7.9,
      speed: 34.6
    }
  },
  {
    id: 'p-13',
    name: 'Francisco Conceição',
    number: 7,
    role: 'Attaccante',
    nationality: 'Portoghese',
    image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=400',
    birthDate: '14/12/2002',
    height: '1.70 m',
    weight: '64 kg',
    foot: 'Sinistro',
    stats: {
      matchPlayed: 26,
      goals: 5,
      assists: 8,
      rating: 7.5,
      speed: 35.1
    }
  },
  {
    id: 'p-14',
    name: 'Timothy Weah',
    number: 22,
    role: 'Attaccante',
    nationality: 'Statunitense',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400',
    birthDate: '22/02/2000',
    height: '1.83 m',
    weight: '66 kg',
    foot: 'Destro',
    stats: {
      matchPlayed: 29,
      goals: 4,
      assists: 4,
      rating: 7.0,
      speed: 34.9
    }
  }
];

export const HISTORICAL_TIMELINE = [
  {
    year: '1897',
    title: 'La Fondazione',
    desc: 'Un gruppo di studenti del liceo classico Massimo D\'Azeglio di Torino fonda il club su una panchina in Corso Re Umberto. Il primo colore sociale è il rosa.',
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=800'
  },
  {
    year: '1903',
    title: 'La Nascita del Bianconero',
    desc: 'Per errore di spedizione dall\'Inghilterra arrivano le divise bianconere del Notts County al posto di quelle rosa consuete. Diventerà la livrea eterna e leggendaria del club.',
    image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=800'
  },
  {
    year: '1923',
    title: 'Il Sodalizio con la Famiglia Agnelli',
    desc: 'Edoardo Agnelli assume la presidenza della Juventus. Nasce il legame più antico e indissolubile nel mondo dello sport, che regalerà la costruzione del primo stadio moderno e innumerevoli vittorie.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800'
  },
  {
    year: '1980s',
    title: 'L\'Era Michel Platini & Il Trionfo Europeo',
    desc: 'Guidati dal genio francese "Le Roi" Michel Platini e sotto la guida di Giovanni Trapattoni, i bianconeri conquistano lo scudetto della stella e le prime coppe europee ufficiali, culminando nella Coppa dei Campioni.',
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=800'
  },
  {
    year: '1990s-2000s',
    title: 'Il Mito di Marcello Lippi e Alex Del Piero',
    desc: 'La Juventus domina l\'Italia e l\'Europa. Conquista la Champions League nel 1996 a Roma, e sfoggia leggende planetarie come Zidane, Nedved, Buffon e lo storico capitano Alessandro Del Piero, miglior marcatore di sempre del club.',
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=800'
  },
  {
    year: '2011-2020',
    title: 'L\'Allianz Stadium & Nove Scudetti di Fila',
    desc: 'Inaugurato il primo stadio di proprietà d\'Italia nel 2011. La Juventus scrive una pagina indelebile del calcio italiano vincendo 9 Scudetti consecutivi sotto la guida di Antonio Conte e Massimiliano Allegri.',
    image: 'https://images.unsplash.com/photo-1524012435808-f13670984920?auto=format&fit=crop&q=80&w=800'
  }
];

export const INITIAL_TROPHIES: Trophy[] = [
  {
    id: 'tr-1',
    name: 'Campionato Italiano (Scudetto)',
    count: 36,
    description: 'Il trofeo che decreta i campioni d\'Italia. La Juventus detiene il primato assoluto di vittorie del paese con ampio distacco.',
    years: ['1905', '1925/26', '1930/31', '1931/32', '1932/33', '1933/34', '1934/35', '1949/50', '1951/52', '1957/58', '1959/60', '1960/61', '1966/67', '1971/72', '1972/73', '1974/75', '1976/77', '1977/78', '1980/81', '1981/82', '1983/84', '1985/86', '1994/95', '1996/97', '1997/98', '2001/02', '2002/03', '2011/12', '2012/13', '2013/14', '2014/15', '2015/16', '2016/17', '2017/18', '2018/19', '2019/20'],
    iconName: 'Award'
  },
  {
    id: 'tr-2',
    name: 'Coppa Italia',
    count: 15,
    description: 'La coppa nazionale più importante. Vinta anche nel 2023/24 con una grandissima prestazione, rafforzando il record storico della società.',
    years: ['1937/38', '1941/42', '1958/59', '1959/60', '1964/65', '1978/79', '1982/83', '1989/90', '1994/95', '2014/15', '2015/16', '2016/17', '2017/18', '2020/21', '2023/24'],
    iconName: 'Trophy'
  },
  {
    id: 'tr-3',
    name: 'UEFA Champions League',
    count: 2,
    description: 'La vetta dell\'Europa calcistica, conquistata in due serate memorabili a Bruxelles (1985) e a Roma (1996) ai calci di rigore.',
    years: ['1984/85', '1995/96'],
    iconName: 'Globe'
  },
  {
    id: 'tr-4',
    name: 'Supercoppa Italiana',
    count: 9,
    description: 'La sfida tra la compagine vincitrice dello Scudetto e della Coppa Italia, dominata dalla Juventus per 9 volte.',
    years: ['1995', '1997', '2002', '2003', '2012', '2013', '2015', '2018', '2020'],
    iconName: 'Zap'
  },
  {
    id: 'tr-5',
    name: 'Coppa UEFA / Europa League',
    count: 3,
    description: 'La seconda competizione continentale più prestigiosa, vinta in tre storiche doppie finali.',
    years: ['1976/77', '1989/90', '1992/93'],
    iconName: 'Shield'
  },
  {
    id: 'tr-6',
    name: 'Coppa Intercontinentale',
    count: 2,
    description: 'La coppa dei campioni mondiali per club, vinta a Tokyo contro Argentinos Juniors (1985) e River Plate (1996) con un capolavoro di Del Piero.',
    years: ['1985', '1996'],
    iconName: 'Crown'
  }
];

export const INITIAL_FORUM_TOPICS: ForumTopic[] = [
  {
    id: 'topic-1',
    title: 'Calciomercato: Chi serve per completare la rosa?',
    description: 'Discussione aperta sul mercato estivo. Abbiamo bisogno di un vice-Vlahović affidabile e un altro esterno d\'attacco o siamo coperti?',
    category: 'Calciomercato',
    author: 'JuveSupporter92',
    date: '2026-06-27T10:00:00Z',
    replies: [
      {
        id: 'r-1',
        author: 'Paolo_Torino',
        text: 'Secondo me serve assolutamente un vice-Vlahovic di spessore. Milik dà garanzie fisiche calanti ed è importante avere un\'alternativa tattica valida che possa sbloccare le partite più chiuse.',
        date: '2026-06-27T10:15:00Z',
        avatarColor: 'bg-emerald-600 text-white'
      },
      {
        id: 'r-2',
        author: 'FinoAllaFine_88',
        text: 'Concordo, ma io investirei anche su un terzino destro di spinta. Cambiaso è fenomenale ma a destra ci adeguiamo spesso con centrali adattati o ali difensive. Serve uno specialista puro di spinta internazionale.',
        date: '2026-06-27T10:30:00Z',
        avatarColor: 'bg-indigo-600 text-white'
      }
    ]
  },
  {
    id: 'topic-2',
    title: 'Analisi Tattica: Difesa a 3 o Difesa a 4?',
    description: 'Quale modulo esalta al meglio i nostri difensori e le caratteristiche offensive di Yildiz e Conceição? Parliamone.',
    category: 'Tattica',
    author: 'MisterTattico',
    date: '2026-06-25T14:00:00Z',
    replies: [
      {
        id: 'r-3',
        author: 'StefanoJ',
        text: 'La difesa a 4 dà molta più fluidità. Con la difesa a 3 sacrificheremmo Conceição che dovrebbe fare tutta la fascia o Yildiz relegato a fare la seconda punta vicina alla porta senza spazio per convergere da sinistra.',
        date: '2026-06-25T15:20:00Z',
        avatarColor: 'bg-purple-600 text-white'
      }
    ]
  },
  {
    id: 'topic-3',
    title: 'Trasferta di Champions League: Informazioni biglietti',
    description: 'Chi va in trasferta per la prossima partita europea? Organizziamoci qui per viaggi, pullman e biglietti del settore ospiti.',
    category: 'Trasferte & Biglietti',
    author: 'CurvaSud_Ultras',
    date: '2026-06-22T08:15:00Z',
    replies: []
  }
];
