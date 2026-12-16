export type Relation = 'none' | 'requested' | 'match' | 'collaborationRequested' | 'collaboration';

export type Review = {
  id: string;
  authorName: string;
  verified: boolean;
  text: string;
  rating: number; // 1-5
};

export type Profile = {
  id: string;
  name: string;
  role: 'parent' | 'assistant';
  city: string;
  verified: boolean;
  adText?: string;
  relation: Relation;
  reviews: Review[];
};

export const mockProfiles: Profile[] = [
  {
    id: '1',
    name: 'Marko Marković',
    role: 'parent',
    city: 'Banja Luka',
    verified: false,
    adText: 'Cras vitae porta ipsum. Sed nec magna ut sem dignissim ornare.',
    relation: 'none',
    reviews: [
      {
        id: 'r1',
        authorName: 'Milica Zec',
        verified: true,
        text: 'Cras vitae porta ipsum. Sed nec magna ut sem dignissim ornare.',
        rating: 4,
      },
    ],
  },
  {
    id: '2',
    name: 'Milica Zec',
    role: 'assistant',
    city: 'Banja Luka',
    verified: true,
    relation: 'match',
    reviews: [
      {
        id: 'r2',
        authorName: 'Marko Marković',
        verified: false,
        text: 'In eros sapien, rutrum nec lacinia nec, porta a metus. Integer finibus metus nec lectus ultrices, interdum faucibus massa interdum.',
        rating: 4,
      },
    ],
  },
  {
    id: '3',
    name: 'Petar Petrović',
    role: 'parent',
    city: 'Banjaluka',
    verified: false,
    relation: 'collaboration',
    reviews: [
      {
        id: 'r3',
        authorName: 'Milica Zec',
        verified: true,
        text: 'Etiam nec felis sed nibh rhoncus facilisis. Curabitur dapibus porttitor urna a dictum. Phasellus sit amet auctor metus.',
        rating: 4,
      },
    ],
  },
  {
    id: '4',
    name: 'Jelena Jovanović',
    role: 'assistant',
    city: 'Prijedor',
    verified: true,
    relation: 'none',
    reviews: [],
  },
];