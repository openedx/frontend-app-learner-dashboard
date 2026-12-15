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

export interface PathwaysInCategoryData {
  pathways: PathwayData[];
}
