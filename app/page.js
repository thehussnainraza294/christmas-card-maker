'use client';
import { useEffect, useRef, useState } from 'react';
import { drawCard, STYLES } from '@/lib/card';
const cap = (s) => s.replace(/(^|[\s'-])(\p{L})/gu, (m, a, b) => a + b.toUpperCase());

export default function Home() {
  const [f, setF] = useState({ from: '', to: '', relationship: 'friend', tone: 'warm', detail: '' });
  const [message, setMessage] = useState('');
  const [style, setStyle] = useState('night');
  const [left, setLeft] = useState({ generations: null, emails: null });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [info, setInfo] = useState('');
  const [email, setEmail] = useState('');
  const [sending, setSending] = useState(false);
  const cv = useRef(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  useEffect(() => { fetch('/api/usage').then((r) => r.json()).then(setLeft).catch(() => {}); }, []);
  useEffect(() => { if (message && cv.current) drawCard(cv.current, { style, from: f.from, message }); }, [message, style, f.from]);

  async function generate() {
    setErr(''); setInfo(''); setBusy(true);
    try {
      const r = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) });
      const j = await r.json();
      if (j.left !== undefined) setLeft((l) => ({ ...l, generations: j.left }));
      if (!r.ok) setErr(j.error || 'Something went wrong.'); else { setMessage(j.message); if (j.demo) setInfo('Demo mode: AI key not set, this is a sample message.'); }
    } catch { setErr('Network error. Please try again.'); }
    setBusy(false);
  }
  const save = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
  const dlCard = () => cv.current.toBlob((b) => save(b, 'christmas-card.png'), 'image/png');
  const dlText = () => save(new Blob([`${message}\n\n- ${f.from}\n`], { type: 'text/plain' }), 'christmas-message.txt');
  async function send() {
    setErr(''); setInfo(''); setSending(true);
    try {
      const r = await fetch('/api/send', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, from: f.from, to: f.to, message, card: cv.current.toDataURL('image/jpeg', 0.85) }) });
      const j = await r.json();
      if (j.left !== undefined) setLeft((l) => ({ ...l, emails: j.left }));
      if (!r.ok) setErr(j.error || 'Could not send.'); else setInfo(j.demo ? 'Demo mode: email key not set, nothing was actually sent.' : `Sent to ${email}.`);
    } catch { setErr('Network error. Please try again.'); }
    setSending(false);
  }
  const noTries = left.generations === 0;

  return (
    <main className="wrap">
      <h1>Christmas Card <span>Maker</span></h1>
      <p className="lead">Tell us who it is for. AI writes a personal message, you get a card to download or email.</p>
      <div className="grid">
        <section className="panel">
          <div className="row"><div><label>Your name</label><input value={f.from} onChange={set('from')} onBlur={() => setF((x) => ({ ...x, from: cap(x.from) }))} maxLength={40} placeholder="Hussnain" /></div>
            <div><label>Their name</label><input value={f.to} onChange={set('to')} onBlur={() => setF((x) => ({ ...x, to: cap(x.to) }))} maxLength={40} placeholder="Ali" /></div></div>
          <div className="row"><div><label>They are your</label><select value={f.relationship} onChange={set('relationship')}>{['friend', 'family member', 'client', 'colleague', 'boss', 'teacher'].map((o) => <option key={o}>{o}</option>)}</select></div>
            <div><label>Tone</label><select value={f.tone} onChange={set('tone')}>{['warm', 'professional', 'funny', 'short and simple'].map((o) => <option key={o}>{o}</option>)}</select></div></div>
          <label>Something personal (optional)</label>
          <input value={f.detail} onChange={set('detail')} maxLength={140} placeholder="e.g. loves cricket, just started a new job" />
          <button className="btn" onClick={generate} disabled={busy || noTries || !f.from.trim() || !f.to.trim()}>{busy ? 'Writing…' : message ? 'Write another message' : 'Write my message'}</button>
          {left.generations !== null && <span className="left">{left.generations} of 2 free messages left</span>}
          {message && (<>
            <div className="sep" /><label style={{ marginTop: 18 }}>Your message (you can edit it)</label>
            <textarea value={message} onChange={(e) => setMessage(e.target.value.slice(0, 700))} />
            <label>Send by email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="friend@example.com" />
            <button className="btn" onClick={send} disabled={sending || !email || left.emails === 0}>{sending ? 'Sending…' : 'Email message + card'}</button>
            {left.emails !== null && <span className="left">{left.emails} of 2 free emails left</span>}
            <p className="note">The email is sent from our address with your name in it. Links are not allowed.</p>
          </>)}
          {err && <div className="err">{err}</div>}{info && <div className="okmsg">{info}</div>}
        </section>
        <section className="panel">
          {message ? (<>
            <canvas ref={cv} />
            <div className="styles">{Object.entries(STYLES).map(([k, v]) => <button key={k} className={k === style ? 'on' : ''} onClick={() => setStyle(k)}>{v.name}</button>)}</div>
            <div className="two"><button className="btn ghost" onClick={dlCard}>Download card</button><button className="btn ghost" onClick={dlText}>Download message</button></div>
          </>) : <div className="empty">Your card will appear here after the message is written.</div>}
        </section>
      </div>
    </main>
  );
}
