import { defineMessages } from '@openedx/frontend-base';

const messages = defineMessages({
  confirmNowButton: {
    id: 'leanerDashboard.confirmEmailBanner',
    description: 'Button for sending confirm email and open modal',
    defaultMessage: 'Confirm Now',
  },
  confirmEmailTextReminderBanner: {
    id: 'leanerDashboard.confirmEmailTextReminderBanner',
    description: 'Text for reminding user to confirm email',
    defaultMessage: 'Remember to confirm your email so that you can keep learning! {confirmNowButton}.',
  },
  confirmEmailModalCloseButton: {
    id: 'leanerDashboard.confirmEmailModalCloseButton',
    description: 'Button that closes the confirm email modal',
    defaultMessage: 'Close',
  },
  confirmEmailModalHeader: {
    id: 'leanerDashboard.confirmEmailModalHeader',
    description: 'title for confirming email modal',
    defaultMessage: 'Confirm your email',
  },
  confirmEmailModalBody: {
    id: 'leanerDashboard.confirmEmailModalLinkHint',
    description: 'Text in the confirm email modal: confirm through the link in the email',
    defaultMessage: 'We\'ve sent you an email to verify your account. Please click the link in the email to confirm. If you can\'t find it, check your spam folder.',
  },
  confirmEmailImageAlt: {
    id: 'leanerDashboard.confirmEmailImageAlt',
    description: 'text alt confirm email image',
    defaultMessage: 'confirm email background',
  },
});

export default messages;
