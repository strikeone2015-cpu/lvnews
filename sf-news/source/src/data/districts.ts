export type DistrictId =
  | 'downtown'
  | 'doherty'
  | 'chinatown'
  | 'garcia'
  | 'ocean-flats'
  | 'juniper-hill'
  | 'easter-basin';

export type IconName = 'landmark' | 'briefcase' | 'lantern' | 'siren' | 'trophy' | 'feather' | 'anchor';

export interface District {
  id: DistrictId;
  name: string;
  section: string;
  color: string;
  icon: IconName;
  blurb: string;
}

export const districts: District[] = [
  { id: 'downtown', name: 'Downtown', section: 'Политика', color: '#3D5A80', icon: 'landmark', blurb: 'Мэрия, армия, решения, которые меняют город' },
  { id: 'doherty', name: 'Doherty', section: 'Бизнес', color: '#B8975A', icon: 'briefcase', blurb: 'Автосалоны, банки и деньги, которые не спят' },
  { id: 'chinatown', name: 'Chinatown', section: 'Культура', color: '#9B3D6B', icon: 'lantern', blurb: 'Искусство, рестораны и фонари в тумане' },
  { id: 'garcia', name: 'Garcia', section: 'Криминал', color: '#C8452B', icon: 'siren', blurb: 'Рейды, расследования и хроника SFPD' },
  { id: 'ocean-flats', name: 'Ocean Flats', section: 'Спорт', color: '#2E8B6F', icon: 'trophy', blurb: 'Гонки, турниры и рекорды побережья' },
  { id: 'juniper-hill', name: 'Juniper Hill', section: 'Мнения', color: '#5FA3A3', icon: 'feather', blurb: 'Колонки, споры и голос редакции' },
  { id: 'easter-basin', name: 'Easter Basin', section: 'Происшествия', color: '#D9822B', icon: 'anchor', blurb: 'Порт, трассы и ночные вызовы' },
];

export const districtById = (id: DistrictId): District => districts.find((d) => d.id === id)!;
