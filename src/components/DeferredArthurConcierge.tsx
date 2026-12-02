import { lazy, Suspense, useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';

const ArthurConcierge = lazy(() => import('./ArthurConcierge'));

/**
 * Arthur is useful, but his authentication and knowledge dependencies should
 * not compete with the page's primary content during the first paint.
 * The launcher is a lightweight placeholder until the visitor clicks it,
 * so public pages do not download the staff-auth chunk on first load.
 */
export default function DeferredArthurConcierge() {
  const [requested, setRequested] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 160) setScrolled(true);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const launcherClass = `fixed right-3 bottom-[calc(env(safe-area-inset-bottom)+76px)] z-[60] flex h-12 w-12 items-center justify-center rounded-full bg-ink text-paper shadow-glass ring-1 ring-paper/40 md:ring-0 transition-colors duration-300 hover:bg-navy-700 md:bottom-6 md:right-6 md:h-auto md:w-auto md:gap-3 md:rounded-none md:py-3.5 md:pl-4 md:pr-5 max-md:transition-opacity ${
    scrolled ? '' : 'max-md:pointer-events-none max-md:opacity-0'
  }`;

  if (requested) {
    return (
      <Suspense
        fallback={
          <button type="button" aria-label="Loading Arthur chat" data-chat-launcher className={launcherClass} disabled>
            <MessageCircle className="w-5 h-5 text-gold-300" strokeWidth={1.5} />
            <span className="sr-only text-[11px] font-semibold uppercase tracking-luxe md:not-sr-only">Ask Arthur</span>
          </button>
        }
      >
        <ArthurConcierge initialOpen />
      </Suspense>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setRequested(true)}
      onFocus={() => setScrolled(true)}
      aria-label="Ask Arthur"
      data-chat-launcher
      className={launcherClass}
    >
      <MessageCircle className="w-5 h-5 text-gold-300" strokeWidth={1.5} />
      <span className="sr-only text-[11px] font-semibold uppercase tracking-luxe md:not-sr-only">Ask Arthur</span>
    </button>
  );
}
