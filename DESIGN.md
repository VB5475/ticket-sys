# Ticketing System — Design System

**Source of truth:** Horizon Enterprise IMS (`react-erp-portal-master`)  
**Applies to:** every screen, prompt, component, and pixel in this project  
**Stack:** React 19, Vite, vanilla CSS + CSS custom properties, Lucide icons, React Router. No TypeScript. No UI kit. No Tailwind.

This file is the binding design contract. If a new screen, control, or layout is not described here, match the closest ERP pattern below rather than inventing a new look. The ticketing prototype document defines **which screens and fields** exist. This file defines **how they look and behave**.

---

## 1. Visual theme and atmosphere

Clinical enterprise density (**7/10**). Cool navy-and-steel family. Light chrome. Tight spacing. Restrained motion (`150ms ease`). Surfaces are flat white cards on a cool grey-blue canvas. Shadows are whisper-soft. Corners are barely rounded (4–6px). The product should feel like the IMS portal: compact, precise, operational — never consumer-app, never marketing.

**Density:** high. Base type is **13px**. Grid rows are ~32px. Top bar is 44px. Form controls are 30–32px tall.  
**Variance:** low. Symmetric grids, aligned labels, repeated panel headers.  
**Motion:** static-restrained. Hover tints, 1px lifts on action buttons, modal fade. No bounce, no neon, no decorative illustration.

Do **not** copy the generic bright-blue ticketing mockups from the prototype Word file. Those mockups specify fields and flows only.

---

## 2. Color palette and roles

Use these tokens from `src/theme/enterprise.css`. Never hardcode a new brand color.

| Role | Name | Hex | Token | Used for |
|------|------|-----|-------|----------|
| Primary | Navy Anchor | `#1e4a7a` | `--primary` | Titles, primary buttons, active chrome, frozen column headers |
| Primary hover | Deep Navy | `#00335f` | `--primary-hover` | Primary button hover |
| Primary wash | Ice Blue | `#eef4fa` | `--primary-lighter` / `--bg-tint` | Hover rows, tinted chips, header gradient end |
| Primary tint | Powder Blue | `#d3e3ff` | `--primary-light` | Selected/env badges |
| Accent | Bright Ocean | `#0660a7` | `--accent` | Child-grid pinned headers, secondary emphasis |
| Secondary | Steel Blue | `#226db4` | `--secondary` | KPI icons, readonly accents |
| Sidebar start | Deep Harbor | `#0f2d4a` | `--navy-dark` | Sidebar gradient top, login ground |
| Sidebar end | Mid Harbor | `#1a3a5c` | `--navy-mid` | Sidebar gradient bottom |
| Canvas | Cool Mist | `#e8eef4` | `--bg` | App background |
| Surface | Paper White | `#ffffff` | `--surface` | Cards, top bar, inputs |
| Hairline | Cool Line | `#d8dee6` | `--border` | Card borders, grid lines |
| Control line | Steel Line | `#c3c6d0` | `--border-dark` | Input borders |
| Ink | Near Black | `#161c21` | `--text` | Body text. Never `#000000` |
| Secondary ink | Graphite | `#42474f` | `--text-secondary` | Labels, muted body |
| Muted ink | Slate | `#737780` | `--text-muted` | Placeholders, empty states |
| Danger | Signal Red | `#d93025` | `--danger` | Errors, required marks, close |
| Success | Forest | `#089949` | `--success` | Confirmations, save (action-bar) |
| Warning | Amber | `#e37400` | `--warning` | Cancel, in-progress, medium priority |
| Readonly wash | Sky Label | `#dceaf7` | `--col-readonly-bg` | Readonly field/column headers |
| Readonly body | View Field Wash | `#e6f1fc` | `--field-view-bg` | Locked/autofill inputs |
| Editable body | Muted Grey | `#f0f2f6` | `--col-editable-body` | Editable grid cells |
| Base grid header | Neutral Header | `#e4e8ee` | `--col-base-header-bg` | Neutral grid headers |
| Base grid body | Neutral Base | `#eef1f5` | `--col-base-bg` | Neutral grid body |

**Sidebar text:** `rgba(255,255,255,0.72)` idle, `#ffffff` active.  
**Sidebar active item:** `linear-gradient(90deg, #2f6fdb 0%, #1e56b3 100%)` with `3px` left rail `#7fb2ff`.  
**Banned:** purple accents, neon glows, bright consumer blues (`#0d6efd` / `#1a73e8` as brand), pure black, large rounded-2xl cards, colored page headers like the prototype mockups.

### Status / priority badges

| State | Background | Text |
|-------|------------|------|
| Danger / High / Overdue | `#fee2e2` | `#b91c1c` |
| Warning / Medium / Pending | `#fef3c7` | `#92400e` |
| Success / Closed / Active | `#d1fae5` | `#065f46` |
| Neutral / Draft | `#f1f5f9` | `--text-muted` |
| Info / Allocated | `#dceaf7` | `#1a4572` |

Badges: `2px 8px` padding, `2px` radius, `10px` / `700` / capitalize.

---

## 3. Typography

- **Family:** Inter (400 / 500 / 600 / 700), fallback `system-ui, sans-serif`. Loaded from Google Fonts in `index.html`.
- **Base:** 13px / 1.3 / `--text`
- **Small:** 12px (`--font-size-sm`)
- **Extra small:** 11px (`--font-size-xs`)
- **Top-bar page title:** 15px / 700 / `--primary`
- **Panel title:** 12px / 700 / `--primary` / capitalize
- **Form label:** 11px / 700 / `--primary` / capitalize / `letter-spacing: 0.03em`
- **Grid header:** 10px / 700 / `--text-secondary` / capitalize / `letter-spacing: 0.04em`
- **Grid cell:** 12px
- **KPI value:** 18px / 700 / `--primary`
- **Sidebar item:** 15px / 500
- **Sidebar brand:** 15px / 600 / white
- Numbers in dense tables: tabular lining where possible

Hierarchy is weight + color, never huge display type. No marketing headlines inside the shell.

---

## 4. Geometry, depth, spacing

| Token | Value | Meaning |
|-------|-------|---------|
| `--radius` / `--radius-sm` | 4px | Buttons, inputs, badges, sidebar logo |
| `--radius-lg` | 6px | Cards, panels, modals |
| `--shadow-sm` | `0 1px 2px rgb(0 0 0 / 0.04)` | Cards at rest |
| `--shadow` | `0 2px 4px rgb(0 0 0 / 0.05)` | Default lift |
| `--shadow-md` | dual 4px/16px 5% | Sidebar, hover cards |
| `--shadow-lg` | `0 4px 12px rgb(0 0 0 / 0.08)` | Modals |
| `--transition` | `150ms ease` | All hover/focus |
| Workspace padding | `12px 16px` fill pages, `16px` default | |
| Panel gap | `12px` | Between KPI, filters, grids |
| Form cell padding | `8px 14px` | Master form cells |
| Scrollbar | 4px, thumb `--border` | |

Focus ring: `border-color: var(--primary)` + `box-shadow: 0 0 0 2px rgba(30, 74, 122, 0.12)`.  
Error ring: `0 0 0 2px rgba(220, 38, 38, 0.15)` + `--danger` border.

---

## 5. Application shell

Authenticated pages use `.ent-shell`:

```
[ Sidebar 220px navy gradient ] [ Top bar 44px white ]
                                 [ Content canvas --bg ]
```

- Full viewport, `overflow: hidden`. Content scrolls inside `.ent-content`.
- Sidebar: logo tile 32px white, brand “Ticketing”, search field, grouped nav, collapse to 64px.
- Nav groups: Overview, Tickets, Work Queue, Reports, Masters (admin).
- Active link uses the bright-blue gradient + left rail. Hover: `rgba(163, 201, 255, 0.12)`.
- Top bar: hamburger (mobile), page title from `PageHeaderContext`, profile name/id/avatar, logout.
- Login is **outside** the shell: full-bleed navy ground (`#0a1f35`), centered glass card, Inter, same tokens.

Pages set the top-bar title with `usePageHeader({ title, subtitle })`. Titles are never duplicated as giant in-page H1s. In-page panels use the 12px panel title strip.

---

## 6. Page patterns

Every authenticated page is a `.workspace-page`. List and dashboard pages add `.workspace-page--fill`.

### 6.1 Dashboard
KPI strip (4 cards, 72px tall) + recent-work grid. KPI card: label 11px/700, value 18px/700 primary, 40px icon tile `rgba(34,109,180,0.08)`.

### 6.2 Master list (User Master, Project Master)
This is the ERP master pattern — **list first, form in a modal**. Do not render masters as full-page marketing forms.

```
.workspace-page.workspace-page--fill
  section.list-panel
    ListPanelHeader  (title, Add, search, row count, rows-per-page)
    DataGrid
Master form Modal (size md/lg)
  2-column 1px-gutter form grid
  footer: Save (primary) + Cancel
```

### 6.3 Transaction / entry (Generate Ticket)
Same master-form field language, presented as a full page card because it is a transaction, not a master:

```
.workspace-page
  .form-card
    header strip (icon + “Generate Ticket”)
    2- or 3-column form grid
  ActionBar: Save (green) + Cancel (amber)
```

Autogenerated Ticket No. and Ticket Date are locked: background `--field-view-bg`, text `--field-view-text`.

### 6.4 Work-queue grids (Allocation, Reporting, My Tickets, Track, Reports)
List panel + DataGrid. Row actions are compact navy buttons (26–28px). Inline editable cells (allocation remarks, receiver) use the editable-cell language: white input, `--col-editable-input-border`.

### 6.5 Track Ticket
Filter strip (ticket no / project / status) above a result panel. Selected ticket opens a detail card: locked view fields + status timeline. Empty search uses `.workspace-empty`.

### 6.6 Reporting action modal
Triggered from the Reporting grid. Modal title “Ticket Reporting Action”. Body shows ticket identity in a readonly wash. Footer/actions:

| Action | Variant |
|--------|---------|
| Continue | primary navy |
| Send Back | warning amber |
| Action Taken | success green |
| Generate New Call | secondary steel |
| Cancel | ghost / cancel |

---

## 7. Component stylings

### Buttons
- Height 28–32px, radius 4px, 11–12px / 600–700, Lucide icon 13–14px.
- **Primary / Add:** fill `--primary`, white text.
- **Save (action bar):** green gradient `linear-gradient(135deg, #22c55e, #16a34a)`.
- **Save (modal):** fill `--primary`.
- **Cancel (action bar):** amber text on `--orange-light`.
- **Cancel (modal):** white, `--border-dark` stroke, secondary text.
- **Row action:** navy fill or navy outline, 26px, 11px type.
- Disabled: `opacity: 0.5`, `cursor: not-allowed`. No neon glow.

### Cards / panels
- White surface, 1px `--border`, radius 6px, `--shadow-sm`.
- Header strip: `#f4f6f9`, 40px min height, 12px/700 primary title, optional 14px icon.
- No heavy drop shadows. No colored full-width page banners from the prototype mockups.

### Inputs / forms
- Label above control. Required mark is a danger asterisk after the label (` *` or `.field-required-mark`).
- Input height 30px, 13px / 500, 1px `--border-dark`, radius 4px, 10px horizontal padding.
- Textarea min-height 64px, same chrome, vertical resize.
- Locked / autofill: `--field-view-bg` + `--field-view-text`.
- Select: same as input, chevron via `--chevron-svg`.
- Date: native `type="date"` styled as the same 30px control (prototype calendar affordance is preserved by the native picker).
- Toggle: 40×22 pill, off `#e2e8f0`, on `--primary`.
- Checkbox: 15px, `accent-color: var(--primary)`.
- Radio: same accent.
- Multi-select / user binding: chips on `--primary-lighter` with dismiss ×, plus a select to add.
- Validation: red border + 12px danger message under the field. Do not use browser `alert()`.
- Master forms: 2-column CSS grid with 1px `--border` gutters (hairline cell dividers), each cell white.

### Data grid
- Card shell `.ng-card`.
- Header row: `--bg-tint` or `--col-base-header-bg`, 10px/700 secondary labels.
- Action column header may be `--primary` with white text.
- Body 12px, 32px row height, hairline bottom border, even rows `#fafbfc`, hover `--primary-lighter`.
- Footer: pagination “Showing x to y of z” + page buttons. Active page is `--primary` fill white text.
- Empty: `.workspace-empty` dashed border, muted icon + one sentence.

### Modal
- Overlay `rgba(15, 23, 42, 0.55)` + `blur(4px)`.
- Dialog radius 6px, header `#f4f6f9`, title 15px/700 primary, close 32px bordered icon.
- Escape closes. Overlay click does **not** dismiss by default.
- Sizes: sm 480, md 700, lg 960.

### Action bar
Sticky bottom of entry pages. White, top border, 30px buttons, 6px gap. Save green, Cancel amber.

### Notifications
In-app toast, top-right, 13px, success/danger/info. Auto-dismiss ~3s. Never `window.alert`.

### Loader
Centered Lucide spinner in `--primary` with 13px secondary label. No generic page-blocking branding.

---

## 8. Layout principles

1. Desktop-first ERP workspace. Sidebar stays; content fills remaining width.
2. One primary action per toolbar. Secondary actions sit to the right of search.
3. Forms align on a 2- or 3-column grid. Full-width only for description, email, and multi-bind fields.
4. Whitespace is tight: 12px page padding, 8px form-cell padding, 6px button gaps.
5. Every element occupies its own zone. No overlapping decorative layers except modal overlays.
6. Mobile (<900px): sidebar becomes a drawer; form grids collapse to 1 column; list toolbars wrap.
7. Use CSS Grid for page/form/KPI layouts. Flex for toolbars and inline controls.

---

## 9. Ticketing screens (from prototype) mapped to ERP patterns

Prototype screenshots define fields and workflow. Render them with the patterns above.

| Screen | Route | Pattern | Fields / actions |
|--------|-------|---------|------------------|
| Login | `/login` | ERP login card | User code, password. Mock users. |
| Dashboard | `/` | KPI + grid | Open / Pending allocation / In progress / Closed. Recent tickets. |
| My Tickets | `/my-tickets` | List grid | Tickets raised by or assigned to the signed-in user. |
| Generate Ticket | `/generate-ticket` | Entry form | Ticket No. (auto, locked), Ticket Date (TranDate, locked), Project, Module, Form Name, Description, Priority, Ticket Type, Expected Date. Save / Cancel. |
| Track Ticket | `/track-ticket` | Filter + detail | Lookup by ticket no. Status timeline. |
| Reports | `/reports` | Filter + grid | Date range, project, status, priority. Export is mock (CSV download of current rows). |
| Allocation Dashboard | `/allocation` | Editable work queue | Action, Sr.No, Ticket Date, Client, Project, Module, Form Name, Sender, Allocation Remarks, Receiver. Allocate. |
| Reporting Dashboard | `/reporting` | Work queue + modal | Action Reporting. Modal: Continue, Send Back, Action Taken, Generate New Call, Cancel. |
| User Master | `/users` | Master list + modal | User Code, User Name (autofill), Password, Date of Joining, Department, Verify Password, Work for Projects, Is Admin, Email, User Type. |
| Project Master | `/projects` | Master list + modal | Code, Name, Client Name, Is Active, Project-wise User Binding. |

### Cascades
- Module options depend on Project.
- Form Name options depend on Module.
- Receiver list is users bound to that project.
- User Name autofills from User Code when a matching mock employee exists; otherwise the operator types the name.

### Ticket lifecycle (mock)
1. Generate → status `Pending Allocation`.
2. Allocate (receiver + remarks) → status `Allocated`.
3. Reporting Continue → `In Progress`.
4. Send Back → `Sent Back` (returns to allocation queue).
5. Action Taken → `Closed`.
6. Generate New Call → opens Generate Ticket prefilled from the current ticket.

### Mock session
Data lives in memory (React context) for the browser session. Refresh restores the seed dataset. There is no API.

Demo logins (password `Welcome@123`):
- `JOHN` — John Doe, Admin
- `SARAH` — Sarah Smith, Developer
- `DAVID` — David Miller, Developer
- `KET` — Ket Bhai, Support

---

## 10. File and code conventions

Mirror the ERP portal:

```
src/
  theme/                 tokens + shared component CSS
  layout/AppShell.jsx    sidebar + top bar
  context/               session, page header, ticket store, toasts
  data/mockData.js       seed records
  components/ui|grid|list|forms
  pages/<screen>/        page + page CSS
```

- JSX, not TSX. Named CSS files next to components.
- Class names follow ERP BEM: `ent-shell`, `ent-sidebar__link`, `list-panel__header`, `ng-card`, `action-btn--save`, `um-form-label`.
- Icons: Lucide, 13–16px in chrome, 14px in panel titles.
- Do not import styles or components from `react-erp-portal-master` at runtime. Recreate the pattern in this repo.

---

## 11. Anti-patterns (do not ship)

- Prototype mockup chrome: bright blue top nav, rounded-2xl cards, large drop shadows, pill Save buttons.
- Purple, neon, Inter-less system UI, or Tailwind utility soup.
- Full-page master forms without a list.
- `alert()` / `confirm()` for validation.
- Giant 24–32px page titles inside the content area (the 15px top-bar title is the page title).
- Consumer dashboard widgets, gradient KPI cards, or illustration empty states.
- Inventing colors outside the token table.

---

## 12. Prompt checklist

When generating or editing any screen in this project:

1. Read this file first.
2. Use shell + workspace page + the matching pattern from §6.
3. Use tokens from §2 only.
4. Use shared components (`ListPanelHeader`, `DataGrid`, `FormField`, `Modal`, `ActionBar`, `KpiStrip`).
5. Keep mock data in `src/data/mockData.js` / `TicketStore`.
6. Match 13px Inter density. If it looks like a marketing site, it is wrong. If it looks like Horizon IMS, it is right.