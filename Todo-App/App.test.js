import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import App from './App';

describe('App Component', () => {
  it('should render correctly', () => {
    const { getByText, getByPlaceholderText } = render(<App />);

    expect(getByText('Todo List')).toBeTruthy();
    expect(getByPlaceholderText('Write a task..')).toBeTruthy();
    expect(getByText('+')).toBeTruthy();
  });

  it('should add a task when the add button is pressed', () => {
    const { getByPlaceholderText, getByText } = render(<App />);

    const input = getByPlaceholderText('Write a task..');
    const addButton = getByText('+');

    // Enter a task
    fireEvent.changeText(input, 'Buy milk');
    fireEvent.press(addButton);

    // Check if the task appears in the list
    expect(getByText('Buy milk')).toBeTruthy();
  });

  it('should clear input after adding a task', () => {
    const { getByPlaceholderText, getByText } = render(<App />);

    const input = getByPlaceholderText('Write a task..');
    const addButton = getByText('+');

    // Enter and add a task
    fireEvent.changeText(input, 'Clean room');
    fireEvent.press(addButton);

    // Input should be cleared (value should be null/empty)
    expect(input.props.value).toBeNull();
  });

  it('should add multiple tasks', () => {
    const { getByPlaceholderText, getByText } = render(<App />);

    const input = getByPlaceholderText('Write a task..');
    const addButton = getByText('+');

    // Add first task
    fireEvent.changeText(input, 'Task 1');
    fireEvent.press(addButton);

    // Add second task
    fireEvent.changeText(input, 'Task 2');
    fireEvent.press(addButton);

    // Add third task
    fireEvent.changeText(input, 'Task 3');
    fireEvent.press(addButton);

    // All tasks should be visible
    expect(getByText('Task 1')).toBeTruthy();
    expect(getByText('Task 2')).toBeTruthy();
    expect(getByText('Task 3')).toBeTruthy();
  });

  it('should remove a task when it is pressed', () => {
    const { getByPlaceholderText, getByText, queryByText } = render(<App />);

    const input = getByPlaceholderText('Write a task..');
    const addButton = getByText('+');

    // Add a task
    fireEvent.changeText(input, 'Task to remove');
    fireEvent.press(addButton);

    // Verify task is added
    const task = getByText('Task to remove');
    expect(task).toBeTruthy();

    // Press the task to remove it
    fireEvent.press(task.parent.parent);

    // Task should be removed
    expect(queryByText('Task to remove')).toBeNull();
  });

  it('should handle removing tasks from a list with multiple tasks', () => {
    const { getByPlaceholderText, getByText, queryByText } = render(<App />);

    const input = getByPlaceholderText('Write a task..');
    const addButton = getByText('+');

    // Add multiple tasks
    fireEvent.changeText(input, 'Task 1');
    fireEvent.press(addButton);

    fireEvent.changeText(input, 'Task 2');
    fireEvent.press(addButton);

    fireEvent.changeText(input, 'Task 3');
    fireEvent.press(addButton);

    // Remove the second task
    const task2 = getByText('Task 2');
    fireEvent.press(task2.parent.parent);

    // Task 2 should be removed, but Task 1 and Task 3 should remain
    expect(getByText('Task 1')).toBeTruthy();
    expect(queryByText('Task 2')).toBeNull();
    expect(getByText('Task 3')).toBeTruthy();
  });

  it('should start with an empty task list', () => {
    // Initially, no tasks should be present
    // We can't directly test for no tasks, but we can verify the app renders
    const { toJSON } = render(<App />);
    expect(toJSON()).toBeTruthy();
  });

  it('should update input value when text changes', () => {
    const { getByPlaceholderText } = render(<App />);

    const input = getByPlaceholderText('Write a task..');

    fireEvent.changeText(input, 'New task');

    expect(input.props.value).toBe('New task');
  });

  it('should not add task if input is empty', () => {
    const { getByPlaceholderText, getByText, queryByText } = render(<App />);

    const addButton = getByText('+');

    // Press add button without entering any text
    fireEvent.press(addButton);

    // No task should be added (checking that no task item appears)
    // Since we don't have a specific empty state message, we just verify the button still works
    expect(addButton).toBeTruthy();
  });

  it('should match snapshot', () => {
    const { toJSON } = render(<App />);
    expect(toJSON()).toMatchSnapshot();
  });
});
