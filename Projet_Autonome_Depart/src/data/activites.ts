export type Activite = {
  id: string;
  titre: string;
  categorie: string;
  lieu: string;
  description: string;
  capacite: number;
  inscrits: number;
  placesRestantes: number;
};
export const activites: Activite[] = [
  {
    id: 'a1',
    titre: 'Atelier Expo',
    categorie: 'Atelier',
    lieu: 'Salle informatique',
    description: 'Atelier de découverte et initiation à Expo.',
    capacite: 12,
    inscrits: 9,
    placesRestantes: 3,
  },
  {
    id: 'a2',
    titre: 'Initiation Git',
    categorie: 'Atelier',
    lieu: 'Salle informatique',
    description: 'Initiation à la gestion des versions avec Git.',
    capacite: 18,
    inscrits: 18,
    placesRestantes: 0,
  },
  {
    id: 'a3',
    titre: 'Conférence IA',
    categorie: 'Conférence',
    lieu: 'Amphithéâtre',
    description: 'Découverte des nouvelles technologies de l’intelligence artificielle.',
    capacite: 60,
    inscrits: 45,
    placesRestantes: 15,
  },
  {
    id: 'a4',
    titre: 'Visite laboratoire',
    categorie: 'Visite',
    lieu: 'Laboratoire FSA',
    description: 'Visite et découverte des équipements du laboratoire.',
    capacite: 15,
    inscrits: 12,
    placesRestantes: 3,
  },
  {
    id: 'a5',
    titre: 'UX mobile',
    categorie: 'Atelier',
    lieu: 'Salle de formation',
    description: 'Découverte des principes de conception UX mobile.',
    capacite: 20,
    inscrits: 11,
    placesRestantes: 9,
  },
  {
    id: 'a6',
    titre: 'Forum stages',
    categorie: 'Forum',
    lieu: 'Campus FSA',
    description: 'Rencontre avec les entreprises et découverte des opportunités de stages.',
    capacite: 80,
    inscrits: 70,
    placesRestantes: 10,
  },
];