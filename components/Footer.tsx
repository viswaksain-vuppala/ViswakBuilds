import { ArrowUp } from 'lucide-react';
import { footer } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-edge">
      <div className="page-width flex flex-col items-center gap-3 py-6 text-center text-xs text-muted md:flex-row md:justify-between">
        <p>
          <span className="cursor-text">© {new Date().getFullYear()} {footer.left}</span>
        </p>
        <p><span className="cursor-text">{footer.center}</span></p>
        <a
          href="#top"
          className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-ink hover:text-accent"
        >
          {footer.right} <ArrowUp size={16} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
