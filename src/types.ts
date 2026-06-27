export interface PlayerStats {
  matchPlayed: number;
  goals: number;
  assists: number;
  cleanSheets?: number; // For Goalkeepers / Defenders
  rating: number; // e.g., 7.5
  speed: number; // km/h max speed
}

export interface Player {
  id: string;
  name: string;
  number: number;
  role: 'Portiere' | 'Difensore' | 'Centrocampista' | 'Attaccante';
  nationality: string;
  image: string;
  birthDate: string;
  height: string; // e.g., "1.90 m"
  weight: string; // e.g., "85 kg"
  foot: 'Destro' | 'Sinistro' | 'Ambidestro';
  stats: PlayerStats;
}

export interface Comment {
  id: string;
  author: string;
  text: string;
  date: string;
  avatarColor: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  subtitle: string;
  content: string;
  date: string;
  category: string;
  image: string;
  comments: Comment[];
}

export interface BlogPost {
  id: string;
  title: string;
  subtitle: string;
  content: string;
  author: string;
  date: string;
  category: string;
  comments: Comment[];
}

export interface ForumReply {
  id: string;
  author: string;
  text: string;
  date: string;
  avatarColor: string;
}

export interface ForumTopic {
  id: string;
  title: string;
  description: string;
  category: string;
  author: string;
  date: string;
  replies: ForumReply[];
}

export interface Trophy {
  id: string;
  name: string;
  count: number;
  description: string;
  years: string[];
  iconName: string; // Used to select Lucide icons dynamically
}

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}
