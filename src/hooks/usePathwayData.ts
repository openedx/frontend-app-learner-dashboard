import { usePathwaysByCategory as usePathwaysByCategoryQuery } from '@src/data/hooks';
import type { PathwaysInCategoryData } from '@src/data/services/lms/types';

const EMPTY_PATHWAYS_BY_CATEGORY: PathwaysInCategoryData[] = [];

export const usePathwaysByCategory = (): PathwaysInCategoryData[] => {
  const { data } = usePathwaysByCategoryQuery();
  return data ?? EMPTY_PATHWAYS_BY_CATEGORY;
};
