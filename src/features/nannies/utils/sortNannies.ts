import type { Nanny } from '../../../types/nanny.types';

export type NannySortOption =
  | 'a-to-z'
  | 'z-to-a'
  | 'less-than-10'
  | 'greater-than-10'
  | 'popular'
  | 'not-popular'
  | 'show-all';

export const sortNannies = (
  nannies: Nanny[],
  option: NannySortOption,
): Nanny[] => {
  const result = [...nannies];

  switch (option) {
    case 'a-to-z':
      return result.sort((a, b) => a.name.localeCompare(b.name));

    case 'z-to-a':
      return result.sort((a, b) => b.name.localeCompare(a.name));

    case 'less-than-10':
      return result.filter((nanny) => nanny.price_per_hour < 10);

    case 'greater-than-10':
      return result.filter((nanny) => nanny.price_per_hour > 10);

    case 'popular':
      return result.sort((a, b) => b.rating - a.rating);

    case 'not-popular':
      return result.sort((a, b) => a.rating - b.rating);

    case 'show-all':
    default:
      return result;
  }
};
