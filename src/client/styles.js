export const styles = {
  panel: { display: 'flex', flexDirection: 'column', height: '100%', boxSizing: 'border-box', color: 'var(--dsw-alias-label-primary)', background: 'var(--dsw-alias-bg-base)' },
  head: { display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px',
    borderBottom: '1px solid var(--dsw-alias-border-l2)' },
  headActions: { display: 'flex', flexShrink: 0, gap: 8 },
  sessionLabel: { flex: 1, minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
    fontSize: '12px', color: 'var(--dsw-alias-label-secondary)' },
  bulk: { display: 'grid', gap: 6, padding: '10px 16px', minWidth: 0, borderBottom: '1px solid var(--dsw-alias-border-l1)' },
  bulkRow: { display: 'flex', alignItems: 'center', gap: 8, minWidth: 0, overflowX: 'auto', padding: '2px' },
  list: { flex: 1, overflow: 'auto', padding: '8px 16px' },
  turn: { paddingBlock: 8, borderBottom: '1px solid var(--dsw-alias-border-l2)' },
  turnLabel: { fontSize: '13px', fontWeight: 600 },
  systemCount: { fontSize: '12px', color: 'var(--dsw-alias-label-secondary)' },
  row: { display: 'flex', alignItems: 'center', gap: '8px', padding: '4px 8px 4px 18px', boxSizing: 'border-box', borderRadius: '6px' },
  rowText: { flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: '13px' },
  badge: { flex: '0 0 auto', fontSize: '11px', padding: '2px 6px', borderRadius: '10px', background: 'var(--dsw-alias-card-fill)', color: 'var(--dsw-alias-label-secondary)' },
  center: { flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--dsw-alias-label-secondary)' },
  footer: { display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 16px', borderTop: '1px solid var(--dsw-alias-border-l2)', whiteSpace: 'nowrap' },
  primary: { padding: '7px 16px', borderRadius: '6px', border: 'none', background: 'var(--dsw-alias-button-primary-fill)', color: 'var(--dsw-alias-label-primary-foreground)', cursor: 'pointer' },
  notice: { flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', fontSize: '12px', color: 'var(--dsw-alias-label-secondary)' },
}

export const pickerCss = `
  .exp-notice { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  @keyframes exp-reveal {
    from { opacity: 0; clip-path: inset(0 100% 0 0); }
    to { opacity: 1; clip-path: inset(0); }
  }
  @media (prefers-reduced-motion: no-preference) {
    .exp-notice, .exp-message { animation: exp-reveal 240ms cubic-bezier(.2,.75,.25,1); }
  }
  .exp-format { position: relative; width: 135px; }
  .exp-format button {
    display: flex; align-items: center; justify-content: space-between;
    width: 100%; box-sizing: border-box; height: 32px; padding: 0 9px;
    border: none; border-radius: 6px; background: transparent;
    color: inherit; font-size: 13px; cursor: pointer;
  }
  .exp-format > button, .exp-format [role=menu] {
    background: var(--dsw-alias-bg-base); border-radius: 10px;
    border: 1px solid var(--dsw-alias-border-l2);
  }
  .exp-format > button[aria-expanded=true] { border-color: var(--exp-selection-ink); }
  .exp-format > button:enabled::after {
    content: ''; width: 6px; height: 6px; border: solid currentColor; border-width: 0 1.5px 1.5px 0;
    transform: translateY(-2px) rotate(45deg); transition: transform 180ms;
  }
  .exp-format > button[aria-expanded=true]::after { transform: translateY(2px) rotate(225deg); }
  .exp-format [role=menu] {
    position: absolute; bottom: calc(100% + 6px); left: 0; width: 100%; z-index: 2;
    box-sizing: border-box; padding: 4px; box-shadow: 0 4px 16px #0002;
    transform: translateY(10px); opacity: 0; visibility: hidden; pointer-events: none;
    transition: transform 180ms ease, opacity 180ms ease, visibility 180ms;
  }
  .exp-format [aria-hidden=false] {
    visibility: visible; opacity: 1; transform: translateY(0); pointer-events: auto;
  }
  .exp-format [aria-checked=true] { color: var(--exp-selection-ink); }
  .exp-format [aria-checked=true]::after { content: '✓'; }
  .exp-format button:enabled:hover { background: var(--dsw-alias-interactive-bg-hover); }
  .exp-uploads { margin-left: auto; display: flex; align-items: center; gap: 10px; font-size: 13px; cursor: pointer; }
  @media (max-width: 575px) {
    .exp-uploads { font-size: 0; gap: 0; }
  }
  .exp-uploads input {
    appearance: none; width: 34px; height: 20px; padding: 3px; margin: 0;
    box-sizing: border-box; background: var(--dsw-alias-label-secondary); border-radius: 8px;
    cursor: pointer; transition: background 180ms;
  }
  .exp-uploads input::before {
    content: ''; display: block; width: 14px; height: 14px; background: white;
    border-radius: 5px; transition: transform 180ms ease;
  }
  .exp-uploads input:checked { background: var(--exp-selection-ink); }
  .exp-uploads input:checked::before { transform: translateX(14px); }
  .exp-uploads:has(:disabled), .exp-format button:disabled { opacity: .55; cursor: default; }
  @media (prefers-reduced-motion: reduce) {
    .exp-format [role=menu], .exp-format > button::after, .exp-uploads input, .exp-uploads input::before { transition: none; }
  }

            .exp-toggle { padding: 5px 10px; font-size: 12px; border-radius: 14px;
              border: 1px solid var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-layer-1);
              color: var(--dsw-alias-label-primary); cursor: pointer; }
            .exp-toggle:hover { background: var(--dsw-alias-interactive-bg-hover); }
            .exp-toggle { flex: 0 0 auto; white-space: nowrap; }
            .exp-toggle[aria-pressed="mixed"] { border-color: var(--exp-selection-ink); }
            .exp-toggle[aria-pressed="true"] { border-color: var(--exp-selection-ink);
              background: var(--exp-selection-ink); color: var(--dsw-alias-label-primary-foreground); }
            .exp-picker { position: fixed; inset: 0; margin: auto; padding: 0;
              --exp-selection-ink: var(--dsw-alias-brand-primary, var(--dsw-alias-state-business-primary));
              box-sizing: border-box; width: min(640px, calc(100vw - 48px)); height: calc(100dvh - 72px);
              max-width: none; max-height: none; overflow: hidden; border-radius: 12px;
              border: 1px solid var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-layer-1);
              color: var(--dsw-alias-label-primary); box-shadow: 0 12px 32px #0003; }
  .exp-picker::backdrop { background: #0004; }
  @media (prefers-reduced-motion: no-preference) {
    .exp-picker[open] {
      opacity: 1; transform: translateY(0);
      transition: transform 240ms ease-out, opacity 240ms ease-out;
    }
    .exp-picker[open]::backdrop { transition: background-color 240ms ease-out; }
    .exp-picker[open][data-closing] {
      opacity: 0; transform: translateY(-12px); pointer-events: none;
      transition-timing-function: ease-in;
    }
    .exp-picker[open][data-closing]::backdrop { background-color: transparent; transition-timing-function: ease-in; }
    @starting-style {
      .exp-picker[open] { opacity: 0; transform: translateY(-12px); }
      .exp-picker[open]::backdrop { background-color: transparent; }
    }
  }
            .exp-turn { --exp-branch: color-mix(in srgb, var(--dsw-alias-label-secondary) 48%, transparent);
              --exp-indent: 21px; --exp-mid: 16px; }
            .exp-tree-row { position: relative; height: calc(2 * var(--exp-mid)); }
            label.exp-tree-row { cursor: pointer; }
            .exp-tree-check { position: absolute; display: grid; place-items: center; inset-inline-start: -4px;
              inset-block: 0; width: 21px; z-index: 1; }
            .exp-tree-check input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0;
              padding: 0; opacity: 0; cursor: pointer; }
            .exp-tree-dot { position: relative; width: 10px; height: 10px; box-sizing: border-box; border: 1px solid var(--exp-branch);
              border-radius: 50%; background: var(--dsw-alias-bg-base, var(--dsw-alias-bg-layer-1)); pointer-events: none;
              transition: border-color 180ms ease; }
            .exp-tree-dot::after { content: ''; position: absolute; inset: -0.5px; border-radius: 50%; background: var(--exp-selection-ink);
              transform: scale(0); clip-path: inset(0); transition: transform 180ms ease-out, clip-path 180ms ease-out; }
            .exp-tree-check input:is(:checked, :indeterminate) + .exp-tree-dot { border-color: var(--exp-selection-ink); }
            .exp-tree-check input:is(:checked, :indeterminate) + .exp-tree-dot::after { transform: scale(1); }
            .exp-tree-check input:indeterminate + .exp-tree-dot::after { clip-path: inset(0 50% 0 0); }
            .exp-tree-check input:focus-visible + .exp-tree-dot { outline: 2px solid var(--exp-selection-ink); outline-offset: 3px; }
            .exp-tree-check input:disabled { cursor: default; }
            .exp-tree-check input:disabled + .exp-tree-dot { opacity: 0.55; }
            @media (prefers-reduced-motion: reduce) {
              .exp-tree-dot, .exp-tree-dot::after { transition: none; }
            }
            .exp-tree-parent::before { content: ''; position: absolute; inset-inline-start: 6px; inset-block: var(--exp-mid) 0;
              border-inline-start: 1px solid var(--exp-branch); pointer-events: none; }
            .exp-tree-children { padding: 0; padding-inline-start: var(--exp-indent); margin: 0; list-style: none; }
            .exp-tree-children > li { position: relative; }
            .exp-tree-children > li::before, .exp-tree-children > li:not(:last-child)::after { content: ''; position: absolute;
              inset-inline-start: calc(6px - var(--exp-indent)); pointer-events: none; }
            .exp-tree-children > li::before { inset-block: 0; border-inline-start: 1px solid var(--exp-branch); }
            .exp-tree-children > li:not(:last-child)::after { inset-block-start: var(--exp-mid); width: var(--exp-indent);
              border-block-start: 1px solid var(--exp-branch); }
            .exp-tree-children > li:last-child::before { inset-block-end: auto; height: var(--exp-mid); width: var(--exp-indent);
              box-sizing: border-box; border-block-end: 1px solid var(--exp-branch); border-end-start-radius: 4px; }
            .exp-tree-trigger { display: inline-flex; align-items: center; gap: 8px; padding: 2px 5px 2px 0;
              background: transparent; border: 0; border-radius: 5px; color: inherit; font: inherit; cursor: pointer; }
            .exp-tree-trigger:hover { background: var(--dsw-alias-interactive-bg-hover); }
            .exp-system-caret { display: inline-grid; width: 12px; place-items: center; color: var(--dsw-alias-label-secondary); }
            .exp-tree-trigger[aria-expanded="true"] .exp-system-caret { transform: rotate(90deg); }
          `
