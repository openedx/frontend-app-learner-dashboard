import { useMemo } from 'react';
import { FormattedMessage, useIntl } from '@openedx/frontend-base';
import { Icon, Stack } from '@openedx/paragon';
import { FilterNone } from '@openedx/paragon/icons';

import { CategoryBadge } from '@src/components/CategoryBadge';
import { InfoStrip } from '@src/components/InfoStrip/InfoStrip';
import { useCoursePathways } from '@src/hooks/usePathwayData';

import messages from './messages';

export const CourseCardPathways = ({ cardId }: { cardId: string }) => {
  const { formatMessage } = useIntl();
  const pathways = useCoursePathways(cardId);
  const items = useMemo(() => pathways.map(({ pathway }) => ({
    id: pathway.id,
    // Render the paired background alongside the text color so light text stays readable on strip and popover surfaces
    label: (
      <CategoryBadge
        categoryLabel={pathway.content.displayName}
        categoryBackgroundColor={pathway.categoryBackgroundColor}
        categoryTextColor={pathway.categoryTextColor}
      />
    ),
  })), [pathways]);

  if (!pathways.length) {
    return null;
  }

  return (
    <InfoStrip
      label={(
        <Stack direction="horizontal" gap={1}>
          <FormattedMessage {...messages.includedIn} />
          <Icon className="text-info-900" src={FilterNone} size="xs" />
        </Stack>
      )}
      items={items}
      getMoreItemsLabel={(count) => formatMessage(messages.morePathways, { count })}
    />
  );
};
