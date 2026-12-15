import { Icon, Stack } from '@openedx/paragon';
import { PathwayData } from '@src/data/services/lms/types';
import { PathwayCard } from '@src/containers/PathwayCard';
import { FilterNone } from '@openedx/paragon/icons';

export interface PathwaysListProps {
  categoryLabelPlural: string;
  pathways: PathwayData[];
}

export const PathwaysList = ({
  categoryLabelPlural,
  pathways,
}: PathwaysListProps) => (
  <>
    <Stack direction="horizontal" gap={2} className="dashboard-section-heading mb-3">
      <Icon className="text-info-900" src={FilterNone} />
      <h3 className="mb-0 text-gray-700">
        {categoryLabelPlural}
      </h3>
    </Stack>
    <Stack gap={2}>
      {pathways.map((pathway) => (
        <PathwayCard pathway={pathway} key={pathway.pathway.id} />
      ))}
    </Stack>
  </>
);
