import { ASSISTANT_CRITERIA, PARENT_CRITERIA, type Criterion } from '@/constants/reviewCriteria';

function rate(criteria: Criterion[], values: number[]) {
  return criteria.map((c, i) => ({ label: c.label, value: values[i] }));
}

export type Relation = 'none' | 'requested' | 'match' | 'collaborationRequested' | 'collaboration';

export type Review = {
  id: string;
  authorName: string;
  verified: boolean;
  text: string;
  ratings: { label: string; value: number }[];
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
        ratings: rate(PARENT_CRITERIA, [4, 5, 4, 3]),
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
        ratings: rate(ASSISTANT_CRITERIA, [4, 4, 5, 4]),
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
        ratings: rate(PARENT_CRITERIA, [4, 4, 3, 5]),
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

export function addReview(profileId: string, review: Omit<Review, 'id'>) {
  const profile = mockProfiles.find((p) => p.id === profileId);
  if (!profile) return;
  profile.reviews.unshift({ ...review, id: `r${Date.now()}` });
}

export function setProfileRelation(id: string, relation: Relation) {
  const profile = mockProfiles.find((p) => p.id === id);
  if (profile) profile.relation = relation;
}