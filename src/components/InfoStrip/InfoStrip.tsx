import type { ReactNode } from 'react';

import { MoreItemsPopover } from './MoreItemsPopover';
import { useVisibleItems } from './hooks';
import type { InfoStripItem } from './types';
import './InfoStrip.scss';

export interface InfoStripProps {
  // Content shown before the items
  label: ReactNode;
  items: InfoStripItem[];
  // Accessible label of the "+N" button, given the number of items that do not fit
  getMoreItemsLabel: (count: number) => string;
}

/**
 * A strip with a label followed by a row of items. The items that do not fit in one line go to
 * a "+N" popover.
 *
 * frontend-app-learning has a version of this component with the same API, added in
 * https://github.com/openedx/frontend-app-learning/pull/2159. The plan is to turn both into a
 * Paragon component that works in both places: https://github.com/openedx/paragon/issues/4607
 */
export const InfoStrip = ({ label, items, getMoreItemsLabel }: InfoStripProps) => {
  const {
    containerRef,
    measureRef,
    visibleItems,
    hiddenItems,
  } = useVisibleItems(items);

  return (
    <div className="info-strip d-flex align-items-center w-100 bg-dark-100 px-1.5 x-small">
      <div className="text-gray-500 flex-shrink-0 ml-2 mr-1">
        {label}
      </div>
      <div ref={containerRef} className="info-strip-container d-flex align-items-center py-1.5">
        {visibleItems.map((item) => (
          <span key={item.id} className="info-strip-label">{item.label}</span>
        ))}
        {hiddenItems.length > 0 && (
          <MoreItemsPopover items={hiddenItems} label={getMoreItemsLabel(hiddenItems.length)} />
        )}
        <div ref={measureRef} className="info-strip-measure d-flex align-items-center" aria-hidden>
          {items.map((item) => (
            <span key={item.id} className="info-strip-label">{item.label}</span>
          ))}
        </div>
      </div>
    </div>
  );
};
