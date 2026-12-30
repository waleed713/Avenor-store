'use client';
import { useState } from 'react';
import { EMAIL } from '@/lib/validate';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'error' | 'ok'>('idle');
  return (
    <form className="newsletter" noValidate onSubmit={(e) => { e.preventDefault(); const ok = EMAIL.test(email.trim()); setState(ok ? 'ok' : 'error'); if (ok) setEmail(''); }}>
      <label htmlFor="news">Email address</label>
      <div className="newsletter__row">
        <input id="news" type="email" autoComplete="email" value={email} maxLength={120} aria-invalid={state === 'error'} aria-describedby="news-msg" onChange={(e) => { setEmail(e.target.value); setState('idle'); }} />
        <button className="btn btn--ink">Subscribe</button>
      </div>
      <p id="news-msg" role="status">{state === 'error' ? 'Enter a valid email address.' : state === 'ok' ? 'Thank you. Our letter has not launched yet, so your address was not saved.' : 'No spam. Unsubscribing will always be one click.'}</p>
    </form>
  );
}
