import classNames from 'classnames';
import { FormattedMessage } from '@openedx/frontend-base';
import { Card, Icon, Stack } from '@openedx/paragon';
import { FormatListBulleted } from '@openedx/paragon/icons';
import { useIsCollapsed } from '@src/containers/CourseCard/hooks';
import { PathwayData } from '@src/data/services/lms/types';
import messages from './messages';
import { CategoryBadge } from '@src/components/CategoryBadge';

export const PathwayCard = ({ pathway }: { pathway: PathwayData }) => {
  const isCollapsed = useIsCollapsed();
  const orientation = isCollapsed ? 'vertical' : 'horizontal';
  return (
    <Card className="p-2" orientation={orientation}>
      <Card.Section>
        <h4 className="h3 mb-1">
          {pathway.pathway.content.displayName}
        </h4>
        {pathway.provider && (
          <span className="small text-gray-500">
            {pathway.provider.name}
          </span>
        )}
      </Card.Section>
      <Card.Footer className={classNames({
        'justify-content-start': isCollapsed,
        'w-auto flex-shrink-0': !isCollapsed,
      })}
      >
        <Stack direction="horizontal" gap={3} className="flex-wrap">
          <Stack direction="horizontal" gap={1}>
            <Icon src={FormatListBulleted} />
            <FormattedMessage
              {...messages.cardProgress}
              values={{
                completedCount: pathway.progress?.completedItemCount ?? 0,
                totalCount: pathway.pathway.itemCount,
              }}
            />
          </Stack>
          <CategoryBadge
            categoryLabel={pathway.pathway.categoryLabel}
            categoryBackgroundColor={pathway.pathway.categoryBackgroundColor}
            categoryTextColor={pathway.pathway.categoryTextColor}
          />
        </Stack>
      </Card.Footer>
    </Card>
  );
};
