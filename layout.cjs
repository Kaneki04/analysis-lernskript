const siteName = 'Mathe – Mein Lernskript';

const pages = {
  oral: {
    title: 'Mündliche Prüfung · 2. Semester',
    description: 'Lernskript für die mündliche Analysis-Wiederholungsprüfung im 2. Semester.',
  },
  semester: {
    title: 'Mathe 3. Semester',
    description: 'Statistik und Optimierung mit sieben vollständig gerechneten Klausuraufgaben und drei Übungsvarianten.',
  },
  formulas: {
    title: 'Formelsammlung · Analysis',
    description: 'Allgemeine Formeln für die mündliche Analysis-Prüfung im 2. Semester.',
  },
};

function pageTemplate(template, page) {
  const { title, description } = pages[page];
  const current = name => name === page ? ' aria-current="page"' : '';

  return template
    .replace('{{TITLE}}', title + ' | ' + siteName)
    .replace('{{DESCRIPTION}}', description)
    .replace('{{VIEW}}', page)
    .replace('{{ORAL_CURRENT}}', current('oral'))
    .replace('{{SEMESTER_CURRENT}}', current('semester'))
    .replace('{{FORMULAS_CURRENT}}', current('formulas'));
}

function shareMathGlyphs(html) {
  const glyphs = new Map();
  const compact = html.replace(/<path data-c="([A-Fa-f0-9]+)" d="([^"]+)"><\/path>/g, (_, code, outline) => {
    if (!glyphs.has(outline)) glyphs.set(outline, 'math-glyph-' + glyphs.size);
    return '<use data-c="' + code + '" href="#' + glyphs.get(outline) + '"></use>';
  });
  if (!glyphs.size) return compact;

  const paths = Array.from(glyphs, ([outline, id]) => '<path id="' + id + '" d="' + outline + '"/>');
  const definitions = '<svg aria-hidden="true" class="math-glyphs" width="0" height="0" xmlns="http://www.w3.org/2000/svg"><defs>' + paths.join('') + '</defs></svg>';
  return compact.replace(/<body\b[^>]*>/, body => body + definitions);
}

module.exports = { pageTemplate, shareMathGlyphs };
