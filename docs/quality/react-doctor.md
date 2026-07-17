# React Doctor triage

React Doctor 0.7.6. Baseline: 263 findings (43 errors, 220 warnings). Final: 203 findings (13 errors, 190 warnings). Net: 60 findings removed.

The remaining 13 scanner errors are triaged: 10 isolated content packages cannot see the app-level reduced-motion provider, one cleanup report is a false positive, and two Socket reports are accepted supply-chain heuristics with no known vulnerability.

## Verification

- `pnpm lint`
- `pnpm typecheck`
- `pnpm build`
- React Doctor full and changed-scope scans
- Browser QA on desktop and mobile for every changed preview
- Reduced-motion media emulation
- Console and page-error checks

## Status meanings

- **fixed**: code changed; targeted scan and acceptance surface passed.
- **runtime fixed**: real runtime boundary fixed; package-isolation heuristic remains.
- **accepted**: false positive or reviewed risk with explicit rationale.
- **follow-up**: plausible issue; needs product/interaction-specific verification.
- **deferred**: heuristic cleanup or optimization without evidence.

## Baseline issue ledger

### @repo/web

- 001 · warning · `unused-dependency` · `package.json:0` · **fixed** — unused manifest entry and lock edge removed
- 002 · warning · `nextjs-missing-metadata` · `src/app/(frame)/preview-frame/[slug]/page.tsx:1` · **accepted** — preview-frame is iframe infrastructure, not an indexable product page
- 003 · warning · `js-combine-iterations` · `src/app/(frame)/preview-frame/[slug]/page.tsx:16` · **deferred** — measure bundle/runtime impact before changing
- 004 · warning · `js-combine-iterations` · `src/app/(main)/(app)/_components/filter-combo-box.tsx:227` · **deferred** — measure bundle/runtime impact before changing
- 005 · warning · `use-lazy-motion` · `src/app/(main)/(content)/_components/aside.tsx:29` · **deferred** — measure bundle/runtime impact before changing
- 006 · warning · `anchor-has-content` · `src/app/(main)/(content)/_components/aside.tsx:235` · **accepted** — render-prop link receives visible Button children at runtime
- 007 · warning · `no-static-element-interactions` · `src/app/(main)/(content)/_components/code-preview.tsx:243` · **follow-up** — needs destination, keyboard model, or iframe trust contract
- 008 · warning · `js-index-maps` · `src/app/(main)/(content)/_components/content-feed.tsx:71` · **deferred** — measure bundle/runtime impact before changing
- 009 · warning · `unsafe-json-in-html` · `src/app/(main)/(content)/_components/content-feed.tsx:173` · **fixed** — verified in changed-scope scan
- 010 · warning · `unsafe-json-in-html` · `src/app/(main)/(content)/_components/content-feed.tsx:174` · **fixed** — verified in changed-scope scan
- 011 · warning · `server-sequential-independent-await` · `src/app/(main)/(content)/ui/[slug]/page.tsx:31` · **follow-up** — plausible defect; verify affected behavior before edit
- 012 · warning · `use-lazy-motion` · `src/components/layout.tsx:47` · **deferred** — measure bundle/runtime impact before changing
- 013 · warning · `no-multi-comp` · `src/components/layout.tsx:115` · **deferred** — separate public-API or component-boundary refactor
- 014 · warning · `no-giant-component` · `src/components/layout.tsx:139` · **deferred** — separate public-API or component-boundary refactor
- 015 · warning · `no-multi-comp` · `src/components/layout.tsx:139` · **deferred** — separate public-API or component-boundary refactor
- 016 · warning · `no-chain-state-updates` · `src/components/layout.tsx:172` · **accepted** — React 19 batches these state updates; no measured extra render
- 017 · warning · `no-chain-state-updates` · `src/components/layout.tsx:174` · **accepted** — React 19 batches these state updates; no measured extra render
- 018 · warning · `js-combine-iterations` · `src/components/layout.tsx:180` · **deferred** — measure bundle/runtime impact before changing
- 019 · warning · `js-combine-iterations` · `src/components/layout.tsx:197` · **deferred** — measure bundle/runtime impact before changing
- 020 · warning · `prefer-module-scope-static-value` · `src/components/layout.tsx:368` · **deferred** — low-risk maintainability suggestion; separate cleanup
- 021 · warning · `unused-export` · `src/components/layout.tsx:501` · **deferred** — separate public-API or component-boundary refactor
- 022 · warning · `no-multi-comp` · `src/components/layout.tsx:501` · **deferred** — separate public-API or component-boundary refactor
- 023 · warning · `control-has-associated-label` · `src/components/layout.tsx:724` · **accepted** — render-prop wrapper; rendered control receives visible content
- 024 · warning · `no-multi-comp` · `src/components/layout.tsx:790` · **deferred** — separate public-API or component-boundary refactor
- 025 · warning · `no-multi-comp` · `src/components/layout.tsx:825` · **deferred** — separate public-API or component-boundary refactor
- 026 · warning · `no-multi-comp` · `src/components/layout.tsx:842` · **deferred** — separate public-API or component-boundary refactor
- 027 · warning · `use-lazy-motion` · `src/components/media-reveal.tsx:5` · **deferred** — measure bundle/runtime impact before changing
- 028 · warning · `iframe-missing-sandbox` · `src/components/media-reveal.tsx:142` · **follow-up** — needs destination, keyboard model, or iframe trust contract
- 029 · warning · `js-flatmap-filter` · `src/lib/content-data.ts:36` · **deferred** — measure bundle/runtime impact before changing
- 030 · warning · `js-set-map-lookups` · `src/lib/content-data.ts:39` · **deferred** — measure bundle/runtime impact before changing
- 031 · warning · `js-combine-iterations` · `src/lib/content/content-fs.ts:107` · **deferred** — measure bundle/runtime impact before changing
- 032 · warning · `js-set-map-lookups` · `src/lib/content/content-fs.ts:146` · **deferred** — measure bundle/runtime impact before changing
- 033 · warning · `unused-export` · `src/trpc/react.tsx:24` · **deferred** — separate public-API or component-boundary refactor
- 034 · warning · `unused-export` · `src/trpc/react.tsx:24` · **deferred** — separate public-API or component-boundary refactor
- 035 · warning · `unused-export` · `src/trpc/react.tsx:24` · **deferred** — separate public-API or component-boundary refactor

### @repo/db

- 036 · warning · `unused-dependency` · `package.json:0` · **fixed** — unused manifest entry and lock edge removed

### @repo/ui

- 037 · warning · `unused-dependency` · `package.json:0` · **fixed** — unused manifest entry and lock edge removed
- 038 · warning · `unused-dependency` · `package.json:0` · **fixed** — unused manifest entry and lock edge removed
- 039 · error · `low-supply-chain-score` · `package.json:22` · **accepted** — reviewed: no known vulnerability, install hooks, runtime deps, or unlocked artifact
- 040 · warning · `only-export-components` · `src/components/alert-dialog.tsx:195` · **deferred** — separate public-API or component-boundary refactor
- 041 · warning · `prefer-module-scope-pure-function` · `src/components/alert-dialog.tsx:215` · **deferred** — low-risk maintainability suggestion; separate cleanup
- 042 · warning · `only-export-components` · `src/components/badge.tsx:50` · **deferred** — separate public-API or component-boundary refactor
- 043 · warning · `only-export-components` · `src/components/button.tsx:94` · **deferred** — separate public-API or component-boundary refactor
- 044 · warning · `no-locale-format-in-render` · `src/components/calendar.tsx:159` · **follow-up** — plausible defect; verify affected behavior before edit
- 045 · warning · `jsx-no-constructed-context-values` · `src/components/code-block.tsx:299` · **deferred** — needs profiling or bundle evidence
- 046 · warning · `no-array-index-as-key` · `src/components/code-block.tsx:418` · **deferred** — mostly static decorative lists; change only with stable domain key
- 047 · warning · `dangerous-html-sink` · `src/components/code-block.tsx:495` · **accepted** — Shiki output is escaped trusted renderer output
- 048 · warning · `no-array-index-as-key` · `src/components/field.tsx:192` · **deferred** — mostly static decorative lists; change only with stable domain key
- 049 · warning · `rendering-svg-precision` · `src/components/logo.tsx:14` · **deferred** — measure bundle/runtime impact before changing
- 050 · warning · `use-lazy-motion` · `src/components/toast.tsx:5` · **deferred** — measure bundle/runtime impact before changing
- 051 · warning · `jsx-no-constructed-context-values` · `src/components/tree.tsx:44` · **deferred** — needs profiling or bundle evidence
- 052 · warning · `control-has-associated-label` · `src/components/tree.tsx:81` · **accepted** — render-prop wrapper; rendered control receives visible content
- 053 · warning · `jsx-no-constructed-context-values` · `src/components/tree.tsx:104` · **deferred** — needs profiling or bundle evidence
- 054 · error · `no-ref-current-in-render` · `src/hooks/use-controllable-state.ts:21` · **fixed** — verified in changed-scope scan
- 055 · error · `no-ref-current-in-render` · `src/hooks/use-controllable-state.ts:23` · **fixed** — verified in changed-scope scan
- 056 · error · `no-ref-current-in-render` · `src/hooks/use-controllable-state.ts:25` · **fixed** — verified in changed-scope scan

### @ui/background-pixel-stars

- 057 · warning · `no-giant-component` · `background-pixel-stars.tsx:65` · **deferred** — separate public-API or component-boundary refactor
- 058 · warning · `js-combine-iterations` · `background-pixel-stars.tsx:229` · **deferred** — measure bundle/runtime impact before changing
- 059 · warning · `js-combine-iterations` · `background-pixel-stars.tsx:249` · **deferred** — measure bundle/runtime impact before changing
- 060 · error · `effect-needs-cleanup` · `background-pixel-stars.tsx:321` · **fixed** — timer cleanup added and route verified
- 061 · warning · `prefer-use-effect-event` · `background-pixel-stars.tsx:369` · **follow-up** — inspect callback semantics; avoid mechanical dependency edits

### @ui/background-shapes

- 062 · warning · `unused-dependency` · `package.json:0` · **fixed** — unused manifest entry and lock edge removed
- 063 · error · `require-reduced-motion` · `package.json:0` · **fixed** — unused motion dependency removed
- 064 · warning · `rendering-conditional-render` · `preview.tsx:19` · **follow-up** — plausible defect; verify affected behavior before edit

### @ui/carousel-3d

- 065 · warning · `no-giant-component` · `carousel-3d.tsx:83` · **deferred** — separate public-API or component-boundary refactor
- 066 · warning · `exhaustive-deps` · `carousel-3d.tsx:201` · **follow-up** — inspect callback semantics; avoid mechanical dependency edits
- 067 · warning · `no-nested-component-definition` · `carousel-3d.tsx:333` · **follow-up** — plausible defect; verify affected behavior before edit
- 068 · warning · `no-unstable-nested-components` · `carousel-3d.tsx:333` · **deferred** — needs profiling or bundle evidence
- 069 · warning · `no-array-index-as-key` · `carousel-3d.tsx:447` · **deferred** — mostly static decorative lists; change only with stable domain key
- 070 · warning · `unused-dependency` · `package.json:0` · **fixed** — unused manifest entry and lock edge removed

### @ui/dynamic-ai-composer

- 071 · warning · `use-lazy-motion` · `dynamic-ai-composer.tsx:5` · **deferred** — measure bundle/runtime impact before changing
- 072 · warning · `no-array-index-as-key` · `dynamic-ai-composer.tsx:280` · **deferred** — mostly static decorative lists; change only with stable domain key
- 073 · error · `require-reduced-motion` · `package.json:0` · **runtime fixed** — frame MotionProvider honors OS setting; isolated-package scan cannot see boundary

### @ui/dynamic-island

- 074 · warning · `use-lazy-motion` · `dynamic-island.tsx:4` · **deferred** — measure bundle/runtime impact before changing
- 075 · warning · `use-lazy-motion` · `expanded-widgets.tsx:17` · **deferred** — measure bundle/runtime impact before changing
- 076 · warning · `only-export-components` · `expanded-widgets.tsx:26` · **deferred** — separate public-API or component-boundary refactor
- 077 · error · `require-reduced-motion` · `package.json:0` · **runtime fixed** — frame MotionProvider honors OS setting; isolated-package scan cannot see boundary
- 078 · warning · `use-lazy-motion` · `ring.tsx:2` · **deferred** — measure bundle/runtime impact before changing
- 079 · error · `no-layout-property-animation` · `ring.tsx:24` · **fixed** — verified in changed-scope scan
- 080 · error · `no-layout-property-animation` · `ring.tsx:30` · **fixed** — verified in changed-scope scan
- 081 · error · `no-layout-property-animation` · `ring.tsx:32` · **fixed** — verified in changed-scope scan
- 082 · error · `no-layout-property-animation` · `ring.tsx:36` · **fixed** — verified in changed-scope scan
- 083 · warning · `rendering-svg-precision` · `ring.tsx:59` · **deferred** — measure bundle/runtime impact before changing
- 084 · error · `no-layout-property-animation` · `ring.tsx:66` · **fixed** — verified in changed-scope scan
- 085 · warning · `use-lazy-motion` · `timer.tsx:1` · **deferred** — measure bundle/runtime impact before changing
- 086 · warning · `rendering-svg-precision` · `timer.tsx:28` · **deferred** — measure bundle/runtime impact before changing
- 087 · warning · `button-has-type` · `timer.tsx:47` · **fixed** — verified in changed-scope scan

### @ui/emerald-template

- 088 · warning · `jsx-no-constructed-context-values` · `_components/chain-of-thought.tsx:53` · **deferred** — needs profiling or bundle evidence
- 089 · warning · `prefer-module-scope-static-value` · `_components/chain-of-thought.tsx:102` · **deferred** — low-risk maintainability suggestion; separate cleanup
- 090 · warning · `no-array-index-as-key` · `_components/features-section.tsx:93` · **deferred** — mostly static decorative lists; change only with stable domain key
- 091 · warning · `nextjs-no-a-element` · `_components/footer.tsx:17` · **accepted** — portable content package; Next-only primitive would break copyability
- 092 · warning · `nextjs-no-a-element` · `_components/footer.tsx:20` · **accepted** — portable content package; Next-only primitive would break copyability
- 093 · warning · `nextjs-no-a-element` · `_components/footer.tsx:26` · **accepted** — portable content package; Next-only primitive would break copyability
- 094 · warning · `nextjs-no-a-element` · `_components/footer.tsx:29` · **accepted** — portable content package; Next-only primitive would break copyability
- 095 · warning · `nextjs-no-a-element` · `_components/footer.tsx:32` · **accepted** — portable content package; Next-only primitive would break copyability
- 096 · warning · `nextjs-no-a-element` · `_components/footer.tsx:38` · **accepted** — portable content package; Next-only primitive would break copyability
- 097 · warning · `nextjs-no-a-element` · `_components/footer.tsx:41` · **accepted** — portable content package; Next-only primitive would break copyability
- 098 · warning · `unused-export` · `_components/footer.tsx:97` · **deferred** — separate public-API or component-boundary refactor
- 099 · error · `effect-needs-cleanup` · `_components/header.tsx:17` · **accepted** — false positive; effect returns Motion unsubscribe
- 100 · warning · `nextjs-no-a-element` · `_components/header.tsx:32` · **accepted** — portable content package; Next-only primitive would break copyability
- 101 · warning · `nextjs-no-a-element` · `_components/header.tsx:39` · **accepted** — portable content package; Next-only primitive would break copyability
- 102 · warning · `nextjs-no-a-element` · `_components/header.tsx:42` · **accepted** — portable content package; Next-only primitive would break copyability
- 103 · warning · `nextjs-no-a-element` · `_components/header.tsx:47` · **accepted** — portable content package; Next-only primitive would break copyability
- 104 · warning · `use-lazy-motion` · `_components/hero-example.tsx:16` · **deferred** — measure bundle/runtime impact before changing
- 105 · warning · `unused-export` · `_components/hero-example.tsx:275` · **deferred** — separate public-API or component-boundary refactor
- 106 · warning · `prefer-useReducer` · `_components/hero-example.tsx:275` · **deferred** — separate public-API or component-boundary refactor
- 107 · warning · `rerender-state-only-in-handlers` · `_components/hero-example.tsx:285` · **deferred** — needs profiling or bundle evidence
- 108 · warning · `async-await-in-loop` · `_components/hero-example.tsx:329` · **accepted** — intentional sequential demo animation
- 109 · warning · `no-array-index-as-key` · `_components/hero-example.tsx:377` · **deferred** — mostly static decorative lists; change only with stable domain key
- 110 · error · `effect-needs-cleanup` · `_components/hero-example.tsx:471` · **fixed** — timer cleanup added and route verified
- 111 · warning · `dangerous-html-sink` · `_components/hero-example.tsx:480` · **fixed** — typewriter now writes textContent
- 112 · warning · `dangerous-html-sink` · `_components/hero-example.tsx:495` · **fixed** — typewriter now writes textContent
- 113 · warning · `prefer-use-effect-event` · `_components/hero-example.tsx:514` · **follow-up** — inspect callback semantics; avoid mechanical dependency edits
- 114 · warning · `prefer-use-effect-event` · `_components/hero-example.tsx:514` · **follow-up** — inspect callback semantics; avoid mechanical dependency edits
- 115 · warning · `anchor-is-valid` · `_components/hero-section.tsx:40` · **follow-up** — needs destination, keyboard model, or iframe trust contract
- 116 · warning · `use-lazy-motion` · `_components/highlight-card.tsx:5` · **deferred** — measure bundle/runtime impact before changing
- 117 · warning · `no-array-index-as-key` · `_components/integrations-section.tsx:54` · **deferred** — mostly static decorative lists; change only with stable domain key
- 118 · warning · `rendering-svg-precision` · `_components/logo.tsx:14` · **deferred** — measure bundle/runtime impact before changing
- 119 · warning · `use-lazy-motion` · `_components/workflow-section.tsx:13` · **deferred** — measure bundle/runtime impact before changing
- 120 · warning · `unused-dependency` · `package.json:0` · **fixed** — unused manifest entry and lock edge removed
- 121 · error · `require-reduced-motion` · `package.json:0` · **runtime fixed** — frame MotionProvider honors OS setting; isolated-package scan cannot see boundary
- 122 · error · `low-supply-chain-score` · `package.json:13` · **accepted** — reviewed: no known vulnerability, install hooks, runtime deps, or unlocked artifact

### @ui/feed

- 123 · warning · `nextjs-no-img-element` · `preview.tsx:80` · **accepted** — portable content package; Next-only primitive would break copyability
- 124 · warning · `img-redundant-alt` · `preview.tsx:83` · **fixed** — verified in changed-scope scan

### @ui/filter-bar

- 125 · warning · `no-barrel-import` · `_components/active-filters.tsx:14` · **deferred** — measure bundle/runtime impact before changing
- 126 · warning · `unused-export` · `_components/active-filters.tsx:82` · **deferred** — separate public-API or component-boundary refactor
- 127 · warning · `no-barrel-import` · `_components/filter-operator.tsx:20` · **deferred** — measure bundle/runtime impact before changing
- 128 · warning · `unused-export` · `_components/filter-operator.tsx:99` · **deferred** — separate public-API or component-boundary refactor
- 129 · warning · `unused-export` · `_components/filter-operator.tsx:121` · **deferred** — separate public-API or component-boundary refactor
- 130 · warning · `unused-export` · `_components/filter-operator.tsx:277` · **deferred** — separate public-API or component-boundary refactor
- 131 · warning · `no-barrel-import` · `_components/filter-selector.tsx:37` · **deferred** — measure bundle/runtime impact before changing
- 132 · warning · `no-chain-state-updates` · `_components/filter-selector.tsx:77` · **accepted** — React 19 batches these state updates; no measured extra render
- 133 · error · `effect-needs-cleanup` · `_components/filter-selector.tsx:81` · **fixed** — timer cleanup added and route verified
- 134 · warning · `no-event-handler` · `_components/filter-selector.tsx:81` · **fixed** — verified in changed-scope scan
- 135 · warning · `unused-export` · `_components/filter-selector.tsx:212` · **deferred** — separate public-API or component-boundary refactor
- 136 · warning · `unused-export` · `_components/filter-selector.tsx:325` · **deferred** — separate public-API or component-boundary refactor
- 137 · error · `rules-of-hooks` · `_components/filter-selector.tsx:337` · **fixed** — verified in changed-scope scan
- 138 · warning · `js-set-map-lookups` · `_components/filter-selector.tsx:356` · **deferred** — measure bundle/runtime impact before changing
- 139 · warning · `no-barrel-import` · `_components/filter-value.tsx:49` · **deferred** — measure bundle/runtime impact before changing
- 140 · error · `no-ref-current-in-render` · `_components/filter-value.tsx:115` · **fixed** — verified in changed-scope scan
- 141 · warning · `unused-export` · `_components/filter-value.tsx:252` · **deferred** — separate public-API or component-boundary refactor
- 142 · warning · `exhaustive-deps` · `_components/filter-value.tsx:271` · **follow-up** — inspect callback semantics; avoid mechanical dependency edits
- 143 · warning · `unused-export` · `_components/filter-value.tsx:350` · **deferred** — separate public-API or component-boundary refactor
- 144 · warning · `unused-export` · `_components/filter-value.tsx:411` · **deferred** — separate public-API or component-boundary refactor
- 145 · warning · `js-set-map-lookups` · `_components/filter-value.tsx:417` · **deferred** — measure bundle/runtime impact before changing
- 146 · warning · `unused-export` · `_components/filter-value.tsx:456` · **deferred** — separate public-API or component-boundary refactor
- 147 · warning · `js-set-map-lookups` · `_components/filter-value.tsx:462` · **deferred** — measure bundle/runtime impact before changing
- 148 · warning · `unused-export` · `_components/filter-value.tsx:514` · **deferred** — separate public-API or component-boundary refactor
- 149 · warning · `unused-export` · `_components/filter-value.tsx:537` · **deferred** — separate public-API or component-boundary refactor
- 150 · warning · `unused-export` · `_components/filter-value.tsx:551` · **deferred** — separate public-API or component-boundary refactor
- 151 · warning · `unused-export` · `_components/filter-value.tsx:573` · **deferred** — separate public-API or component-boundary refactor
- 152 · warning · `unused-export` · `_components/filter-value.tsx:683` · **deferred** — separate public-API or component-boundary refactor
- 153 · warning · `exhaustive-deps` · `_components/filter-value.tsx:689` · **follow-up** — inspect callback semantics; avoid mechanical dependency edits
- 154 · warning · `js-set-map-lookups` · `_components/filter-value.tsx:695` · **deferred** — measure bundle/runtime impact before changing
- 155 · warning · `unused-export` · `_components/filter-value.tsx:742` · **deferred** — separate public-API or component-boundary refactor
- 156 · warning · `exhaustive-deps` · `_components/filter-value.tsx:748` · **follow-up** — inspect callback semantics; avoid mechanical dependency edits
- 157 · warning · `js-set-map-lookups` · `_components/filter-value.tsx:754` · **deferred** — measure bundle/runtime impact before changing
- 158 · warning · `unused-export` · `_components/filter-value.tsx:801` · **deferred** — separate public-API or component-boundary refactor
- 159 · warning · `unused-export` · `_components/filter-value.tsx:843` · **deferred** — separate public-API or component-boundary refactor
- 160 · warning · `unused-export` · `_components/filter-value.tsx:870` · **deferred** — separate public-API or component-boundary refactor
- 161 · warning · `exhaustive-deps` · `_components/filter-value.tsx:943` · **follow-up** — inspect callback semantics; avoid mechanical dependency edits
- 162 · warning · `unused-export` · `_components/filter-value.tsx:1022` · **deferred** — separate public-API or component-boundary refactor
- 163 · warning · `js-combine-iterations` · `filter-package/core/columns/column-data-service.ts:51` · **deferred** — measure bundle/runtime impact before changing
- 164 · warning · `js-combine-iterations` · `filter-package/core/columns/column-data-service.ts:120` · **deferred** — measure bundle/runtime impact before changing
- 165 · warning · `js-combine-iterations` · `filter-package/core/columns/column-data-service.ts:216` · **deferred** — measure bundle/runtime impact before changing
- 166 · warning · `no-barrel-import` · `filter-package/hooks/use-data-table-filters.ts:22` · **deferred** — measure bundle/runtime impact before changing
- 167 · warning · `exhaustive-deps` · `filter-package/hooks/use-data-table-filters.ts:89` · **follow-up** — inspect callback semantics; avoid mechanical dependency edits
- 168 · warning · `unused-file` · `filter-package/integrations/tanstack-table/filter-fns.ts:0` · **deferred** — separate public-API or component-boundary refactor
- 169 · warning · `unused-file` · `filter-package/integrations/tanstack-table/index.ts:0` · **deferred** — separate public-API or component-boundary refactor
- 170 · warning · `js-index-maps` · `filter-package/integrations/tanstack-table/index.ts:17` · **deferred** — measure bundle/runtime impact before changing
- 171 · warning · `js-set-map-lookups` · `filter-package/lib/array.ts:4` · **deferred** — measure bundle/runtime impact before changing
- 172 · warning · `unused-export` · `filter-package/lib/array.ts:129` · **deferred** — separate public-API or component-boundary refactor
- 173 · warning · `js-set-map-lookups` · `filter-package/lib/array.ts:138` · **deferred** — measure bundle/runtime impact before changing
- 174 · warning · `unused-export` · `filter-package/lib/array.ts:175` · **deferred** — separate public-API or component-boundary refactor
- 175 · warning · `unused-export` · `filter-package/lib/array.ts:246` · **deferred** — separate public-API or component-boundary refactor
- 176 · warning · `unused-export` · `filter-package/lib/filter-fns.ts:217` · **deferred** — separate public-API or component-boundary refactor
- 177 · warning · `unused-export` · `filter-package/lib/helpers.ts:183` · **deferred** — separate public-API or component-boundary refactor
- 178 · warning · `unused-export` · `filter-package/lib/order-fns.ts:206` · **deferred** — separate public-API or component-boundary refactor
- 179 · warning · `no-barrel-import` · `filters.tsx:12` · **deferred** — measure bundle/runtime impact before changing
- 180 · warning · `no-barrel-import` · `preview.tsx:7` · **deferred** — measure bundle/runtime impact before changing

### @ui/geometric-orb

- 181 · warning · `rerender-lazy-ref-init` · `geometric-orb.tsx:72` · **deferred** — needs profiling or bundle evidence

### @ui/gradient-orb

- 182 · warning · `unused-dependency` · `package.json:0` · **fixed** — unused manifest entry and lock edge removed

### @ui/infinite-grid

- 183 · warning · `no-static-element-interactions` · `infinite-grid.tsx:456` · **follow-up** — needs destination, keyboard model, or iframe trust contract
- 184 · warning · `no-permanent-will-change` · `infinite-grid.tsx:479` · **deferred** — measure bundle/runtime impact before changing
- 185 · warning · `no-permanent-will-change` · `infinite-grid.tsx:500` · **deferred** — measure bundle/runtime impact before changing
- 186 · error · `require-reduced-motion` · `package.json:0` · **runtime fixed** — frame MotionProvider honors OS setting; isolated-package scan cannot see boundary
- 187 · warning · `use-lazy-motion` · `preview.tsx:3` · **deferred** — measure bundle/runtime impact before changing
- 188 · warning · `no-scale-from-zero` · `preview.tsx:10` · **deferred** — visual style choice; needs product-motion review
- 189 · error · `alt-text` · `preview.tsx:17` · **fixed** — verified in changed-scope scan

### @ui/ios-volume-slider

- 190 · warning · `use-lazy-motion` · `ios-volume-slider.tsx:3` · **deferred** — measure bundle/runtime impact before changing
- 191 · error · `require-reduced-motion` · `package.json:0` · **runtime fixed** — frame MotionProvider honors OS setting; isolated-package scan cannot see boundary

### @ui/light-dark-toggle

- 192 · warning · `use-lazy-motion` · `light-dark-toggle.tsx:1` · **deferred** — measure bundle/runtime impact before changing
- 193 · error · `require-reduced-motion` · `package.json:0` · **runtime fixed** — frame MotionProvider honors OS setting; isolated-package scan cannot see boundary
- 194 · warning · `button-has-type` · `preview.tsx:14` · **fixed** — verified in changed-scope scan

### @ui/like-button

- 195 · warning · `use-lazy-motion` · `like-button.tsx:5` · **deferred** — measure bundle/runtime impact before changing
- 196 · warning · `no-scale-from-zero` · `like-button.tsx:24` · **deferred** — visual style choice; needs product-motion review
- 197 · warning · `prefer-module-scope-static-value` · `like-button.tsx:45` · **deferred** — low-risk maintainability suggestion; separate cleanup
- 198 · warning · `no-array-index-as-key` · `like-button.tsx:66` · **deferred** — mostly static decorative lists; change only with stable domain key
- 199 · warning · `rerender-functional-setstate` · `like-button.tsx:163` · **deferred** — needs profiling or bundle evidence
- 200 · warning · `rerender-functional-setstate` · `like-button.tsx:166` · **deferred** — needs profiling or bundle evidence
- 201 · warning · `no-scale-from-zero` · `like-button.tsx:185` · **deferred** — visual style choice; needs product-motion review
- 202 · error · `require-reduced-motion` · `package.json:0` · **runtime fixed** — frame MotionProvider honors OS setting; isolated-package scan cannot see boundary

### @ui/radial-slider

- 203 · error · `require-reduced-motion` · `package.json:0` · **runtime fixed** — frame MotionProvider honors OS setting; isolated-package scan cannot see boundary
- 204 · warning · `use-lazy-motion` · `radial-slider.tsx:3` · **deferred** — measure bundle/runtime impact before changing

### @ui/sidebar

- 205 · warning · `unused-file` · `resizable-demo.tsx:0` · **deferred** — separate public-API or component-boundary refactor
- 206 · warning · `nextjs-no-img-element` · `sidebar.tsx:138` · **accepted** — portable content package; Next-only primitive would break copyability
- 207 · warning · `no-static-element-interactions` · `sidebar.tsx:239` · **follow-up** — needs destination, keyboard model, or iframe trust contract

### @ui/snail-timer

- 208 · warning · `button-has-type` · `preview.tsx:15` · **fixed** — verified in changed-scope scan
- 209 · warning · `rendering-svg-precision` · `snail-timer.tsx:65` · **deferred** — measure bundle/runtime impact before changing

### @ui/spinner-pixel-grid

- 210 · warning · `no-match-media-in-state-initializer` · `spinner-pixel-grid.tsx:222` · **follow-up** — plausible defect; verify affected behavior before edit
- 211 · warning · `only-export-components` · `spinner-pixel-grid.tsx:305` · **deferred** — separate public-API or component-boundary refactor
- 212 · warning · `only-export-components` · `spinner-pixel-grid.tsx:305` · **deferred** — separate public-API or component-boundary refactor

### @ui/spreadsheet

- 213 · warning · `no-static-element-interactions` · `components/memoized-table-body.tsx:60` · **follow-up** — needs destination, keyboard model, or iframe trust contract
- 214 · warning · `no-static-element-interactions` · `components/memoized-table-body.tsx:77` · **follow-up** — needs destination, keyboard model, or iframe trust contract
- 215 · warning · `no-static-element-interactions` · `components/resize-handle.tsx:88` · **follow-up** — needs destination, keyboard model, or iframe trust contract
- 216 · warning · `no-static-element-interactions` · `components/spreadsheet.tsx:132` · **follow-up** — needs destination, keyboard model, or iframe trust contract
- 217 · warning · `no-static-element-interactions` · `components/spreadsheet.tsx:155` · **follow-up** — needs destination, keyboard model, or iframe trust contract
- 218 · warning · `exhaustive-deps` · `lib/use-spreadsheet-handlers.ts:280` · **follow-up** — inspect callback semantics; avoid mechanical dependency edits

### @ui/tooltip-grid

- 219 · error · `require-reduced-motion` · `package.json:0` · **runtime fixed** — frame MotionProvider honors OS setting; isolated-package scan cannot see boundary
- 220 · warning · `use-lazy-motion` · `tooltip.tsx:35` · **deferred** — measure bundle/runtime impact before changing
- 221 · warning · `no-chain-state-updates` · `tooltip.tsx:172` · **accepted** — React 19 batches these state updates; no measured extra render
- 222 · warning · `exhaustive-deps` · `tooltip.tsx:174` · **follow-up** — inspect callback semantics; avoid mechanical dependency edits
- 223 · warning · `exhaustive-deps` · `tooltip.tsx:184` · **follow-up** — inspect callback semantics; avoid mechanical dependency edits
- 224 · error · `no-layout-property-animation` · `tooltip.tsx:320` · **fixed** — verified in changed-scope scan
- 225 · error · `no-layout-property-animation` · `tooltip.tsx:321` · **fixed** — verified in changed-scope scan
- 226 · error · `no-layout-property-animation` · `tooltip.tsx:322` · **fixed** — verified in changed-scope scan
- 227 · error · `no-layout-property-animation` · `tooltip.tsx:330` · **fixed** — verified in changed-scope scan
- 228 · error · `no-layout-property-animation` · `tooltip.tsx:331` · **fixed** — verified in changed-scope scan
- 229 · error · `no-layout-property-animation` · `tooltip.tsx:332` · **fixed** — verified in changed-scope scan
- 230 · error · `no-unguarded-browser-global-in-render-or-hook-init` · `tooltip.tsx:340` · **fixed** — verified in changed-scope scan
- 231 · error · `no-layout-property-animation` · `tooltip.tsx:341` · **fixed** — verified in changed-scope scan
- 232 · error · `no-layout-property-animation` · `tooltip.tsx:342` · **fixed** — verified in changed-scope scan
- 233 · error · `no-layout-property-animation` · `tooltip.tsx:343` · **fixed** — verified in changed-scope scan
- 234 · error · `no-unguarded-browser-global-in-render-or-hook-init` · `tooltip.tsx:351` · **fixed** — verified in changed-scope scan
- 235 · error · `no-layout-property-animation` · `tooltip.tsx:352` · **fixed** — verified in changed-scope scan
- 236 · error · `no-layout-property-animation` · `tooltip.tsx:353` · **fixed** — verified in changed-scope scan
- 237 · error · `no-layout-property-animation` · `tooltip.tsx:354` · **fixed** — verified in changed-scope scan

### @ui/voice-dictator

- 238 · error · `require-reduced-motion` · `package.json:0` · **runtime fixed** — frame MotionProvider honors OS setting; isolated-package scan cannot see boundary
- 239 · warning · `use-lazy-motion` · `voice-dictator.tsx:4` · **deferred** — measure bundle/runtime impact before changing
- 240 · warning · `no-giant-component` · `voice-dictator.tsx:47` · **deferred** — separate public-API or component-boundary refactor
- 241 · warning · `prefer-use-effect-event` · `voice-dictator.tsx:353` · **follow-up** — inspect callback semantics; avoid mechanical dependency edits

### @ui/wireframe-orb

- 242 · warning · `unused-dependency` · `package.json:0` · **accepted** — required peer of @react-three/postprocessing
