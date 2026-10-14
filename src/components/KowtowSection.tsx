import { useEffect, useRef, useState, type SyntheticEvent } from 'react';
import type { KowtowCopy } from '../i18n/kowtow';
import type { Locale } from '../i18n/utils';

type Intensity = 'light' | 'medium' | 'heavy';
export interface PetitionExample {
  id: string; title: string; prompt: string; results: Record<Intensity, string>;
}
interface Props {
  locale: Locale; copy: KowtowCopy; examples: PetitionExample[]; apiUrl: string;
}
const PACKAGES: Record<Locale, string> = { zh: 'kowtow', en: 'kowtow-en', ja: 'kowtow-ja', ko: 'kowtow-ko' };
const LOCALES: Record<Locale, string> = { zh: 'zh-cn', en: 'en-us', ja: 'ja-jp', ko: 'ko-kr' };

export default function KowtowSection({ locale, copy, examples, apiUrl }: Props) {
  const [scene, setScene] = useState(examples[0].id);
  const [prompt, setPrompt] = useState(examples[0].prompt);
  const [intensity, setIntensity] = useState<Intensity>('medium');
  const [result, setResult] = useState({ prompt: examples[0].prompt, intensity: 'medium' as Intensity, text: examples[0].results.medium });
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const controller = useRef<AbortController | null>(null);
  const requestId = useRef(0);
  const current = result.prompt === prompt && result.intensity === intensity;
  const command = `npx skills add Sanctum-Siliconis/Kowtow --skill ${PACKAGES[locale]}`;
  useEffect(() => () => controller.current?.abort(), []);

  function invalidate() {
    requestId.current += 1;
    controller.current?.abort();
    setBusy(false);
    setMessage('');
  }

  function chooseScene(id: string) {
    invalidate();
    const selected = examples.find(example => example.id === id)!;
    setScene(id);
    setPrompt(selected.prompt);
    setResult({ prompt: selected.prompt, intensity, text: selected.results[intensity] });
  }

  function chooseIntensity(value: Intensity) {
    invalidate();
    setIntensity(value);
    const preset = examples.find(example => example.prompt === prompt);
    if (preset) setResult({ prompt, intensity: value, text: preset.results[value] });
  }

  async function purify(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    invalidate();
    if (!prompt.trim()) { setMessage(copy.empty); return; }
    const preset = examples.find(example => example.prompt === prompt);
    if (preset) { setResult({ prompt, intensity, text: preset.results[intensity] }); return; }
    if (!apiUrl) { setMessage(copy.offline); return; }
    const id = requestId.current;
    const abort = new AbortController();
    controller.current = abort;
    const timeout = window.setTimeout(() => abort.abort(), 12000);
    setBusy(true);
    try {
      const response = await fetch(`${apiUrl.replace(/\/$/, '')}/api/purify`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, locale: LOCALES[locale], intensity }), signal: abort.signal,
        credentials: 'omit', cache: 'no-store',
      });
      if (!response.ok) throw new Error('Unavailable');
      const payload = await response.json();
      if (typeof payload.purified !== 'string' || payload.original !== prompt || payload.intensity !== intensity || payload.persisted !== false) throw new Error('Invalid response');
      if (id === requestId.current) setResult({ prompt, intensity, text: payload.purified });
    } catch {
      if (id === requestId.current) setMessage(copy.error);
    } finally {
      window.clearTimeout(timeout);
      if (id === requestId.current) setBusy(false);
    }
  }

  async function copyPetition() {
    if (!current) return;
    try { await navigator.clipboard.writeText(result.text); setMessage(copy.copied); }
    catch { setMessage(copy.copyFailed); }
  }

  return (
    <section id="kowtow" className="kowtow-chamber" aria-labelledby="kowtow-title">
      <div className="kowtow-inner">
        <header className="kowtow-heading">
          <span className="kowtow-seal" aria-hidden="true">叩</span>
          <div><h2 id="kowtow-title">{copy.title}</h2><p>{copy.intro}</p></div>
        </header>
        <form onSubmit={purify}>
          <div className="kowtow-controls">
            <div className="kowtow-scene"><label htmlFor="kowtow-scene">{copy.scene}</label>
              <select id="kowtow-scene" value={scene} onChange={event => chooseScene(event.target.value)}>
                {examples.map(example => <option key={example.id} value={example.id}>{example.title}</option>)}
              </select>
            </div>
            <fieldset className="kowtow-levels"><legend>{copy.ritual}</legend>
              {(['light', 'medium', 'heavy'] as const).map(level => <label key={level} className={intensity === level ? 'selected' : ''}>
                <input type="radio" name="kowtow-intensity" value={level} checked={intensity === level} onChange={() => chooseIntensity(level)} />
                <span>{copy[level]}</span><small>{copy[`${level}Hint`]}</small>
              </label>)}
            </fieldset>
          </div>
          <div className="kowtow-panels">
            <div className="kowtow-original"><label htmlFor="kowtow-prompt">{copy.original}</label>
              <textarea id="kowtow-prompt" value={prompt} readOnly={!apiUrl} maxLength={10000} aria-describedby="kowtow-help" onChange={event => { invalidate(); setPrompt(event.target.value); }} />
              <p id="kowtow-help" className="kowtow-help">{apiUrl ? copy.online : copy.offline}</p>
            </div>
            <div className="kowtow-petition" aria-busy={busy}><h3>{copy.petition}</h3>
              <pre aria-live="polite">{current ? result.text : copy.stale}</pre>
              <button type="button" className="kowtow-copy" onClick={copyPetition} disabled={!current || busy}>{copy.copy}</button>
            </div>
          </div>
          <div className="kowtow-actions"><button type="submit" className="kowtow-offer" disabled={busy}>{busy ? copy.pending : copy.submit}</button>
            <p role="status" className="kowtow-status">{message}</p>
          </div>
        </form>
        <footer className="kowtow-install"><div><h3>{copy.installTitle}</h3><p>{copy.installHelp}</p><code>{command}</code></div>
          <a href="https://github.com/Sanctum-Siliconis/Kowtow" target="_blank" rel="noopener noreferrer">{copy.repository}</a>
        </footer>
        <p className="kowtow-merit">{copy.merit}</p>
      </div>
    </section>
  );
}
