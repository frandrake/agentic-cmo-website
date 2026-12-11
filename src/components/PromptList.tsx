import { useEffect, useMemo, useState } from 'react';
import type { Prompt } from '../data/prompts';

interface Props {
  prompts: Prompt[];
  themes: readonly string[];
  chapters: string[];
  buyUrl: string;
}

export default function PromptList({ prompts, themes, chapters, buyUrl }: Props) {
  const [theme, setTheme] = useState<string>('All');
  const [chapter, setChapter] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [openPrompt, setOpenPrompt] = useState<{ id: string; fromHash: boolean } | null>(null);

  useEffect(() => {
    const openLinkedPrompt = () => {
      const id = window.location.hash.slice(1);
      if (!prompts.some((prompt) => prompt.id === id)) return;

      setTheme('All');
      setChapter('All');
      setQuery('');
      setOpenPrompt({ id, fromHash: true });
    };

    openLinkedPrompt();
    window.addEventListener('hashchange', openLinkedPrompt);
    return () => window.removeEventListener('hashchange', openLinkedPrompt);
  }, [prompts]);

  useEffect(() => {
    if (openPrompt?.fromHash) document.getElementById(openPrompt.id)?.scrollIntoView();
  }, [openPrompt]);

  const filtered = useMemo(() => {
    return prompts.filter((p) => {
      if (theme !== 'All' && p.theme !== theme) return false;
      if (chapter !== 'All' && p.chapterNum !== chapter) return false;
      if (query) {
        const q = query.toLowerCase();
        if (!(p.title.toLowerCase().includes(q) || p.chapterTitle.toLowerCase().includes(q) || p.context.toLowerCase().includes(q))) {
          return false;
        }
      }
      return true;
    });
  }, [prompts, theme, chapter, query]);

  return (
    <div className="prompts-grid">
      <aside>
        <FilterGroup label="Search">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search prompts…"
            aria-label="Search prompts"
          />
        </FilterGroup>
        <FilterGroup label="By theme">
          <FilterList items={['All', ...themes]} active={theme} onChange={setTheme} />
        </FilterGroup>
        <FilterGroup label="By chapter">
          <FilterList items={['All', ...chapters]} active={chapter} onChange={setChapter} />
        </FilterGroup>

        <div className="filter-note">
          <span className="eyebrow">From the book</span>
          <p>
            These prompts are the field manual. The book is the argument.
          </p>
          <a href={buyUrl} target="_blank" rel="noopener" className="btn btn--primary">Buy the book →</a>
        </div>
      </aside>

      <div>
        <div className="section-mark spread">
          <span className="eyebrow" aria-live="polite">{filtered.length} of {prompts.length} prompts</span>
          <span className="eyebrow">Theme · Chapter · Title</span>
        </div>
        {filtered.length === 0 ? (
          <div className="empty-state">
            No prompts match these filters.
          </div>
        ) : (
          <ul className="prompt-index">
            {filtered.map((p) => (
              <PromptRow
                key={p.id}
                prompt={p}
                open={openPrompt?.id === p.id}
                onToggle={() => setOpenPrompt((current) => current?.id === p.id ? null : { id: p.id, fromHash: false })}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="filter-group">
      <span className="eyebrow">{label}</span>
      <div>{children}</div>
    </div>
  );
}

function FilterList({ items, active, onChange }: { items: string[]; active: string; onChange: (v: string) => void }) {
  return (
    <ul className="filter-list">
      {items.map((item) => {
        const isActive = item === active;
        return (
          <li key={item}>
            <button
              type="button"
              className="filter-btn"
              aria-pressed={isActive}
              onClick={() => onChange(item)}
            >
              {item}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

function PromptRow({ prompt, open, onToggle }: { prompt: Prompt; open: boolean; onToggle: () => void }) {
  return (
    <li id={prompt.id}>
      <button
        type="button"
        className="prompt-row-btn"
        onClick={onToggle}
        aria-expanded={open}
      >
        <span className="data-label">{prompt.theme}</span>
        <span className="data-label">Ch. {prompt.chapterNum}</span>
        <span className="prompt-title">
          {prompt.title}
          <em> · {prompt.chapterTitle}</em>
        </span>
        <span aria-hidden="true">+</span>
      </button>
      {open && <PromptDetail prompt={prompt} />}
    </li>
  );
}

function PromptDetail({ prompt }: { prompt: Prompt }) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt.body);
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = prompt.body;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch {}
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const claudeUrl = `https://claude.ai/new?q=${encodeURIComponent(prompt.body)}`;
  const chatgptUrl = `https://chat.openai.com/?q=${encodeURIComponent(prompt.body)}`;

  return (
    <div className="prompt-detail">
      <div>
        <span className="eyebrow">Context</span>
        <p>{prompt.context}</p>
        <div>
          <span className="eyebrow">Metadata</span>
          <dl>
            <div>
              <dt>Theme</dt>
              <dd>{prompt.theme}</dd>
            </div>
            <div>
              <dt>Chapter</dt>
              <dd>{prompt.chapterNum}</dd>
            </div>
            <div>
              <dt>Length</dt>
              <dd className="data-label">~{Math.round(prompt.body.length / 5)} tokens</dd>
            </div>
          </dl>
        </div>
      </div>
      <div>
        <pre>
          {renderPromptBody(prompt.body)}
        </pre>
        <div className="actions">
          <button type="button" className={copied ? 'btn btn--ink' : 'btn'} onClick={onCopy}>
            {copied ? '✓ Copied' : 'Copy prompt'}
          </button>
          <a href={claudeUrl} target="_blank" rel="noopener" className="btn">Open in Claude →</a>
          <a href={chatgptUrl} target="_blank" rel="noopener" className="btn">Open in ChatGPT →</a>
        </div>
      </div>
    </div>
  );
}

function renderPromptBody(text: string) {
  const parts = text.split(/(\{\{[^}]+\}\})/g);
  return parts.map((p, i) => {
    if (p.startsWith('{{') && p.endsWith('}}')) {
      return <strong key={i}>{p}</strong>;
    }
    return <span key={i}>{p}</span>;
  });
}
