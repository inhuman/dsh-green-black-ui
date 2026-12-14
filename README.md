# DSH Green Black UI

Visual-only DeepSeek Harness bundle: green-on-near-black labels, square
geometry, and theme-scoped menus and tooltips.

The bundle touches no behaviour. It appends one stylesheet and removes it on
dispose, so disabling the bundle restores the stock appearance with no residue.

## What it changes

| Surface | Treatment |
| --- | --- |
| Labels and brand ink | Green ramp from `#34dd6a` (primary) through `#23a04a` and `#1b7e3b` to `#105026` |
| Shell surfaces | One near-black fill (`--matrix-shell-bg`, default `#080808`) for base, layers, menus, tooltips, cards and the composer |
| Geometry | `border-radius: 0` on every element, including third-party bundles and portals mounted under `<body>` |
| Composer and chat | Full-width composer card and bubble columns |
| Terminal and previews | Dark surface with the same green ink; image previews fill their container |

Set `--matrix-shell-bg` in `client.js` to `#000` to restore the earlier
pure-black treatment.

## Files

```
client.js          Client half: the theme stylesheet and its lifecycle
index.js           Host half: visual-only, empty apply()
cordis.patch.yml   Bundle patch: inserts the plugin row
package.json       Bundle manifest (dsh.bundle + dsh.client)
```

## Install into a profile

```yaml
# profile manifest
dependencies:
  "@inhuman/dsh-green-black-ui": "link:../plugins/green-black-ui"
dsh:
  profile:
    bundles:
      - "@inhuman/dsh-green-black-ui"
```

`package.json` exports `"."` and `"./client"`. A package declaring `dsh.client`
must export its client bundle: without `"./client"` the client-modules
composition fails and the whole Web surface refuses to start.

## Scope

The stylesheet is global by design — square corners and the shell surface are
applied through `body *` and `html body` so they reach third-party plugins and
portals. Everything else stays scoped to Harness data attributes
(`[data-conversation-content]`, `[data-composer-card]`, `[data-sidebar-right-tab]`
and peers), so a plugin update cannot silently inherit the palette.

## License

Internal deployment artwork and styling.
