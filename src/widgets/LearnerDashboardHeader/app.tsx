import { App, LinkMenuItem, WidgetOperationTypes, getAppConfig, helpButtonSlotOperation } from '@openedx/frontend-base';

import { appId, dashboardRole } from '../../constants';

import AccountActivationBanner from './AccountActivationBanner';
import ConfirmEmailBanner from './ConfirmEmailBanner';
import MasqueradeBar from './MasqueradeBar';
import MyLearningLink from './MyLearningLink';
import DiscoverLinkMenuItem from './DiscoverLinkMenuItem';
import ProgramsLinkMenuItem from './ProgramsLinkMenuItem';
import OrderHistoryLinkMenuItem from './OrderHistoryLinkMenuItem';

const app: App = {
  appId: 'org.openedx.frontend.app.learnerDashboard.header',
  slots: [
    {
      slotId: 'org.openedx.frontend.slot.header.main.v1',
      id: 'org.openedx.frontend.widget.learnerDashboard.headerAccountActivation.v1',
      op: WidgetOperationTypes.PREPEND,
      component: AccountActivationBanner,
      condition: {
        active: [dashboardRole]
      }
    },
    {
      slotId: 'org.openedx.frontend.slot.header.main.v1',
      id: 'org.openedx.frontend.widget.learnerDashboard.headerConfirmEmail.v1',
      op: WidgetOperationTypes.PREPEND,
      component: ConfirmEmailBanner,
      condition: {
        active: [dashboardRole]
      }
    },
    {
      slotId: 'org.openedx.frontend.slot.header.primaryLinks.v1',
      id: 'org.openedx.frontend.widget.learnerDashboard.headerLinkExplore.v1',
      idAliases: ['org.openedx.frontend.widget.learnerDashboard.headerLinkDiscover.v1'],
      op: WidgetOperationTypes.APPEND,
      element: (
        <DiscoverLinkMenuItem
          variant="navLink"
        />
      ),
      condition: {
        active: [dashboardRole]
      }
    },
    {
      slotId: 'org.openedx.frontend.slot.header.primaryLinks.v1',
      id: 'org.openedx.frontend.widget.learnerDashboard.headerLinkMyLearning.v1',
      idAliases: ['org.openedx.frontend.widget.learnerDashboard.headerLinkCourses.v1'],
      op: WidgetOperationTypes.APPEND,
      element: (
        <LinkMenuItem
          label={<MyLearningLink />}
          role={dashboardRole}
          variant="navLink"
        />
      ),
      condition: {
        active: [dashboardRole]
      }
    },
    {
      slotId: 'org.openedx.frontend.slot.header.primaryLinks.v1',
      id: 'org.openedx.frontend.widget.learnerDashboard.headerLinkPrograms.v1',
      op: WidgetOperationTypes.APPEND,
      element: (
        <ProgramsLinkMenuItem
          variant="navLink"
        />
      ),
      condition: {
        active: [dashboardRole],
        callback: () => getAppConfig(appId).ENABLE_PROGRAMS === true,
      }
    },
    helpButtonSlotOperation({ appId, role: dashboardRole }),
    {
      slotId: 'org.openedx.frontend.slot.header.authenticatedMenu.v1',
      id: 'org.openedx.frontend.widget.learnerDashboard.headerLinkOrderHistory.v1',
      op: WidgetOperationTypes.INSERT_BEFORE,
      relatedId: 'org.openedx.frontend.widget.header.desktopAuthenticatedMenuLogout.v1',
      element: (
        <OrderHistoryLinkMenuItem
          variant="navLink"
        />
      ),
      condition: {
        active: [dashboardRole],
        callback: () => getAppConfig(appId).ORDER_HISTORY_URL ? true : false,
      }
    },
    {
      slotId: 'org.openedx.frontend.slot.header.main.v1',
      id: 'org.openedx.frontend.widget.learnerDashboard.headerMasqueradeBar.v1',
      op: WidgetOperationTypes.APPEND,
      component: MasqueradeBar,
      condition: {
        active: [dashboardRole]
      }
    },
  ]
};

export default app;
