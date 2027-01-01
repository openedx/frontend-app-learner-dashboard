import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { IntlProvider } from '@openedx/frontend-base';

import AccountActivationBanner from './index';
import messages from './messages';

const renderBanner = () => render(
  <IntlProvider locale="en">
    <AccountActivationBanner />
  </IntlProvider>,
);

describe('AccountActivationBanner', () => {
  beforeEach(() => {
    window.history.replaceState({}, '', '/dashboard');
  });

  it('shows a danger alert and strips the parameter when status is "error"', () => {
    window.history.replaceState({}, '', '/dashboard?account_activation_status=error');
    renderBanner();

    const alert = screen.getByRole('alert');
    expect(alert).toHaveClass('alert-danger');
    expect(alert).toHaveTextContent(messages.accountActivationError.defaultMessage);
    expect(window.location.search).toBe('');
  });

  it('shows a success alert when status is "success"', () => {
    window.history.replaceState({}, '', '/dashboard?account_activation_status=success');
    renderBanner();

    const alert = screen.getByRole('alert');
    expect(alert).toHaveClass('alert-success');
    expect(alert).toHaveTextContent(messages.accountActivationSuccess.defaultMessage);
  });

  it('shows an info alert when status is "info"', () => {
    window.history.replaceState({}, '', '/dashboard?account_activation_status=info');
    renderBanner();

    const alert = screen.getByRole('alert');
    expect(alert).toHaveClass('alert-info');
    expect(alert).toHaveTextContent(messages.accountActivationInfo.defaultMessage);
  });

  it.each([
    ['no param', '/dashboard'],
    ['unknown value', '/dashboard?account_activation_status=bogus'],
    ['wrong case', '/dashboard?account_activation_status=ERROR'],
    ['reflected markup', '/dashboard?account_activation_status=error%3Cscript%3E'],
  ])('renders nothing and leaves URL untouched for %s', (_label, url) => {
    window.history.replaceState({}, '', url);
    const { container } = renderBanner();

    expect(container).toBeEmptyDOMElement();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(`${window.location.pathname}${window.location.search}${window.location.hash}`).toBe(url);
  });

  it('preserves other query params and hash when stripping account_activation_status', () => {
    window.history.replaceState({}, '', '/dashboard?foo=bar&account_activation_status=error#section');
    renderBanner();

    expect(screen.getByRole('alert')).toHaveClass('alert-danger');
    expect(window.location.search).toBe('?foo=bar');
    expect(window.location.hash).toBe('#section');
  });

  it('uses the first value when account_activation_status is repeated', () => {
    window.history.replaceState(
      {},
      '',
      '/dashboard?account_activation_status=error&account_activation_status=success',
    );
    renderBanner();

    expect(screen.getByRole('alert')).toHaveClass('alert-danger');
    expect(window.location.search).toBe('');
  });

  it('hides the alert when dismissed', async () => {
    const user = userEvent.setup();
    window.history.replaceState({}, '', '/dashboard?account_activation_status=error');
    renderBanner();

    expect(screen.getByRole('alert')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: messages.dismissAlert.defaultMessage }));
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});
