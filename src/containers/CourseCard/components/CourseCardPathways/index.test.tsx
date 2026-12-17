import { render, screen } from '@testing-library/react';
import { IntlProvider } from '@openedx/frontend-base';

import { InfoStrip } from '@src/components/InfoStrip/InfoStrip';
import { PathwayData } from '@src/data/services/lms/types';
import { useCoursePathways } from '@src/hooks/usePathwayData';
import { CourseCardPathways } from '.';

jest.mock('@src/hooks/usePathwayData', () => ({
  useCoursePathways: jest.fn(),
}));

jest.mock('@src/components/InfoStrip/InfoStrip', () => ({
  InfoStrip: jest.fn(() => <div>InfoStrip</div>),
}));

const mockUseCoursePathways = useCoursePathways as jest.MockedFunction<typeof useCoursePathways>;
const mockInfoStrip = InfoStrip as jest.MockedFunction<typeof InfoStrip>;

const buildPathway = (id: string, displayName: string, categoryTextColor: string): PathwayData => ({
  pathway: {
    id,
    content: { displayName },
    itemCount: 3,
    category: 'tutorial',
    categoryLabel: 'Tutorial',
    categoryLabelPlural: 'Tutorials',
    categoryBackgroundColor: '#FCE4F3',
    categoryTextColor,
  },
});

const pathways = [
  buildPathway('pathway-1', 'Data Engineering Fundamentals', '#00486F'),
  buildPathway('pathway-2', 'Introduction to Machine Learning', '#9B1766'),
];

const renderComponent = () => render(
  <IntlProvider locale="en">
    <CourseCardPathways cardId="card-1" />
  </IntlProvider>,
);

const getProps = () => mockInfoStrip.mock.calls[0][0];

describe('CourseCardPathways', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseCoursePathways.mockReturnValue(pathways);
  });

  it('gets the pathways of the card course', () => {
    renderComponent();
    expect(mockUseCoursePathways).toHaveBeenCalledWith('card-1');
  });

  it('renders nothing when the course has no pathways', () => {
    mockUseCoursePathways.mockReturnValue([]);
    const { container } = renderComponent();
    expect(container).toBeEmptyDOMElement();
    expect(mockInfoStrip).not.toHaveBeenCalled();
  });

  it('renders the strip with the "Included in" label', () => {
    renderComponent();
    expect(screen.getByText('InfoStrip')).toBeInTheDocument();
    render(<IntlProvider locale="en">{getProps().label}</IntlProvider>);
    expect(screen.getByText('Included in')).toBeInTheDocument();
  });

  it('passes one item per pathway, colored with its category text color', () => {
    renderComponent();
    const { items } = getProps();
    expect(items.map(({ id }) => id)).toEqual(['pathway-1', 'pathway-2']);

    render(<>{items.map(({ id, label }) => <div key={id}>{label}</div>)}</>);
    expect(screen.getByText('Data Engineering Fundamentals')).toHaveStyle({ color: '#00486F' });
    expect(screen.getByText('Introduction to Machine Learning')).toHaveStyle({ color: '#9B1766' });
  });

  it('builds the accessible label of the "+N" trigger', () => {
    renderComponent();
    const { getMoreItemsLabel } = getProps();
    expect(getMoreItemsLabel(1)).toBe('Show 1 more pathway');
    expect(getMoreItemsLabel(3)).toBe('Show 3 more pathways');
  });
});
