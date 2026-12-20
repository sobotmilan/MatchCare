export type Criterion = { key: string; label: string };

export const ASSISTANT_CRITERIA: Criterion[] = [
  { key: 'education', label: 'Kvalitet obrazovnog rada asistenta:' },
  { key: 'family', label: 'Komunikacija s djetetom i roditeljima:' },
  { key: 'teachers', label: 'Komunikacija s nastavnicima:' },
  { key: 'professionalism', label: 'Profesionalnost asistenta:' },
];

// TODO: tim dogovara tačna pitanja (4-5), ovo je privremeni predlog
export const PARENT_CRITERIA: Criterion[] = [
  { key: 'communication', label: 'Komunikacija s roditeljem:' },
  { key: 'cooperation', label: 'Poštovanje dogovora:' },
  { key: 'information', label: 'Pružanje informacija o djetetu:' },
  { key: 'punctuality', label: 'Tačnost i poštovanje termina:' },
];