export const CHAT_ID_PARAM = 'chatId';

export const handleMenuSelect = (
  key: string,
  setLocationSearch: (search: string) => void,
): void => {
  const url = new URL(window.location.href);

  if (key === 'new-chat') {
    url.searchParams.delete(CHAT_ID_PARAM);
  } else if (/^\d+$/.test(key)) {
    url.searchParams.set(CHAT_ID_PARAM, key);
  } else {
    return;
  }

  const nextUrl = `${url.pathname}${url.search}${url.hash}`;
  const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;

  if (nextUrl !== currentUrl) {
    window.history.pushState(null, '', nextUrl);
  }

  setLocationSearch(url.search);
};
