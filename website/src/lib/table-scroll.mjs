// The docs' tables, wrapped after the build: every table in a docs page goes into a scroll container,
// so a table wider than the content column scrolls inside it instead of squeezing its columns until
// words break. The container is a named region. A script in the docs Header override makes it
// reachable by keyboard (tabindex 0) while it scrolls, and only then, since a region that does not
// scroll is not something to tab to. The name is the site's string for it in the page's
// language with the table's place on the page, so each name is unique. The styles are in
// src/styles/docs.css. The step runs on the built HTML, because the docs Markdown goes through
// Starlight's own processor and the site adds no Markdown plugin.

/** Escapes a string for an HTML attribute value. */
const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/**
 * Wraps each table of one built page.
 * @param {string} html The page.
 * @param {string} template The region name, with {n} for the table's number.
 */
export function wrapTables(html, template) {
  let n = 0;
  return html
    .replace(/<table\b/g, () => {
      n++;
      return `<div class="table-scroll" role="region" aria-label="${attr(template.replace('{n}', String(n)))}"><table`;
    })
    .replace(/<\/table>/g, '</table></div>');
}
