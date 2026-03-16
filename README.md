# \_common — India in Data Shared Framework

Reusable React components, design tokens, and brand rendering for all **India in Data** (IiD) apps.

## Structure

```
_common/
├── components/
│   ├── BrandLockup.jsx     # localm™ IiD wordmark + SVG icon
│   ├── AppHeader.jsx       # Branded header with nav
│   ├── AppFooter.jsx       # 3-column footer (copyright | lockup | social)
│   └── AppLayout.jsx       # Full-page shell (header + main + footer)
├── theme/
│   ├── colors.js           # Brand palette (from BRAND_GUIDE.md)
│   └── tokens.js           # Semantic design tokens
├── brand/
│   └── icon-mark-gradient.svg  # Inline SVG icon (copied from _brand/dist)
└── index.js                # Public API — all exports
```

## Usage

From any IiD app (e.g. `apps/ai-exposure`):

```jsx
import { AppLayout, BrandLockup } from "../../_common";
```

Or with a Vite alias:

```jsx
import { AppLayout } from "@iid/common";
```

## Relationship to `_brand`

- `_brand/` holds the canonical SVG source and generated PNGs.
- `_common/` holds the React rendering of brand lockup + design tokens.
- Only `_common/brand/icon-mark-gradient.svg` is kept here for inline use.
