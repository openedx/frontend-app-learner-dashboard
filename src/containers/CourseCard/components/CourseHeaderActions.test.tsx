import { render, screen } from '@testing-library/react';
import { IntlProvider } from '@openedx/frontend-base';

import { useCourseData } from '@src/hooks';
import messages from '@src/containers/CourseCard/messages';
import { CourseHeaderActions } from './CourseHeaderActions';

jest.mock('./CourseCardMenu', () => jest.fn(() => <div>CourseCardMenu</div>));

jest.mock('@src/hooks', () => ({
  useCourseData: jest.fn(),
}));

const mockUseCourseData = useCourseData as jest.Mock;

const renderComponent = () => render(
  <IntlProvider locale="en"><CourseHeaderActions cardId="test-card-id" /></IntlProvider>,
);

describe('CourseHeaderActions', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseCourseData.mockReturnValue({
      course: {
        courseName: 'Test Course',
        categoryBackgroundColor: '#E1DDDB',
        categoryTextColor: '#1B2C21',
      },
    });
  });

  it('renders the course badge and the course card menu', () => {
    renderComponent();
    expect(screen.getByText(messages.courseBadge.defaultMessage)).toBeInTheDocument();
    expect(screen.getByText('CourseCardMenu')).toBeInTheDocument();
  });

  it('colors the course badge with the category colors of the course', () => {
    renderComponent();
    expect(mockUseCourseData).toHaveBeenCalledWith('test-card-id');
    expect(screen.getByText(messages.courseBadge.defaultMessage)).toHaveStyle({
      backgroundColor: '#E1DDDB',
      color: '#1B2C21',
    });
  });
});
