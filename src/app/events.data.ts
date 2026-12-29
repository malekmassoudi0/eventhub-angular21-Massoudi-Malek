export interface EventItem {
  id: number;
  title: string;
  category: string;
  date: string;
  place: string;
  price: number;
  imageUrl: string;
  description: string;
}

const img = (n: string) => `https://picsum.photos/seed/${n}/400/220`;

export const EVENTS: EventItem[] = [
  {
    id: 1,
    title: 'Atelier TypeScript',
    category: 'Atelier',
    date: '2027-01-15',
    place: 'Campus',
    price: 0,
    imageUrl: img('ts'),
    description: 'Découverte de TypeScript.',
  },
  {
    id: 2,
    title: 'Conférence IA',
    category: 'Conférence',
    date: '2027-01-22',
    place: 'Amphi A',
    price: 10,
    imageUrl: img('ia'),
    description: "Les usages de l'intelligence artificielle.",
  },
  {
    id: 3,
    title: 'Tournoi de football',
    category: 'Sport',
    date: '2027-02-05',
    place: 'Stade',
    price: 5,
    imageUrl: img('foot'),
    description: 'Compétition entre classes.',
  },
  {
    id: 4,
    title: 'Atelier Git',
    category: 'Atelier',
    date: '2027-02-12',
    place: 'Salle B2',
    price: 0,
    imageUrl: img('git'),
    description: 'Gérer son code avec Git.',
  },
  {
    id: 5,
    title: 'Conférence Cybersécurité',
    category: 'Conférence',
    date: '2027-02-19',
    place: 'Amphi B',
    price: 8,
    imageUrl: img('cyber'),
    description: 'Protéger ses applications.',
  },
  {
    id: 6,
    title: 'Course solidaire',
    category: 'Sport',
    date: '2027-03-06',
    place: 'Parc',
    price: 7,
    imageUrl: img('run'),
    description: 'Course au profit de l’association.',
  },
];
