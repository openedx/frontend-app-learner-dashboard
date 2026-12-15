import { fireEvent, render, screen } from '@testing-library/react';
import { IntlProvider } from '@openedx/frontend-base';

import useConfirmEmailBannerData from './hooks';
import ConfirmEmailBanner from '.';
import messages from './messages';

jest.mock('./hooks', () => ({
  __esModule: true,
  default: jest.fn(),
}));

const hookProps = {
  isNeeded: true,
  showPageBanner: false,
  showConfirmModal: true,
  closePageBanner: jest.fn().mockName('hooks.closePageBanner'),
  closeConfirmModal: jest.fn().mockName('hooks.closeConfirmModal'),
  openConfirmModalButtonClick: jest.fn().mockName('hooks.openConfirmModalButtonClick'),
  userConfirmEmailButtonClick: jest.fn().mockName('hooks.userConfirmEmailButtonClick'),
};

describe('ConfirmEmailBanner', () => {
  describe('confirm email modal', () => {
    beforeEach(() => {
      jest.clearAllMocks();
      useConfirmEmailBannerData.mockReturnValue(hookProps);
      render(<IntlProvider locale="en"><ConfirmEmailBanner /></IntlProvider>);
    });

    it('tells the learner to confirm through the link in the email', () => {
      expect(screen.getByText(messages.confirmEmailModalBody.defaultMessage)).toBeInTheDocument();
      expect(screen.queryByText(/red button/i)).not.toBeInTheDocument();
    });

    it('closes with a Close button instead of claiming the email is confirmed', () => {
      expect(screen.queryByRole('button', { name: /confirmed my email/i })).not.toBeInTheDocument();
      fireEvent.click(screen.getByRole('button', { name: messages.confirmEmailModalCloseButton.defaultMessage }));
      expect(hookProps.userConfirmEmailButtonClick).toHaveBeenCalled();
    });
  });
});
