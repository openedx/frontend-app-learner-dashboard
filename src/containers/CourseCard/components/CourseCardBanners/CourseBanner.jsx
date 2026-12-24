/* eslint-disable max-len */
import React, { useMemo } from 'react';
import PropTypes from 'prop-types';
import { Hyperlink } from '@openedx/paragon';
import { useIntl } from '@openedx/frontend-base';

import { utilHooks, useCourseData } from '@src/hooks';
import Banner from '@src/components/Banner';
import messages from './messages';

export const CourseBanner = ({ cardId }) => {
  const { formatMessage } = useIntl();
  const courseData = useCourseData(cardId);
  const {
    isVerified = false,
    isAuditAccessExpired = false,
    coursewareAccess = {},
  } = useMemo(() => ({
    isVerified: courseData.enrollment?.isVerified,
    isAuditAccessExpired: courseData.enrollment?.isAuditAccessExpired,
    coursewareAccess: courseData.enrollment?.coursewareAccess || {},
  }), [courseData]);
  const courseRun = courseData?.courseRun || {};
  const formatDate = utilHooks.useFormatDate();

  const { hasUnmetPrerequisites, isStaff, isTooEarly } = coursewareAccess;

  return (
    <>
      {!isVerified && isAuditAccessExpired
        && (
          <Banner>
            {formatMessage(messages.auditAccessExpired)}
            {'  '}
            <Hyperlink isInline destination="">
              {formatMessage(messages.findAnotherCourse)}
            </Hyperlink>
          </Banner>
        )}

      {(!isVerified && !isStaff && isTooEarly && courseRun.startDate) && (
        <Banner>
          {formatMessage(messages.courseHasNotStarted, {
            startDate: formatDate(courseRun.startDate),
          })}
        </Banner>
      )}

      {(!isStaff && hasUnmetPrerequisites) && (
        <Banner>{formatMessage(messages.prerequisitesNotMet)}</Banner>
      )}
    </>
  );
};
CourseBanner.propTypes = {
  cardId: PropTypes.string.isRequired,
};

export default CourseBanner;
