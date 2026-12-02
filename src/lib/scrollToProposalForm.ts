/**
 * Put #proposal-form below the fixed header and above the phone sticky bar,
 * then move focus to the form. Native hash jumps are not enough: ScrollToTop
 * runs after the form's own effect, and a smooth scroll can finish under the header.
 */

const MAX_ATTEMPTS = 100;

function visibleBottom(selector: string): number {
  const el = document.querySelector(selector);
  if (!(el instanceof HTMLElement) || el.getClientRects().length === 0) return window.innerHeight;
  const style = window.getComputedStyle(el);
  if (style.display === 'none' || style.visibility === 'hidden') return window.innerHeight;
  return el.getBoundingClientRect().top;
}

function headerBottom(): number {
  const header = document.querySelector('[data-site-header]');
  if (!(header instanceof HTMLElement)) return 0;
  return Math.ceil(header.getBoundingClientRect().bottom);
}

function scrollInstant(top: number): void {
  const root = document.documentElement;
  const previous = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto';
  window.scrollTo(0, Math.max(0, top));
  root.style.scrollBehavior = previous;
}

/** Scroll and focus. Returns false when the form is not in the document yet. */
export function scrollToProposalForm(): boolean {
  const section = document.getElementById('proposal-form');
  if (!section) return false;

  const offset = headerBottom() + 8;
  scrollInstant(window.scrollY + section.getBoundingClientRect().top - offset);

  const name = section.querySelector('#name');
  const barTop = visibleBottom('[data-mobile-call-bar]');
  if (name instanceof HTMLElement) {
    const nameTop = name.getBoundingClientRect().top;
    if (nameTop > barTop - 24) {
      scrollInstant(window.scrollY + nameTop - (headerBottom() + 16));
    }
  }

  const form = section.querySelector('form');
  const target = form instanceof HTMLElement ? form : section;
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
  return true;
}

/** Retry until the lazy page chunk has rendered the form, then correct once for the collapsing header. */
export function scheduleProposalFormScroll(): () => void {
  let cancelled = false;
  let attempts = 0;
  let followUp = 0;

  const tick = () => {
    if (cancelled) return;
    const found = scrollToProposalForm();
    attempts += 1;
    if (!found && attempts < MAX_ATTEMPTS) {
      window.setTimeout(tick, 50);
      return;
    }
    if (found && followUp === 0) {
      followUp = window.setTimeout(() => {
        if (!cancelled) scrollToProposalForm();
      }, 50);
    }
  };

  tick();
  return () => {
    cancelled = true;
    window.clearTimeout(followUp);
  };
}

/** Same-page #proposal-form clicks. Cross-page links are left to the router. */
export function installProposalHashClicks(): () => void {
  let cancelScroll = () => {};
  const onClick = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = event.target instanceof Element ? event.target : null;
    const link = target?.closest('a');
    if (!link) return;
    let url: URL;
    try {
      url = new URL(link.href, window.location.href);
    } catch {
      return;
    }
    if (url.origin !== window.location.origin || url.hash !== '#proposal-form') return;
    if (url.pathname !== window.location.pathname) return;
    event.preventDefault();
    if (window.location.hash !== '#proposal-form') {
      history.pushState(null, '', `${url.pathname}${url.search}#proposal-form`);
    }
    cancelScroll();
    cancelScroll = scheduleProposalFormScroll();
  };

  document.addEventListener('click', onClick);
  return () => {
    cancelScroll();
    document.removeEventListener('click', onClick);
  };
}
