import { useMemo } from 'react';
import { FormattedMessage, useIntl } from '@openedx/frontend-base';
import { Icon, Stack } from '@openedx/paragon';
import { FilterNone } from '@openedx/paragon/icons';

import { InfoStrip } from '@src/components/InfoStrip/InfoStrip';
import { useCoursePathways } from '@src/hooks/usePathwayData';

import messages from './messages';

export const CourseCardPathways = ({ cardId }: { cardId: string }) => {
  const { formatMessage } = useIntl();
  const pathways = useCoursePathways(cardId);
  const items = useMemo(() => pathways.map(({ pathway }) => ({
    id: pathway.id,
    // The label uses the same text color as its category badge
    label: <span style={{ color: pathway.categoryTextColor }}>{pathway.content.displayName}</span>,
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
