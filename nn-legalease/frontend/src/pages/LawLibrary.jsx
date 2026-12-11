import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { useLang } from '../i18n.jsx';
import { Alert } from '../components/ui.jsx';

// Public, searchable library of the criminal law in the knowledge base: PPC, CrPC, CPC, PECA 2016,
// women and children protection laws and other special laws. Legal information only, not legal advice.
const PAGE = 40;

export default function LawLibrary() {
  const { L, lang } = useLang();
  const [statute, setStatute] = useState('PPC');
  const [text, setText] = useState('');
  const [q, setQ] = useState('');
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [shown, setShown] = useState(PAGE);
  const [open, setOpen] = useState(null);

  useEffect(() => {
    const t = setTimeout(() => setQ(text.trim()), 300); // wait for the person to stop typing
    return () => clearTimeout(t);
  }, [text]);

  useEffect(() => {
    let live = true;
    setError(''); setShown(PAGE); setOpen(null);
    const qs = new URLSearchParams();
    if (statute) qs.set('statute', statute);
    if (q) qs.set('q', q);
    api('/public/law?' + qs.toString()).then((d) => { if (live) setData(d); }).catch((e) => { if (live) setError(e.message); });
    return () => { live = false; };
  }, [statute, q]);

  const statutes = data ? data.statutes : [];
  const rows = data ? data.rows : [];
  const current = statutes.find((s) => s.short_code === statute);
  const title = (r) => (lang === 'ur' && r.title_ur ? r.title_ur : r.title_en);

  return (
    <div className="page container">
      <div className="page-head">
        <h1>{L('Law Library', 'قانونی لائبریری')}</h1>
      </div>
      <div className="gold-rule left" />
      <p className="muted">{L(
        'The criminal law of Pakistan in plain language: the Pakistan Penal Code (PPC), the Code of Criminal Procedure (CrPC), key provisions of the Code of Civil Procedure (CPC), cybercrime (PECA 2016) and the laws that protect women and children. Search by section number or by a word such as "bail", "FIR", "harassment" or "kidnapping".',
        'پاکستان کا فوجداری قانون سادہ زبان میں: مجموعہ تعزیرات پاکستان، ضابطہ فوجداری، ضابطہ دیوانی کی اہم دفعات، سائبر کرائم (پیکا 2016) اور خواتین اور بچوں کے تحفظ کے قوانین۔ دفعہ نمبر یا کسی لفظ (جیسے ضمانت، ایف آئی آر، ہراسانی، اغوا) سے تلاش کریں۔')}</p>

      <div className="chips" role="tablist" aria-label={L('Laws', 'قوانین')}>
        <button type="button" role="tab" aria-selected={!statute} className={'chip' + (!statute ? ' on' : '')} onClick={() => setStatute('')}>{L('All laws', 'تمام قوانین')}</button>
        {statutes.map((s) => (
          <button type="button" role="tab" aria-selected={statute === s.short_code} key={s.short_code} className={'chip' + (statute === s.short_code ? ' on' : '')} onClick={() => setStatute(s.short_code)}>
            {s.short_code.replace(/\d{4}$/, '')} <small>({s.sections})</small>
          </button>
        ))}
      </div>

      {current && <p className="muted small"><strong>{current.name}</strong></p>}

      <label>{L('Search', 'تلاش')}
        <input type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder={L('e.g. 302, bail, FIR, harassment', 'مثلاً 302، ضمانت، ایف آئی آر، ہراسانی')} />
      </label>

      <Alert>{error}</Alert>
      {!data && !error && <p>{L('Loading…', 'لوڈ ہو رہا ہے…')}</p>}
      {data && <p className="muted small">{L(`${rows.length} result(s)`, `${rows.length} نتائج`)}</p>}

      {rows.slice(0, shown).map((r) => {
        const isOpen = open === r.code;
        const long = r.ingredients_text && r.ingredients_text.length > 260;
        return (
          <div className="card law-card" key={r.code}>
            <div className="law-head">
              <span className="law-ref">{r.section_ref || ''}</span>
              {!statute && <span className="law-statute">{r.statute_code.replace(/\d{4}$/, '')}</span>}
            </div>
            <h3>{title(r)}</h3>
            {lang === 'ur' && !r.title_ur && <p className="muted small">{r.title_en}</p>}
            <p className="law-text">{isOpen || !long ? r.ingredients_text : r.ingredients_text.slice(0, 260).trimEnd() + '…'}</p>
            {long && <button type="button" className="btn btn-sm btn-ghost" onClick={() => setOpen(isOpen ? null : r.code)}>{isOpen ? L('Show less', 'کم دکھائیں') : L('Read more', 'مزید پڑھیں')}</button>}
          </div>
        );
      })}

      {data && rows.length === 0 && <p className="muted">{L('Nothing matches your search. Try a section number or a simpler word.', 'آپ کی تلاش سے کچھ نہیں ملا۔ دفعہ نمبر یا کوئی آسان لفظ آزمائیں۔')}</p>}
      {rows.length > shown && <div className="btn-row"><button type="button" className="btn btn-outline" onClick={() => setShown(shown + PAGE)}>{L('Show more', 'مزید دکھائیں')}</button></div>}

      <p className="muted small">{L(
        'This library gives legal information, not legal advice. Laws are amended often and punishments vary with the facts, so confirm the current text with a lawyer.',
        'یہ لائبریری قانونی معلومات فراہم کرتی ہے، قانونی مشورہ نہیں۔ قوانین میں اکثر ترمیم ہوتی رہتی ہے اور سزا حقائق کے مطابق بدلتی ہے، اس لیے موجودہ متن کی تصدیق کسی وکیل سے کریں۔')}</p>
    </div>
  );
}
