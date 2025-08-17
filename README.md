
# React UI Assignment (React + TypeScript + Tailwind + Storybook)

This repository contains two UI components built per the internship assignment:

- **InputField**: flexible input with label, helper and error text; states (disabled, invalid, loading); variants (filled, outlined, ghost); sizes (sm, md, lg); optional **clear button** and **password show/hide**; light/dark theme support.
- **DataTable**: tabular display with column sorting, row selection (single or multiple), loading state, and empty state.

## Tech Stack
React • TypeScript • TailwindCSS • Storybook • Vitest + Testing Library

## 🚀 Get Started

```bash
# 1) Install dependencies
npm install

# 2) Run the demo app
npm run dev

# 3) Run Storybook (component docs + playground)
npm run storybook

# 4) Run tests
npm test
```

The demo app lives in `src/App.tsx` and shows both components together. Toggle **dark mode** using the button at the top.

## 🧩 Components

### InputField
**Props (as required by the assignment)**

```ts
interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: 'filled' | 'outlined' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}
```

**Extras implemented**

- `loading?: boolean` — shows spinner
- `clearable?: boolean` — adds a clear button
- `passwordToggle?: boolean` (use with `type="password"`) — show/hide password
- Accepts all native `<input>` props (via `InputHTMLAttributes`) except conflicting ones; supports light/dark via Tailwind `dark:` classes.

Accessiblity: uses `aria-invalid`, `aria-describedby`, associated `<label>` and IDs for helper/error texts.

### DataTable

**Props (as required by the assignment)**

```ts
export interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
}
```

**Extras implemented**

- `selectionMode?: 'single' | 'multiple'` — choose single (radio) or multiple (checkbox) selection
- `rowKey?: (row, index) => string | number` — custom row key
- `emptyMessage?: string` — custom empty state message

Sorting: click the column header to cycle **asc → desc → none**. Selection calls `onRowSelect` with selected rows.

## 📘 Documentation

- Storybook stories are under `src/stories/` with multiple scenarios (states, variants, sizes, loading, empty, selection modes, and custom render).
- The Storybook preview automatically includes Tailwind styles.

## ✅ Tests

- `tests/InputField.test.tsx` — renders label/help, invalid error, clear button behavior.
- `tests/DataTable.test.tsx` — sorts on header click and toggles selection.
- Vitest + @testing-library/react + jsdom are configured in `vite.config.ts` and `vitest.setup.ts`.

## 🌐 Deploy Storybook (Chromatic/Vercel)

- **Chromatic**: 
  1. `npm run build-storybook`
  2. Create a Chromatic project and publish from CI or locally with their CLI.
- **Vercel**: Deploy the repo; configure the build command `npm run build` and the output dir `dist`. For Storybook, use `npm run build-storybook` and output dir `storybook-static`.

## 📁 Structure

```text
.
├─ .storybook/            # Storybook config
├─ src/
│  ├─ components/
│  │  ├─ InputField.tsx
│  │  └─ DataTable.tsx
│  ├─ stories/
│  │  ├─ InputField.stories.tsx
│  │  └─ DataTable.stories.tsx
│  ├─ App.tsx
│  ├─ main.tsx
│  └─ index.css
├─ tests/
│  ├─ InputField.test.tsx
│  └─ DataTable.test.tsx
├─ index.html
├─ package.json
├─ postcss.config.js
├─ tailwind.config.js
├─ tsconfig.json
├─ vite.config.ts
└─ vitest.setup.ts
```

---

**Notes**

- The component APIs strictly include the props specified in the assignment, plus small extensions for optional features (password toggle, loading, selection mode) while keeping backward compatibility.
- Styling is clean and modern using Tailwind. The table is responsive (`overflow-x-auto`) and the components include basic ARIA attributes.
