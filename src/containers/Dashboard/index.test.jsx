import { fireEvent, render, screen } from '@testing-library/react';
import { IntlProvider } from '@openedx/frontend-base';
import { useSelectSessionModal } from '@src/data/context';
import { useInitializeLearnerHome } from '@src/data/hooks';
import { usePathwaysByCategory } from '@src/hooks/usePathwayData';
import PathwaysPanelSlot from '@src/slots/PathwaysPanelSlot';

import hooks from './hooks';
import messages from './messages';
import Dashboard from '.';

jest.mock('@src/data/context', () => ({
  useSelectSessionModal: jest.fn(),
}));

jest.mock('@src/data/hooks', () => ({
  useInitializeLearnerHome: jest.fn(),
}));

jest.mock('@src/hooks/usePathwayData', () => ({
  usePathwaysByCategory: jest.fn(),
}));

jest.mock('./hooks', () => ({
  useInitializeDashboard: jest.fn(),
  useDashboardMessages: jest.fn(),
}));

jest.mock('../../slots/DashboardModalSlot', () => jest.fn(() => <div>DashboardModalSlot</div>));
jest.mock('@src/containers/CoursesPanel', () => jest.fn(() => <div>CoursesPanel</div>));
jest.mock('./LoadingView', () => jest.fn(() => <div>LoadingView</div>));
jest.mock('@src/containers/SelectSessionModal', () => jest.fn(() => <div>SelectSessionModal</div>));
jest.mock('./DashboardLayout', () => jest.fn(({ title, children }) => <div>DashboardLayout{title}{children}</div>));
jest.mock('@src/slots/PathwaysPanelSlot', () => jest.fn(() => <div>PathwaysPanelSlot</div>));

const pageTitle = 'test-page-title';
const pathwaysByCategory = [{ pathways: [] }];

describe('Dashboard', () => {
  const createWrapper = (props = {}) => {
    const {
      hasCourses = true,
      hasData = true,
      initIsPending = true,
      initIsError = false,
      refetch = jest.fn(),
      showSelectSessionModal = true,
    } = props;
    hooks.useDashboardMessages.mockReturnValue({ pageTitle });
    usePathwaysByCategory.mockReturnValue(pathwaysByCategory);
    const dataMocked = {
      data: hasData ? { courses: hasCourses ? [1, 2] : [] } : null,
      isPending: initIsPending,
      isError: initIsError,
      refetch,
    };
    useInitializeLearnerHome.mockReturnValue(dataMocked);
    useSelectSessionModal.mockReturnValue({ selectSessionModal: showSelectSessionModal ? { cardId: 1 } : null });
    return render(<IntlProvider locale="en"><Dashboard /></IntlProvider>);
  };

  describe('render', () => {
    it('page title is displayed in sr-only h1 tag', () => {
      createWrapper();
      const heading = screen.getByText(pageTitle);
      expect(heading).toHaveClass('sr-only');
    });
    describe('initIsPending false', () => {
      it('should render DashboardModalSlot', () => {
        createWrapper({ initIsPending: false });
        const dashboardModalSlot = screen.getByText('DashboardModalSlot');
        expect(dashboardModalSlot).toBeInTheDocument();
      });
      it('should render SelectSessionModal', () => {
        createWrapper({ initIsPending: false });
        const selectSessionModal = screen.getByText('SelectSessionModal');
        expect(selectSessionModal).toBeInTheDocument();
      });
    });
    describe('courses still loading', () => {
      it('should render LoadingView', () => {
        createWrapper({ initIsPending: true });
        const loadingView = screen.getByText('LoadingView');
        expect(loadingView).toBeInTheDocument();
      });
    });
    describe('init request failed', () => {
      it('should show an error instead of the empty course list', () => {
        createWrapper({ initIsPending: false, initIsError: true, hasData: false });
        expect(screen.getByText(messages.dashboardErrorTitle.defaultMessage)).toBeInTheDocument();
        expect(screen.getByText(messages.dashboardErrorMessage.defaultMessage)).toBeInTheDocument();
        expect(screen.queryByText('CoursesPanel')).not.toBeInTheDocument();
        expect(screen.queryByText('DashboardLayout')).not.toBeInTheDocument();
        expect(screen.queryByText('DashboardModalSlot')).not.toBeInTheDocument();
      });
      it('should retry the init request when the retry button is clicked', () => {
        const refetch = jest.fn();
        createWrapper({
          initIsPending: false, initIsError: true, hasData: false, refetch,
        });
        fireEvent.click(screen.getByRole('button', { name: messages.dashboardErrorRetry.defaultMessage }));
        expect(refetch).toHaveBeenCalledTimes(1);
      });
      it('should keep showing courses when an error leaves data to fall back on', () => {
        // e.g. a failed masquerade request falling back to cached data, or a
        // failed background refetch: isError is true but data is present.
        createWrapper({ initIsPending: false, initIsError: true });
        expect(screen.getByText('CoursesPanel')).toBeInTheDocument();
        expect(screen.queryByText(messages.dashboardErrorTitle.defaultMessage)).not.toBeInTheDocument();
      });
    });
    describe('courses loaded', () => {
      it('should show dashboard layout', () => {
        createWrapper({ initIsPending: false });
        const dashboardLayout = screen.getByText('DashboardLayout');
        expect(dashboardLayout).toBeInTheDocument();
      });
      it('should render CoursesPanel', () => {
        createWrapper({ initIsPending: false });
        expect(screen.getByText('CoursesPanel')).toBeInTheDocument();
      });
      it('should render PathwaysPanelSlot with pathways', () => {
        createWrapper({ initIsPending: false });
        expect(screen.getByText('PathwaysPanelSlot')).toBeInTheDocument();
        expect(PathwaysPanelSlot).toHaveBeenCalledWith({ pathwaysByCategory }, expect.anything());
      });
      it('should render dashboard title', () => {
        createWrapper({ initIsPending: false });
        const title = screen.getByRole('heading', { level: 2, name: messages.dashboardTitle.defaultMessage });
        expect(title).toHaveClass('dashboard-title');
      });
    });
  });
});
