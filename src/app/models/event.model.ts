export interface Event {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  date: string;
  endDate: string;
  time: string;
  location: string;
  venue: string;
  category: 'Conference' | 'Workshop' | 'Networking' | 'Seminar' | 'Social';
  price: number;
  currency: string;
  imageColor: string;
  capacity: number;
  registered: number;
  featured: boolean;
  speakers: Speaker[];
  agenda: AgendaItem[];
  tags: string[];
  status: 'upcoming' | 'ongoing' | 'past';
}

export interface Speaker {
  id: string;
  name: string;
  role: string;
  company: string;
  initials: string;
}

export interface AgendaItem {
  time: string;
  title: string;
  description: string;
}

export interface EventFilter {
  category: 'All' | 'Conference' | 'Workshop' | 'Networking' | 'Seminar' | 'Social';
  searchQuery: string;
  priceRange: 'All' | 'Free' | 'Paid';
}