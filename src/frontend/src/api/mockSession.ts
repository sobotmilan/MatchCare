export type Role = 'parent' | 'assistant';

// Simulacija prijavljenog korisnika. Kasnije ovo dolazi iz prijave (backend).
export const currentUser: { role: Role; name: string; verified: boolean } = {
  role: 'parent',
  name: 'Test Korisnik',
  verified: false,
};