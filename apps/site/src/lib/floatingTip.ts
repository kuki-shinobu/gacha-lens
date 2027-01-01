/**
 * Shared click + hover floating tooltip controller for dynamically rendered
 * tables (such as spending tier tables inside `overflow-x: auto` wrappers).
 *
 * Uses a single `position: fixed` popover appended to `document.body` so
 * tooltips are never clipped by scrollable table containers or pushed off
 * narrow mobile viewports.
 */

export interface FloatingTipController {
  setContents(htmlList: readonly string[]): void;
  close(): void;
}

export function attachFloatingTips(container: HTMLElement): FloatingTipController {
  const pop = document.createElement('div');
  pop.className = 'floating-tip-popover';
  pop.setAttribute('role', 'tooltip');
  pop.hidden = true;
  document.body.appendChild(pop);

  let contents: readonly string[] = [];
  let activeBtn: HTMLButtonElement | null = null;
  let pinned = false;

  const positionPopover = (btn: HTMLButtonElement) => {
    pop.style.left = '0px';
    pop.style.top = '0px';
    pop.hidden = false;

    const rect = btn.getBoundingClientRect();
    const popRect = pop.getBoundingClientRect();
    const vw = window.innerWidth;
    const margin = 12;

    let left = rect.left + rect.width / 2 - popRect.width / 2;
    left = Math.max(margin, Math.min(vw - popRect.width - margin, left));

    let top = rect.top - popRect.height - 8;
    if (top < margin) {
      top = rect.bottom + 8;
    }

    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;
  };

  const close = () => {
    if (activeBtn) {
      activeBtn.setAttribute('aria-expanded', 'false');
      activeBtn = null;
    }
    pinned = false;
    pop.hidden = true;
  };

  const openFor = (btn: HTMLButtonElement, pin: boolean) => {
    const idx = Number(btn.dataset.tipIdx);
    const html = contents[idx];
    if (!html) return;
    if (activeBtn && activeBtn !== btn) {
      activeBtn.setAttribute('aria-expanded', 'false');
    }
    activeBtn = btn;
    pinned = pin;
    btn.setAttribute('aria-expanded', 'true');
    pop.innerHTML = html;
    positionPopover(btn);
  };

  container.addEventListener('click', (e) => {
    const target = e.target as HTMLElement | null;
    const btn = target?.closest<HTMLButtonElement>('button.bucket-tip-btn');
    if (!btn) return;
    e.stopPropagation();
    if (pinned && activeBtn === btn) {
      close();
    } else {
      openFor(btn, true);
    }
  });

  container.addEventListener('pointerover', (e) => {
    if (e.pointerType !== 'mouse' || pinned) return;
    const target = e.target as HTMLElement | null;
    const btn = target?.closest<HTMLButtonElement>('button.bucket-tip-btn');
    if (btn) openFor(btn, false);
  });

  container.addEventListener('pointerout', (e) => {
    if (e.pointerType !== 'mouse' || pinned) return;
    const target = e.target as HTMLElement | null;
    const btn = target?.closest<HTMLButtonElement>('button.bucket-tip-btn');
    if (btn && activeBtn === btn) close();
  });

  document.addEventListener('click', (e) => {
    if (!activeBtn) return;
    const node = e.target as Node;
    if (!pop.contains(node) && !activeBtn.contains(node)) {
      close();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeBtn) close();
  });

  window.addEventListener('scroll', () => {
    if (activeBtn) positionPopover(activeBtn);
  }, { passive: true, capture: true });

  window.addEventListener('resize', () => {
    if (activeBtn) positionPopover(activeBtn);
  });

  return {
    setContents(htmlList: readonly string[]) {
      contents = htmlList;
      close();
    },
    close,
  };
}
