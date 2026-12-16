import { useState } from 'react';
import classNames from 'classnames';
import {
  Badge, Button, ModalPopup, useToggle,
} from '@openedx/paragon';
import { ArrowDropDown } from '@openedx/paragon/icons';

import type { InfoStripItem } from './types';

export interface MoreItemsPopoverProps {
  items: InfoStripItem[];
  // Accessible label of the trigger
  label: string;
}

export const MoreItemsPopover = ({ items, label }: MoreItemsPopoverProps) => {
  const [isOpen, open, close] = useToggle(false);
  const [target, setTarget] = useState<HTMLButtonElement | null>(null);

  return (
    <>
      <span className="info-strip-more">
        <Button
          ref={setTarget}
          variant="tertiary"
          size="sm"
          iconAfter={ArrowDropDown}
          // Keeps the pressed look while the popup is open
          className={classNames('info-strip-trigger py-0 px-1', { active: isOpen })}
          aria-label={label}
          aria-expanded={isOpen}
          onClick={open}
        >
          <Badge pill variant="primary">{items.length}</Badge>
        </Button>
      </span>
      <ModalPopup
        positionRef={target}
        isOpen={isOpen}
        onClose={close}
        placement="bottom-end"
        // The strip hides its overflow, so the popup is rendered outside of it
        withPortal
      >
        <div className="bg-white px-4 py-3 rounded shadow x-small">
          <ul className="mb-0 pl-3">
            {items.map((item) => (
              <li key={item.id}>{item.label}</li>
            ))}
          </ul>
        </div>
      </ModalPopup>
    </>
  );
};
