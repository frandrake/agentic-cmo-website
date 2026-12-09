import { useState } from 'react';

export default function CitedForm() {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');
  const [problem, setProblem] = useState('Organic traffic is declining');
  // Honeypot: humans never see this; bots that auto-fill it are silently dropped server-side.
  const [website, setWebsite] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/.+@.+\..+/.test(email)) return;
    setState('sending');
    setErrorMsg('');

    try {
      const res = await fetch('/api/cited-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, role, problem, website }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error || 'Could not send the manual. Try again in a moment.');
      }
      setState('sent');
    } catch (err: unknown) {
      setState('error');
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong.');
    }
  };

  if (state === 'sent') {
    return (
      <div className="confirmation" role="status" aria-live="polite">
        <span className="eyebrow">Confirmed</span>
        <h3>
          Check your inbox.
        </h3>
        <p>
          Cited is on its way to {email}. The email comes from{' '}
          <span className="data-label">cited@the-agentic-cmo.com</span>. Add it to your contacts so it doesn't end up in spam.
        </p>
      </div>
    );
  }

  return (
    <form className="request-form" onSubmit={onSubmit}>
      {/* Honeypot. Off-screen and hidden from assistive tech and tab order; only bots fill it. */}
      <div className="visually-hidden" aria-hidden="true">
        <label>
          Website
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </label>
      </div>
      <div className="section-mark spread">
        <span className="eyebrow">Request Cited.</span>
        <span className="data-label">FORM № 01</span>
      </div>

      <div className="form-row">
        <FieldBlock label="Email address" required>
          <input className="cited-field" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" required name="email" autoComplete="email" />
        </FieldBlock>
        <FieldBlock label="Your role">
          <input className="cited-field" type="text" value={role} onChange={(e) => setRole(e.target.value)} placeholder="Head of marketing, founder, …" name="role" autoComplete="organization-title" />
        </FieldBlock>
      </div>

      <div>
        <FieldBlock label="What are you trying to solve">
          <select className="cited-field" value={problem} onChange={(e) => setProblem(e.target.value)} name="problem">
            <option>Organic traffic is declining</option>
            <option>We don't appear in AI answers</option>
            <option>Building a GEO programme from zero</option>
            <option>Educating my executive team</option>
            <option>Other / just curious</option>
          </select>
        </FieldBlock>
      </div>

      {state === 'error' && (
        <p role="alert">{errorMsg}</p>
      )}

      <div className="form-actions">
        <p className="caption">
          I use your email only to send the manual. See <a href="/privacy/">the privacy note</a>. No third-party sharing.
        </p>
        <button type="submit" disabled={state === 'sending'} className="btn btn--primary">
          {state === 'sending' ? 'Sending…' : 'Send me the manual →'}
        </button>
      </div>
    </form>
  );
}

function FieldBlock({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label>
      <span className="eyebrow">
        {label}
        {required && <span> *</span>}
      </span>
      {children}
    </label>
  );
}
