import { useState } from 'react';

export default function NewsletterInline({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'sent'>('idle');

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/.+@.+\..+/.test(email)) return;
    // Open the Substack subscribe URL with the email pre-filled.
    const url = `https://chroniclesofchange.substack.com/subscribe?email=${encodeURIComponent(email)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setState('sent');
    setTimeout(() => { setState('idle'); setEmail(''); }, 3500);
  };

  return (
    <form className={`newsletter-form newsletter-form--${tone}`} onSubmit={onSubmit}>
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
        aria-label="Email address"
      />
      <button className="btn btn--ink" type="submit">
        {state === 'sent' ? 'Thank you ✓' : 'Subscribe'}
      </button>
    </form>
  );
}
