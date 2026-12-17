import { render, screen } from '@testing-library/react';
import { IntlProvider } from '@openedx/frontend-base';

import CourseCard from '.';
import { CourseCardPathways } from './components/CourseCardPathways';
import hooks from './hooks';

jest.mock('./hooks', () => ({
  useIsCollapsed: jest.fn(),
}));

// The course badge in the card header takes its colors from the course data
jest.mock('@src/hooks', () => ({
  useCourseData: jest.fn(() => ({ course: {} })),
}));

const namesMockComponents = [
  'CourseCardBanners',
  'CourseCardImage',
  'CourseCardMenu',
  'CourseCardActions',
  'CourseCardDetails',
  'CourseCardTitle',
];

jest.mock('./components/CourseCardBanners', () => jest.fn(() => <div>CourseCardBanners</div>));
jest.mock('./components/CourseCardImage', () => jest.fn(() => <div>CourseCardImage</div>));
jest.mock('./components/CourseCardMenu', () => jest.fn(() => <div>CourseCardMenu</div>));
jest.mock('./components/CourseCardActions', () => jest.fn(() => <div>CourseCardActions</div>));
jest.mock('./components/CourseCardDetails', () => jest.fn(() => <div>CourseCardDetails</div>));
jest.mock('./components/CourseCardTitle', () => jest.fn(() => <div>CourseCardTitle</div>));
jest.mock('./components/CourseCardPathways', () => ({
  CourseCardPathways: jest.fn(() => <div>CourseCardPathways</div>),
}));

const cardId = 'test-card-id';

describe('CourseCard component', () => {
  it('collapsed', () => {
    hooks.useIsCollapsed.mockReturnValueOnce(true);
    render(<IntlProvider locale="en"><CourseCard cardId={cardId} /></IntlProvider>);
    const cardImage = screen.getByText('CourseCardImage');
    expect(cardImage.parentElement).not.toHaveClass('d-flex');
  });
  it('not collapsed', () => {
    hooks.useIsCollapsed.mockReturnValueOnce(false);
    render(<IntlProvider locale="en"><CourseCard cardId={cardId} /></IntlProvider>);
    const cardImage = screen.getByText('CourseCardImage');
    expect(cardImage.parentElement).toHaveClass('d-flex');
  });
  it('renders courseCard child components', () => {
    hooks.useIsCollapsed.mockReturnValueOnce(false);
    render(<IntlProvider locale="en"><CourseCard cardId={cardId} /></IntlProvider>);
    namesMockComponents.map((courseCardName) => {
      const courseCardComponent = screen.getByText(courseCardName);
      return expect(courseCardComponent).toBeInTheDocument();
    });
  });

  it('renders the course pathways', () => {
    hooks.useIsCollapsed.mockReturnValueOnce(false);
    render(<IntlProvider locale="en"><CourseCard cardId={cardId} /></IntlProvider>);
    expect(screen.getByText('CourseCardPathways')).toBeInTheDocument();
    expect(CourseCardPathways).toHaveBeenCalledWith({ cardId }, expect.anything());
  });
});
