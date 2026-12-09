import { useEffect } from 'react';

const SITE_NAME = 'UCP Rawalpindi';

/**
 * Sets the browser tab title for the current page.
 * Restores the default title when the page unmounts.
 */
export function useDocumentTitle(title) {
  useEffect(() => {
    const previous = document.title;
    document.title = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} — Punjab College Campus`;
    return () => {
      document.title = previous;
    };
  }, [title]);
}

export default useDocumentTitle;
