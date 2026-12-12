import { useMemo } from 'react';
import type { MockMenuItems } from '../mock/menuItems';

export interface ProjectOption {
  key: string;
  label: string;
}

const projectKeywords: Record<string, string[]> = {
  'apartment-hunt': ['apartment'],
  'stitch-pattern-lab': ['stich', 'stitch'],
  travel: ['travel'],
};

const getProjectOptions = (items: MockMenuItems): ProjectOption[] => {
  const projectSection = items.find(
    (item) => item !== null && 'key' in item && item.key === 'projects',
  );

  if (!projectSection || !('children' in projectSection)) {
    return [];
  }

  return (projectSection.children ?? []).flatMap((item) => {
    if (
      !item ||
      !('key' in item) ||
      typeof item.key !== 'string' ||
      !('label' in item) ||
      typeof item.label !== 'string'
    ) {
      return [];
    }

    return [{ key: item.key, label: item.label }];
  });
};

const useProjectSearch = (
  query: string,
  items: MockMenuItems,
): ProjectOption[] =>
  useMemo(() => {
    const normalizedQuery = query.toLowerCase();
    const matchingKeys = new Set(
      Object.entries(projectKeywords)
        .filter(([, keywords]) =>
          keywords.some((keyword) => normalizedQuery.includes(keyword)),
        )
        .map(([key]) => key),
    );

    return getProjectOptions(items).filter((project) => {
      if (matchingKeys.has(project.key)) {
        return true;
      }

      return normalizedQuery.includes(project.label.toLowerCase());
    });
  }, [items, query]);

export default useProjectSearch;
