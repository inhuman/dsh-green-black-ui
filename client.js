window.__ModuleLoader__.load({
  id: '@inhuman/dsh-green-black-ui',
  factory(require) {
    const GREEN_BLACK_VARS = `
      --dsw-alias-bg-base:#000000;
      --dsw-alias-bg-layer-1:#040704;
      --dsw-alias-bg-layer-2:#071009;
      --dsw-alias-bg-layer-3:#0a180d;
      --dsw-alias-bg-overlay:#040704;
      --dsw-specific-input-major:#050805;
      --dsw-specific-menu:#050805;
      --dsw-alias-label-primary:#34dd6a;
      --dsw-alias-label-primary-dimmed:#2cbf58;
      --dsw-alias-label-secondary:#23a04a;
      --dsw-alias-label-tertiary:#1b7e3b;
      --dsw-alias-label-caption:#166a31;
      --dsw-alias-label-dimmed:#105026;
      --dsw-alias-border-l1:#0d2a17;
      --dsw-alias-border-l2:#12361e;
      --dsw-alias-border-l3:#17462a;
      --dsw-alias-border-l4:#1d5a35;
      --dsw-alias-brand-primary:#34dd6a;
      --dsw-alias-brand-text:#34dd6a;
      --dsw-alias-state-business-primary:#50e08d;
      --dsw-alias-state-success-primary:#4ce080;
      --dsw-alias-state-error-primary:#ff6b6b;
      --dsw-alias-state-warn-primary:#ffd166;
      --dsw-alias-state-idle-primary:#39a862;
      --dsw-alias-interactive-bg-hover:#0b2413;
      --dsw-alias-interactive-bg-hover-solid:#12361e;
      --dsw-alias-button-info-fill:#1f7a3c;
      --dsw-alias-button-info-hover:#27984a;
      --dsw-alias-button-primary-fill:#1f7a3c;
      --dsw-alias-button-primary-hover:#27984a;

      /* Action ink. The stock values come from the light palette — a dark
         neutral for reads and a warm dark amber for writes — which is
         invisible once the shell surface is black. Each action keeps its
         identity (neutral vs warm vs amber) and only gains luminance. */
      --dsw-alias-tool-read:#a8b0a4;
      --dsw-alias-tool-edit:#ffb454;
      --dsw-alias-label-context-injection:#e8a33d;
      --dsw-alias-label-skill:#7aa2ff;
      --dsw-alias-label-skill-name:#9fc0ff;
      --dsw-alias-label-reasoning:#8fa98f;
    `;
    const GREEN_BLACK_CSS = `
      /* Black surfaces for the whole shell: sidebar, top/right/bottom panels,
         tooltips, menus and the composer keep one ink. Hover steps stay a
         hair above black so an affordance remains visible. */

      /* Square everything, including third-party plugin bundles and portals
         that mount under <body>; a plugin update cannot reintroduce a radius. */
      body *,body *::before,body *::after{border-radius:0!important}
      html body,html body[data-ds-dark-theme]{
        /* One rollback point for the shell's neutral surface. Set to #000 to
           restore the earlier high-contrast black treatment. */
        --matrix-shell-bg:#080808;
        --dsw-alias-bg-base:var(--matrix-shell-bg);
        --dsw-alias-bg-layer-1:var(--matrix-shell-bg);
        --dsw-alias-bg-layer-2:var(--matrix-shell-bg);
        --dsw-alias-bg-layer-3:var(--matrix-shell-bg);
        --dsw-alias-bg-layer-4:var(--matrix-shell-bg);
        --dsw-alias-bg-overlay:var(--matrix-shell-bg);
        --dsw-alias-card-fill:var(--matrix-shell-bg);
        --dsw-alias-card-fill-hover:#101010;
        --dsw-alias-card-tile-fill:var(--matrix-shell-bg);
        --dsw-alias-hovercard-bg:var(--matrix-shell-bg);
        --dsw-alias-markdown-code-block:var(--matrix-shell-bg);
        --dsw-alias-markdown-code-block-banner:var(--matrix-shell-bg);
        --dsw-alias-tooltip-bg:var(--matrix-shell-bg);
        --dsw-menu-surface-fill:var(--matrix-shell-bg);
        --dsw-specific-menu:var(--matrix-shell-bg);
        --dsw-specific-sidebar-fill:var(--matrix-shell-bg);
        --dsw-specific-selector:var(--matrix-shell-bg);
        --dsw-specific-input-major:var(--matrix-shell-bg);
        --dsw-alias-button-tool-bar-fill:var(--matrix-shell-bg);
        --dsw-alias-button-tool-bar-hover:#111111;
        --dsw-alias-button-elevated-fill:var(--matrix-shell-bg);
        --dsw-alias-button-floating-fill:var(--matrix-shell-bg);
        --dsw-alias-button-floating-hover:#111111;
        --dsw-alias-button-ghost-active-fill:#111111;
        --dsw-alias-interactive-bg-hover:#111111;
        --dsw-alias-interactive-bg-hover-solid:#171717;
        --dsw-alias-fill-l2:var(--matrix-shell-bg);
      }

      [data-conversation-scroll]{padding-right:6px!important;box-sizing:border-box}
      [data-message-bubble]{margin-right:8px!important}
      [data-conversation-content]{${GREEN_BLACK_VARS}background:var(--matrix-shell-bg);color:#34dd6a;--dsh-composer-card-max-width:100%!important;--dsh-composer-side-clearance:0px!important;--dsh-composer-dock-inset:0px!important;--dsh-chat-user-width:calc(100% - 8px)!important;--dsh-chat-content-width:calc(100% - 8px)!important}
      [data-composer-card]{max-width:none!important;border-radius:0}
      [data-composer-dock]{max-width:none!important}
      [data-files-navigator]{border-radius:0}
      [data-sidebar-terminal]{--dsw-alias-bg-base:#000000;--dsw-alias-bg-l2:#071009;--dsw-alias-label-primary:#34dd6a;--dsw-alias-label-secondary:#23a04a;--dsw-alias-label-tertiary:#1b7e3b}
      [data-dockkit-tab],[data-sidebar-right-tab]{border-radius:0}
      [data-dockkit-strip],[data-dockkit-strip-tabs]{gap:0!important;column-gap:0!important}
      [data-textpreview-content]{min-width:0!important;overflow:hidden}
      [data-image-preview]{height:100%!important;min-height:0;box-sizing:border-box;overflow:hidden!important;display:flex;align-items:center;justify-content:center;padding:0!important}
      [data-image-preview] [data-document-zoom-surface]{width:100%!important;height:100%!important;max-width:100%!important;max-height:100%!important;flex:1 1 auto!important;margin:0!important;display:flex;align-items:center;justify-content:center}
      [data-image-preview] img{width:100%!important;height:100%!important;max-width:100%!important;max-height:100%!important;object-fit:contain!important}
    `;

    return {
      inject: [],
      apply(ctx) {
        const style = document.createElement('style');
        style.id = 'dsh-green-black-theme';
        style.textContent = GREEN_BLACK_CSS;
        document.head.append(style);
        ctx.effect(() => () => style.remove(), 'green-black-theme.style');
      },
    };
  },
});
