import { defineMessages } from '@openedx/frontend-base';

const messages = defineMessages({
  dashboardTitle: {
    id: 'dashboard.title',
    defaultMessage: 'My Learning',
    description: 'Title of the dashboard',
  },
  dashboardErrorTitle: {
    id: 'dashboard.error.title',
    defaultMessage: "We couldn't load your courses",
    description: 'Title of the error shown when the dashboard fails to load',
  },
  dashboardErrorMessage: {
    id: 'dashboard.error.message',
    defaultMessage: 'Something went wrong while loading your dashboard. Please check your connection and try again.',
    description: 'Message shown when the dashboard fails to load',
  },
  dashboardErrorRetry: {
    id: 'dashboard.error.retry',
    defaultMessage: 'Try again',
    description: 'Button to retry loading the dashboard after an error',
  },
});

export default messages;
