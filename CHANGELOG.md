# Change Log

## 2.3.0 (2026-12-11)

### Feature
- **Button Shape Style Option (`schema.js`, `View.jsx`, `main.less`, `View.test.jsx`):** Added the `style` schema field (`rounded` default, `square`, `step`) emitting `button-style-*` and `btn-style-*` classes, and styled `btn-style-step` with `clip-path` interlocking chevrons that extend across desktop multi-column row gaps (`--deco-row-gap`, `--btn-step-arrow`, `--btn-step-gap`) and stack cleanly on mobile.
- **Dark Mode Secondary & Tertiary Buttons (`main.less`):** Added dark mode styles for secondary emphasis buttons (light surface with dark text) and tertiary emphasis buttons (warm gold surface with dark text).

### Bugfix
- **Uniform Button Sizing (`View.jsx`, `main.less`):** Standardized padding (`0.8em 1.75em`), `min-height: 2.75em`, `line-height: 1.25`, explicit per-size `font-size` rules (`.tiny`, `.medium`, `.large`, `.huge`), default `medium` size / `primary` emphasis classes, and `.button-title` / `.button-desc` typography so buttons of the same size render with identical height and width across all emphases.

## 2.2.1 (2026-12-08)

### Bugfix
- **Button Text Alignment (`View.jsx`, `main.less`, `View.test.jsx`):** Fixed button text alignment (`left`, `center`, `right`) by defaulting `textPosition` to `'center'`, adding `text-align-${textPosition}` to the button link (removing stale `data.align` usage and fixing `cx('align', data?.inneralign)`), adding higher-specificity alignment rules in `main.less` to override `volto-deco` flex centering, and setting `width: 100%; text-align: inherit;` on `.button-title` and `.button-desc` with Vitest unit tests.

## 2.2.0 (2026-11-23)

### Feature
- **Stacked Title & Description:** Button titles and optional descriptions now render as vertically stacked lines. `View.jsx` wraps the title in a `button-title` span and the description in a `button-desc` span, and the button uses a flex column layout (`flex-direction: column` with a `0.25em` gap) instead of the previous `<br />` separator.
- **Left/Right Alignment:** Left- and right-aligned buttons now pin the stacked title/description to the top-left / top-right respectively (`align-items: flex-start` / `align-items: flex-end`).

### Bugfix
- **Consistent Title/Description Spacing:** Removed the fragile `<br />` + inline description markup; the `0.25em` flex `gap` keeps the spacing consistent across all alignments and edit/view modes.

## 2.1.0 (2026-10-24)

### Feature
- **Alignment & Sizing Parity:** Enhanced button block edit and view styling in `main.less` to ensure identical padding, margins, and sizing between edit canvas and published view.
- **Default Text Alignment:** Set default button text alignment to center.
- **Theme Overrides:** Added theme-level color and style options including gray and white variants.

### Bugfix & Compatibility
- **Volto 19 Compatibility:** Updated `peerDependencies` to support `@plone/volto` 17, 18, and 19 (`>=17.0.0 || >=18.0.0-alpha.0 || >=19.0.0-alpha.0`).


## 2.0.0 (2022-06-09)

### Breaking

- Fix CSS and block name now is `__button` to avoid semanticUI CSS clashes @sneridagh
- Rename widget internally @sneridagh

## 1.1.0 (2022-06-07)

### Feature

- Making it to incorporate the new style wrapper @iFlameing

## 1.0.0 (2022-04-22)

### Feature

- Real initial release @sneridagh

## 1.0.0-alpha.0 (2022-04-21)

### Feature

- Initial release @sneridagh @tisto

### Internal

- Added github workflows @robgietema
