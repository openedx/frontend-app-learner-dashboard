import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { IntlProvider } from '@openedx/frontend-base';

import { PathwayData } from '@src/data/services/lms/types';
import { MorePathwaysPopover } from './MorePathwaysPopover';

const machineLearning: PathwayData = {
  pathway: {
    id: 'pathway-1',
    content: { displayName: 'Introduction to Machine Learning' },
    itemCount: 12,
    category: 'tutorial',
    categoryLabel: 'Tutorial',
    categoryLabelPlural: 'Tutorials',
    categoryBackgroundColor: '#FCE4F3',
    categoryTextColor: '#9B1766',
  },
};

const dataEngineering: PathwayData = {
  pathway: {
    id: 'pathway-2',
    content: { displayName: 'Data Engineering Fundamentals' },
    itemCount: 6,
    category: 'bootcamp',
    categoryLabel: 'Bootcamp',
    categoryLabelPlural: 'Bootcamps',
    categoryBackgroundColor: '#DCEBF7',
    categoryTextColor: '#00486F',
  },
};

const renderComponent = () => render(
  <IntlProvider locale="en">
    <MorePathwaysPopover pathways={[machineLearning, dataEngineering]} />
  </IntlProvider>,
);

describe('MorePathwaysPopover', () => {
  it('renders the trigger with the number of pathways and an accessible label', () => {
    renderComponent();
    const trigger = screen.getByRole('button', { name: 'Show 2 more pathways' });
    expect(trigger).toHaveTextContent('2');
  });

  it('shows the pathways only when the trigger is clicked', async () => {
    const user = userEvent.setup();
    renderComponent();
    expect(screen.queryByText('Introduction to Machine Learning')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Show 2 more pathways' }));
    expect(screen.getByText('Introduction to Machine Learning')).toBeInTheDocument();
    expect(screen.getByText('Data Engineering Fundamentals')).toBeInTheDocument();
  });

  it('colors each pathway with its category text color', async () => {
    const user = userEvent.setup();
    renderComponent();
    await user.click(screen.getByRole('button', { name: 'Show 2 more pathways' }));
    expect(screen.getByText('Introduction to Machine Learning')).toHaveStyle({ color: '#9B1766' });
    expect(screen.getByText('Data Engineering Fundamentals')).toHaveStyle({ color: '#00486F' });
  });
});
