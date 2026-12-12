import type { MockMenuItems } from '../mock/menuItems';

export const getAncestorKeys = (
  items: MockMenuItems,
  targetKey: string,
  ancestors: string[] = [],
): string[] | null => {
  for (const item of items) {
    if (!item) {
      continue;
    }

    const key =
      'key' in item && item.key !== undefined ? String(item.key) : null;
    if (key === targetKey) {
      return ancestors;
    }

    if ('children' in item && item.children) {
      const foundAncestors = getAncestorKeys(
        item.children,
        targetKey,
        key ? [...ancestors, key] : ancestors,
      );
      if (foundAncestors) {
        return foundAncestors;
      }
    }
  }

  return null;
};
