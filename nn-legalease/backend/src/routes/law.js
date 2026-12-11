'use strict';
// Public Law Library: read-only, searchable view of the statutes and sections in the knowledge base
// (PPC, CrPC, CPC, PECA 2016, women and children protection laws and other special laws).
// It contains legal INFORMATION only, so it needs no login and exposes no personal data.
const express = require('express');
const { pool } = require('../db');
const { ah } = require('../middleware/auth');

const router = express.Router();
const ORDER = ['PPC', 'CRPC', 'CPC', 'PECA2016', 'PPWAVA2016', 'ARITA2021', 'ZAINAB2020', 'JJSA2018', 'WORKPLACE2010'];

// Natural order of a section reference: "Section 302", "Sections 1 to 5", "Section 337A", "Order XXI"
function sortKey(ref) {
  const m = /(\d+)\s*([A-Z]{0,2})/.exec(ref || '');
  return m ? [Number(m[1]), m[2] || ''] : [1e9, ref || ''];
}

router.get('/public/law', ah(async (req, res) => {
  const statute = typeof req.query.statute === 'string' && req.query.statute.trim() ? req.query.statute.trim().slice(0, 30) : null;
  const q = typeof req.query.q === 'string' && req.query.q.trim() ? req.query.q.trim().slice(0, 80) : null;

  const st = await pool.query(
    `SELECT s.short_code, s.name, s.year, COUNT(o.offence_id)::int AS sections
     FROM statutes s JOIN offences o ON o.statute_id = s.statute_id AND o.is_active
     GROUP BY s.statute_id ORDER BY s.name`);
  const statutes = st.rows.sort((a, b) => {
    const ia = ORDER.indexOf(a.short_code); const ib = ORDER.indexOf(b.short_code);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || a.name.localeCompare(b.name);
  });

  const r = await pool.query(
    `SELECT o.code, o.title_en, o.title_ur, o.section_ref, o.ingredients_text, s.short_code AS statute_code, s.name AS statute_name
     FROM offences o JOIN statutes s ON s.statute_id = o.statute_id
     WHERE o.is_active
       AND ($1::text IS NULL OR s.short_code = $1)
       AND ($2::text IS NULL OR o.title_en ILIKE '%' || $2 || '%' OR o.title_ur ILIKE '%' || $2 || '%'
            OR o.section_ref ILIKE '%' || $2 || '%' OR o.ingredients_text ILIKE '%' || $2 || '%')
     LIMIT 600`, [statute, q]);
  const rank = (c) => { const i = ORDER.indexOf(c); return i < 0 ? 99 : i; };
  const rows = r.rows.sort((a, b) => {
    if (a.statute_code !== b.statute_code) return rank(a.statute_code) - rank(b.statute_code) || a.statute_code.localeCompare(b.statute_code);
    const [na, sa] = sortKey(a.section_ref); const [nb, sb] = sortKey(b.section_ref);
    return na - nb || String(sa).localeCompare(String(sb)) || a.title_en.localeCompare(b.title_en);
  });
  res.json({ statutes, total: rows.length, rows });
}));

module.exports = router;
