import React, { useMemo } from 'react';

import { FormattedMessage } from '@openedx/frontend-base';
import { Alert, Button } from '@openedx/paragon';
import { useSelectSessionModal } from '@src/data/context';
import { useInitializeLearnerHome } from '@src/data/hooks';
import SelectSessionModal from '../../containers/SelectSessionModal';
import CoursesPanel from '../../containers/CoursesPanel';
import DashboardModalSlot from '../../slots/DashboardModalSlot';

import LoadingView from './LoadingView';
import DashboardLayout from './DashboardLayout';
import hooks from './hooks';
import './index.scss';
import { usePathwaysByCategory } from '@src/hooks/usePathwayData';
import PathwaysPanelSlot from '@src/slots/PathwaysPanelSlot';
import messages from './messages';

export const Dashboard = () => {
  const {
    data, isPending, isError, refetch,
  } = useInitializeLearnerHome();
  const { pageTitle } = hooks.useDashboardMessages();
  const { selectSessionModal } = useSelectSessionModal();
  const pathways = usePathwaysByCategory();
  const showSelectSessionModal = selectSessionModal.cardId !== null;

  const hasCourses = useMemo(() => data?.courses?.length > 0, [data]);

  // A failed init request must not look like an empty dashboard: a learner
  // with enrollments would be told they have no courses. Only show the
  // error when there is no data to fall back on, so a failed masquerade
  // request (which falls back to the signed-in user's cached data in
  // useInitializeLearnerHome) and a failed background refetch keep
  // showing the courses already on screen.
  const showError = isError && !data;

  let dashboardContent;
  if (isPending) {
    dashboardContent = (<LoadingView />);
  } else if (showError) {
    dashboardContent = (
      <Alert variant="danger">
        <Alert.Heading>
          <FormattedMessage {...messages.dashboardErrorTitle} />
        </Alert.Heading>
        <p>
          <FormattedMessage {...messages.dashboardErrorMessage} />
        </p>
        <Button variant="danger" onClick={() => refetch()}>
          <FormattedMessage {...messages.dashboardErrorRetry} />
        </Button>
      </Alert>
    );
  } else {
    dashboardContent = (
      <DashboardLayout
        title={(
          <h2 className="dashboard-title">
            <FormattedMessage {...messages.dashboardTitle} />
          </h2>
        )}
      >
        <PathwaysPanelSlot pathwaysByCategory={pathways} />
        <CoursesPanel />
      </DashboardLayout>
    );
  }

  return (
    <div id="learnerdashboardroot">
      <main>
        <div id="dashboard-container" className="d-flex flex-column p-2 pt-0">
          <h1 className="sr-only">{pageTitle}</h1>
          {!isPending && !showError && (
            <>
              <DashboardModalSlot />
              {(hasCourses && showSelectSessionModal) && <SelectSessionModal />}
            </>
          )}
          <div id="dashboard-content" data-testid="dashboard-content">
            {dashboardContent}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
