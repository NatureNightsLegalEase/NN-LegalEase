'use strict';
// Turns the law reference tables (PPC, CrPC, CPC and the special laws) into knowledge-base rows
// shaped like the entries in ../data.js: { statute, code, title_en, title_ur, section_ref, ingredients_text }.
const ppc = require('./ppc');
const crpc = require('./crpc');
const cpc = require('./cpc');
const special = require('./special');

const clean = (s) => String(s).replace(/[^A-Za-z0-9]+/g, '_').replace(/^_|_$/g, '');

function sectionRef(ref, kind) {
  if (kind === 'CPC' && /^O\./.test(ref)) return 'Order ' + ref.slice(2).replace(/-/g, ' to ');
  if (ref === 'SCH-II') return 'Second Schedule';
  if (/^\d/.test(ref)) return (/[-]/.test(ref) ? 'Sections ' + ref.replace(/-/g, ' to ') : 'Section ' + ref);
  return ref;
}

function fromRows(statute, prefix, rows) {
  const out = [];
  let chapter = '';
  for (const r of rows) {
    if (r[0] === '#') { chapter = `${r[1]}, ${r[2]}`; continue; }
    const [ref, title, text, ur] = r;
    const body = /^\d/.test(ref) ? 'S' + clean(ref) : clean(ref);
    out.push({
      statute,
      code: `${prefix}_${body}`.slice(0, 40),
      title_en: title.slice(0, 200),
      title_ur: ur || null,
      section_ref: sectionRef(ref, statute === 'CPC' ? 'CPC' : '').slice(0, 60),
      ingredients_text: chapter ? `${chapter}. ${text}` : text,
    });
  }
  return out;
}

const statutes = [
  { short_code: 'CRPC', name: 'Code of Criminal Procedure, 1898', year: 1898 },
  { short_code: 'CPC', name: 'Code of Civil Procedure, 1908', year: 1908 },
  ...special.statutes,
];

const offences = [
  ...fromRows('PPC', 'PPC', ppc),
  ...fromRows('CRPC', 'CRPC', crpc),
  ...fromRows('CPC', 'CPC', cpc),
];
for (const [code, rows] of Object.entries(special.groups)) {
  const prefix = code === 'PECA2016' ? 'PECA' : code;
  for (const o of fromRows(code, prefix, rows)) {
    // PECA rows are numbered sections, written 'Section 4' etc.
    if (code === 'PECA2016') {
      const m = /^Sections? (\d+)/.exec(o.section_ref);
      if (m) o.code = `PECA_S${m[1]}`;
    }
    offences.push(o);
  }
}

module.exports = { statutes, offences };
