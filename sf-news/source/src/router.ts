import { useEffect, useState } from 'react';
import { getArticle } from './data/articles';

/**
 * Простой роутер на хэше: #article-<id>, #author, #district-<id>, пусто — главная.
 * Работает на любом статическом хостинге без настройки сервера.
 */
export type Route =
  | { name: 'home' }
  | { name: 'article'; id: string }
  | { name: 'author' }
  | { name: 'notfound' };

const parse = (): Route => {
  const h = decodeURIComponent(window.location.hash.replace(/^#/, ''));
  if (!h || h === 'top' || h.startsWith('section-') || h.startsWith('district-')) return { name: 'home' };
  if (h === 'author') return { name: 'author' };
  if (h.startsWith('article-')) {
    const id = h.slice(8);
    return getArticle(id) ? { name: 'article', id } : { name: 'notfound' };
  }
  return { name: 'notfound' };
};

export const navigate = (hash: string) => {
  if (window.location.hash === hash || (hash === '' && !window.location.hash)) {
    window.scrollTo({ top: 0 });
    return;
  }
  window.location.hash = hash;
};

export const articleHref = (id: string) => `#article-${id}`;

export function useRoute() {
  const [route, setRoute] = useState<Route>(parse);
  useEffect(() => {
    const on = () => {
      setRoute(parse());
    };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}
