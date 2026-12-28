import { readFileSync, existsSync } from 'node:fs';

const root = new URL('../public/', import.meta.url);

export const publicPath = (name) => new URL(name, root);
export const exists = (name) => existsSync(publicPath(name));
export const html = () => readFileSync(publicPath('index.html'), 'utf8');
export const css = () => readFileSync(publicPath('style.css'), 'utf8');

export function links(source = html()) {
  return [...source.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)].map(([, attrs, text]) => ({
    href: (attrs.match(/href="([^"]*)"/) || [])[1],
    text: text.replace(/<[^>]+>/g, '').trim(),
    attrs,
  }));
}

// Inner HTML of the element with the given id (first match, naive but enough for our hand-written page).
export function section(id, source = html()) {
  const m = source.match(new RegExp(`<(\\w+)[^>]*id="${id}"[^>]*>([\\s\\S]*?)</\\1>`));
  return m ? m[2] : '';
}
