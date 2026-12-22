export type Ad = {
  id: string;
  authorName: string;
  role: 'parent' | 'assistant';
  city: string;
  verified: boolean;
  text: string;
  createdAt: string; // YYYY-MM-DD
  avatarUrl?: string;
};

export const mockAds: Ad[] = [
  {
    id: '1',
    authorName: 'Marko Marković',
    role: 'parent',
    city: 'Banja Luka',
    verified: false,
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis erat magna, pellentesque eu nulla non, aliquam varius leo. Sed ullamcorper urna leo, quis ornare velit tristique ac.',
    createdAt: '2026-04-11',
  },
  {
    id: '2',
    authorName: 'Milica Zec',
    role: 'assistant',
    city: 'Banja Luka',
    verified: true,
    text: 'Praesent sed dapibus felis. Aliquam massa ante, interdum id cursus ac, venenatis et lectus. Vivamus molestie posuere tincidunt.',
    createdAt: '2026-04-10',
  },
  {
    id: '3',
    authorName: 'Petar Petrović',
    role: 'parent',
    city: 'Banjaluka',
    verified: false,
    text: 'Etiam nec felis sed nibh rhoncus facilisis. Curabitur dapibus porttitor urna a dictum. Phasellus sit amet auctor metus.',
    createdAt: '2026-04-09',
  },
  {
    id: '4',
    authorName: 'Jelena Jovanović',
    role: 'assistant',
    city: 'Prijedor',
    verified: true,
    text: 'In eros sapien, rutrum nec lacinia nec, porta a metus. Integer finibus metus nec lectus ultrices, interdum faucibus massa interdum.',
    createdAt: '2026-04-08',
  },
];

export type MyAd = Pick<Ad, 'id' | 'text' | 'createdAt'> & {
  title?: string;
  locations?: string[];
};

export function addMyAd(ad: { title: string; text: string; locations: string[] }) {
  mockMyAds.unshift({
    ...ad,
    id: `m${Date.now()}`,
    createdAt: new Date().toISOString().slice(0, 10),
  });
}

export function removeMyAd(id: string) {
  const index = mockMyAds.findIndex((a) => a.id === id);
  if (index >= 0) mockMyAds.splice(index, 1);
}

export const mockMyAds: MyAd[] = [
  {
    id: 'm1',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    createdAt: '2026-04-11',
  },
];

export function getMyAd(id: string) {
  return mockMyAds.find((ad) => ad.id === id)
}

export function updateMyAd(
  id: string,
  data: Pick<MyAd, 'title' | 'text' | 'locations'>,
) {
  const ad = mockMyAds.find((a) => a.id === id)
  if (ad) Object.assign(ad, data)
}