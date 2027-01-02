import { useEffect, useState } from 'react';
import { useIntl } from '@openedx/frontend-base';
import { Alert } from '@openedx/paragon';
import { CheckCircle, Error, Info } from '@openedx/paragon/icons';

import messages from './messages';

type ActivationStatus = 'success' | 'info' | 'error';

const ACTIVATION_STATUS_PARAM = 'account_activation_status';

const VALID_STATUSES: ReadonlySet<string> = new Set<ActivationStatus>(['success', 'info', 'error']);

const STATUS_CONFIG: Record<ActivationStatus, {
  variant: 'success' | 'info' | 'danger';
  icon: typeof Info;
  message: typeof messages.accountActivationInfo;
}> = {
  success: {
    variant: 'success',
    icon: CheckCircle,
    message: messages.accountActivationSuccess,
  },
  info: {
    variant: 'info',
    icon: Info,
    message: messages.accountActivationInfo,
  },
  error: {
    variant: 'danger',
    icon: Error,
    message: messages.accountActivationError,
  },
};

function readActivationStatusFromUrl(): ActivationStatus | null {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get(ACTIVATION_STATUS_PARAM);
  if (raw !== null && VALID_STATUSES.has(raw)) {
    return raw as ActivationStatus;
  }
  return null;
}

export const AccountActivationBanner = () => {
  const { formatMessage } = useIntl();
  // Read synchronously on mount so React 18 StrictMode double-effects do not lose the status.
  const [status] = useState<ActivationStatus | null>(() => readActivationStatusFromUrl());
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (!status) {
      return;
    }
    const params = new URLSearchParams(window.location.search);
    if (!params.has(ACTIVATION_STATUS_PARAM)) {
      return;
    }
    params.delete(ACTIVATION_STATUS_PARAM);
    const search = params.toString();
    const nextUrl = `${window.location.pathname}${search ? `?${search}` : ''}${window.location.hash}`;
    window.history.replaceState(window.history.state, '', nextUrl);
  }, [status]);

  if (!status || dismissed) {
    return null;
  }

  const { variant, icon, message } = STATUS_CONFIG[status];

  return (
    <Alert
      variant={variant}
      icon={icon}
      dismissible
      closeLabel={formatMessage(messages.dismissAlert)}
      onClose={() => setDismissed(true)}
      className="mb-0"
    >
      {formatMessage(message)}
    </Alert>
  );
};

export default AccountActivationBanner;
