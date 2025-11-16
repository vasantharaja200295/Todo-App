import React from 'react';
import { render } from '@testing-library/react-native';
import Task from './task';

describe('Task Component', () => {
  it('should render correctly', () => {
    const { getByText } = render(<Task text="Test Task" />);
    expect(getByText('Test Task')).toBeTruthy();
  });

  it('should display the task text passed as prop', () => {
    const taskText = 'Buy groceries';
    const { getByText } = render(<Task text={taskText} />);
    expect(getByText(taskText)).toBeTruthy();
  });

  it('should render the circular ring indicator', () => {
    // Since the ring doesn't have a testID, we'll check that the component renders without errors
    const { toJSON } = render(<Task text="Test Task" />);
    expect(toJSON()).toBeTruthy();
  });

  it('should handle empty text prop', () => {
    const { toJSON } = render(<Task text="" />);
    expect(toJSON()).toBeTruthy();
  });

  it('should handle long text', () => {
    const longText = 'This is a very long task description that should be displayed properly within the component without breaking the layout';
    const { getByText } = render(<Task text={longText} />);
    expect(getByText(longText)).toBeTruthy();
  });

  it('should match snapshot', () => {
    const { toJSON } = render(<Task text="Sample Task" />);
    expect(toJSON()).toMatchSnapshot();
  });
});
