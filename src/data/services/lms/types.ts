export interface PathwayData {
  pathway: {
    id: string;
    content: {
      displayName: string;
    };
    itemCount: number;
    category: string;
    categoryLabel: string;
    categoryLabelPlural: string;
    categoryBackgroundColor: string;
    categoryTextColor: string;
  };
  progress?: {
    completedItemCount: number;
  };
  provider?: {
    name: string;
  };
}

// The pathways in which the learner is enrolled for each course, by course ID
export type PathwaysByCourse = Record<string, PathwayData[]>;

export interface PathwaysInCategoryData {
  pathways: PathwayData[];
}
