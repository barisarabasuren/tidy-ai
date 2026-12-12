import type { MockMenuItems } from '../mock/menuItems';
import type { TidyCardSelection } from '../components/TidyCard/TidyCard';
import { CHAT_ID_PARAM } from './handleMenuSelect';

const NEW_CHAT_LABEL = 'New conversation';

type MockMenuItem = Exclude<MockMenuItems[number], null>;

interface HandleCreateChatOptions {
  sidebarItems: MockMenuItems;
  setSidebarItems: (items: MockMenuItems) => void;
  setLocationSearch: (search: string) => void;
}

const collectMenuKeys = (items: MockMenuItems): Set<string> => {
  const keys = new Set<string>();

  const collect = (entries: MockMenuItems) => {
    entries.forEach((item) => {
      if (!item) {
        return;
      }

      if ('key' in item && item.key !== undefined) {
        keys.add(String(item.key));
      }

      if ('children' in item && item.children) {
        collect(item.children);
      }
    });
  };

  collect(items);
  return keys;
};

const appendMenuItem = (
  items: MockMenuItems,
  parentKey: string,
  newItem: MockMenuItem,
): MockMenuItems => {
  let parentFound = false;

  const append = (entries: MockMenuItems): MockMenuItems =>
    entries.map((item) => {
      if (!item) {
        return item;
      }

      if (
        'key' in item &&
        item.key === parentKey &&
        'children' in item
      ) {
        parentFound = true;
        return {
          ...item,
          children: [...(item.children ?? []), newItem],
        };
      }

      if ('children' in item && item.children) {
        return { ...item, children: append(item.children) };
      }

      return item;
    });

  const nextItems = append(items);
  if (!parentFound) {
    throw new Error(`Could not find menu destination "${parentKey}".`);
  }

  return nextItems;
};

const createChatKey = (items: MockMenuItems): string => {
  const keys = collectMenuKeys(items);
  let key = '';

  do {
    key = String(Math.floor(10_000_000 + Math.random() * 90_000_000));
  } while (keys.has(key));

  return key;
};

const createProjectKey = (name: string, items: MockMenuItems): string => {
  const keys = collectMenuKeys(items);
  const baseKey =
    name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'project';
  let key = baseKey;
  let suffix = 2;

  while (keys.has(key)) {
    key = `${baseKey}-${suffix}`;
    suffix += 1;
  }

  return key;
};

export const handleCreateChat = (
  selection: TidyCardSelection | null,
  {
    sidebarItems,
    setSidebarItems,
    setLocationSearch,
  }: HandleCreateChatOptions,
): void => {
  const chatKey = createChatKey(sidebarItems);
  const newChat: MockMenuItem = {
    key: chatKey,
    label: NEW_CHAT_LABEL,
  };
  let nextItems: MockMenuItems;

  if (!selection || selection.destination === 'other-conversations') {
    nextItems = appendMenuItem(
      sidebarItems,
      'other-conversations',
      newChat,
    );
  } else if (selection.destination === 'one-week-stands') {
    nextItems = appendMenuItem(sidebarItems, 'one-week-stands', newChat);
  } else if (selection.projectKey) {
    nextItems = appendMenuItem(
      sidebarItems,
      selection.projectKey,
      newChat,
    );
  } else if (selection.newProjectName?.trim()) {
    const projectName = selection.newProjectName.trim();
    const projectKey = createProjectKey(projectName, sidebarItems);
    const newProject: MockMenuItem = {
      key: projectKey,
      label: projectName,
      children: [newChat],
    };
    nextItems = appendMenuItem(sidebarItems, 'projects', newProject);
  } else {
    throw new Error('Select a project or enter a new project name.');
  }

  setSidebarItems(nextItems);

  const url = new URL(window.location.href);
  url.searchParams.set(CHAT_ID_PARAM, chatKey);
  const nextUrl = `${url.pathname}${url.search}${url.hash}`;
  window.history.pushState(null, '', nextUrl);
  setLocationSearch(url.search);
};
