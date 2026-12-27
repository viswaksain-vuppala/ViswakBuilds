'use client';

import { useEffect, useRef, useState } from 'react';
import { Copy } from 'lucide-react';
import { socials } from '@/lib/data';

export default function CopyEmail() {
  const [feedback, setFeedback] = useState('');
  const timeout = useRef<number>();
  const [available, setAvailable] = useState(false);
  useEffect(() => {
    setAvailable(true);
    return () => clearTimeout(timeout.current);
  }, []);

  async function copy() {
    clearTimeout(timeout.current);
    try {
      await navigator.clipboard.writeText(socials.email.address);
      setFeedback('Email copied.');
    } catch {
      const email = document.getElementById('email');
      if (email) window.getSelection()?.selectAllChildren(email);
      setFeedback('Copy unavailable. Select the email address and copy it manually.');
    }
    timeout.current = window.setTimeout(() => setFeedback(''), 4500);
  }

  return (
    <div className="mt-6 min-h-20">
      {available && (
        <button
          type="button"
          className="action border border-edge text-accent hover:border-accent"
          onClick={copy}
        >
          <Copy size={16} aria-hidden="true" /> Copy Email
        </button>
      )}
      <p role="status" className="mt-2 text-sm text-ink">
        <span className="cursor-text">{feedback}</span>
      </p>
    </div>
  );
}
