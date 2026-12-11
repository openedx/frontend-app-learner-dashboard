import { FormattedMessage } from '@openedx/frontend-base';
import { Stack } from '@openedx/paragon';

import { CategoryBadge } from '@src/components/CategoryBadge';
import { useCourseData } from '@src/hooks';
import CourseCardMenu from './CourseCardMenu';
import messages from '../messages';

export const CourseHeaderActions = ({ cardId }: { cardId: string }) => {
  const course = useCourseData(cardId)?.course;
  return (
    <Stack direction="horizontal" gap={1}>
      <CategoryBadge
        categoryLabel={<FormattedMessage {...messages.courseBadge} />}
        categoryBackgroundColor={course?.categoryBackgroundColor}
        categoryTextColor={course?.categoryTextColor}
      />
      <CourseCardMenu cardId={cardId} />
    </Stack>
  );
};

export default CourseHeaderActions;
