'use client';

import { useState } from 'react';

export default function Bibtex({ citation }) {
  const [status, setStatus] = useState('');

  async function copy() {
    try {
      await navigator.clipboard.writeText(citation);
      setStatus('Copied to clipboard.');
    } catch {
      setStatus('Select the citation text to copy it.');
    }
  }

  return (
    <div className="citation">
      <div className="citation-tools">
        <button type="button" className="action action-secondary" onClick={copy}>Copy BibTeX</button>
        <span role="status">{status}</span>
      </div>
      <pre><code>{citation}</code></pre>
    </div>
  );
}
