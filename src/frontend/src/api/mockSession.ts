export type Role = 'parent' | 'assistant';

// Simulacija prijavljenog korisnika. Kasnije ovo dolazi iz prijave (backend).
export const currentUser: {
  role: Role;
  name: string;
  verified: boolean;
  city: string;
  unreadReviews: number;
} = {
  role: 'parent',
  name: 'Test Korisnik',
  verified: false,
  city: 'Banja Luka',
  unreadReviews: 2,
};