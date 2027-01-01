import { defineMessages } from '@openedx/frontend-base';

const messages = defineMessages({
  accountActivationSuccess: {
    id: 'learnerDashboard.accountActivationBanner.success',
    description: 'Alert message shown when the learner account has been activated successfully',
    defaultMessage: 'Your account has been activated.',
  },
  accountActivationInfo: {
    id: 'learnerDashboard.accountActivationBanner.info',
    description: 'Alert message shown when the learner account was already activated',
    defaultMessage: 'Your account is already activated.',
  },
  accountActivationError: {
    id: 'learnerDashboard.accountActivationBanner.error',
    description: 'Alert message shown when account activation fails',
    defaultMessage: 'Your account could not be activated. Something went wrong, please contact support to resolve this issue.',
  },
  dismissAlert: {
    id: 'learnerDashboard.accountActivationBanner.dismiss',
    description: 'Accessible label for the button that dismisses the account activation status alert',
    defaultMessage: 'Dismiss alert',
  },
});

export default messages;
