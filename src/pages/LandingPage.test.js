import React from 'react';
import ReactDOM from 'react-dom';
import { act, Simulate } from 'react-dom/test-utils';
import LandingPage from './LandingPage';
import { menuItems } from '../mock/menuItems';

let container;
let onCreateChat;

const typeMessage = (value) => {
  const input = container.querySelector('textarea[aria-label="Message Tidy AI"]');
  act(() => {
    Simulate.change(input, { target: { value } });
  });
};

const finishSearch = () => {
  act(() => {
    jest.advanceTimersByTime(3000);
  });
};

const selectRadio = (value) => {
  const radio = container.querySelector(`input[type="radio"][value="${value}"]`);
  expect(radio).not.toBeNull();
  act(() => {
    radio.click();
  });
};

const expectSelected = (value) => {
  const radio = container.querySelector(`input[type="radio"][value="${value}"]`);
  expect(radio).not.toBeNull();
  expect(radio.checked).toBe(true);
};

beforeEach(() => {
  jest.useFakeTimers();
  container = document.createElement('div');
  document.body.appendChild(container);
  onCreateChat = jest.fn();
  act(() => {
    ReactDOM.render(<LandingPage items={menuItems} onCreateChat={onCreateChat} />, container);
  });
  const toggle = Array.from(container.querySelectorAll('button')).find(
    (button) => button.textContent.includes('Keep it tidy'),
  );
  act(() => {
    toggle.click();
  });
});

afterEach(() => {
  act(() => {
    ReactDOM.unmountComponentAtNode(container);
  });
  container.remove();
  jest.useRealTimers();
});

test('keeps a selected matching project and falls back when it stops matching', () => {
  typeMessage('travel apartment stitch');
  finishSearch();
  expectSelected('apartment-hunt');
  selectRadio('travel');

  typeMessage('travel apartment stitch ideas');
  expect(container.querySelector('button[aria-label="Send message"]').disabled).toBe(true);
  finishSearch();
  expectSelected('travel');
  act(() => {
    container.querySelector('button[aria-label="Send message"]').click();
  });
  expect(onCreateChat).toHaveBeenCalledWith(
    'travel apartment stitch ideas',
    { destination: 'projects', projectKey: 'travel' },
  );

  typeMessage('apartment stitch ideas');
  finishSearch();
  expectSelected('apartment-hunt');

  typeMessage('ideas');
  finishSearch();
  expectSelected('other-conversations');

  typeMessage('travel ideas');
  finishSearch();
  expectSelected('travel');
});

test.each(['temporary-chats', 'other-conversations'])(
  'keeps the explicitly selected %s destination while searching',
  (destination) => {
    typeMessage('travel');
    finishSearch();
    selectRadio(destination);
    typeMessage('travel apartment');
    finishSearch();
    expectSelected(destination);
  },
);

test('keeps a new project selection while searching', () => {
  typeMessage('travel');
  finishSearch();
  const input = container.querySelector('input[aria-label="New project name"]');
  act(() => {
    Simulate.change(input, { target: { value: 'My project' } });
  });
  typeMessage('travel apartment');
  finishSearch();
  expectSelected('new-project');
  act(() => {
    container.querySelector('button[aria-label="Send message"]').click();
  });
  expect(onCreateChat).toHaveBeenCalledWith(
    'travel apartment',
    { destination: 'projects', newProjectName: 'My project' },
  );
});
