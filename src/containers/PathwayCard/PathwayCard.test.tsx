import { render, screen } from '@testing-library/react';
import { IntlProvider } from '@openedx/frontend-base';

import { CategoryBadge } from '@src/components/CategoryBadge';
import { useIsCollapsed } from '@src/containers/CourseCard/hooks';
import { PathwayData } from '@src/data/services/lms/types';
import { PathwayCard } from '.';

jest.mock('@src/containers/CourseCard/hooks', () => ({
  useIsCollapsed: jest.fn(() => false),
}));

jest.mock('@src/components/CategoryBadge', () => ({
  CategoryBadge: jest.fn(() => <div>CategoryBadge</div>),
}));

const defaultPathway: PathwayData = {
  pathway: {
    id: 'pathway-1',
    content: { displayName: 'Test Pathway' },
    itemCount: 6,
    category: 'tutorial',
    categoryLabel: 'Tutorial',
    categoryLabelPlural: 'Tutorials',
    categoryBackgroundColor: '#FCE4F3',
    categoryTextColor: '#9B1766',
  },
  progress: {
    completedItemCount: 2,
  },
  provider: {
    name: 'Test Provider',
  },
};

const renderComponent = (pathway: PathwayData = defaultPathway) => render(
  <IntlProvider locale="en"><PathwayCard pathway={pathway} /></IntlProvider>,
);

describe('PathwayCard', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders pathway title and provider name', () => {
    renderComponent();
    expect(screen.getByText('Test Pathway')).toBeInTheDocument();
    expect(screen.getByText('Test Provider')).toBeInTheDocument();
  });

  it('renders the pathway title as a level 4 heading, below its category heading', () => {
    renderComponent();
    const heading = screen.getByRole('heading', { level: 4, name: 'Test Pathway' });
    expect(heading).toHaveClass('h3');
  });

  it('renders progress with completed and total item count', () => {
    renderComponent();
    expect(screen.getByText('2/6 complete')).toBeInTheDocument();
  });

  it('defaults completed count to 0 when there is no progress', () => {
    renderComponent({ ...defaultPathway, progress: undefined });
    expect(screen.getByText('0/6 complete')).toBeInTheDocument();
  });

  it('does not render provider name when there is no provider', () => {
    renderComponent({ ...defaultPathway, provider: undefined });
    expect(screen.getByText('Test Pathway')).toBeInTheDocument();
    expect(screen.queryByText('Test Provider')).not.toBeInTheDocument();
  });

  it('renders CategoryBadge with the category props', () => {
    renderComponent();
    expect(screen.getByText('CategoryBadge')).toBeInTheDocument();
    expect(CategoryBadge).toHaveBeenCalledWith(
      {
        categoryLabel: 'Tutorial',
        categoryBackgroundColor: '#FCE4F3',
        categoryTextColor: '#9B1766',
      },
      expect.anything(),
    );
  });

  it('uses a horizontal card on wide viewports', () => {
    const { container } = renderComponent();
    expect(container.querySelector('.pgn__card')).toHaveClass('horizontal');
  });

  it('uses a vertical card on narrow viewports', () => {
    (useIsCollapsed as jest.Mock).mockReturnValue(true);
    const { container } = renderComponent();
    expect(container.querySelector('.pgn__card')).not.toHaveClass('horizontal');
  });
});
