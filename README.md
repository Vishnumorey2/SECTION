# Income Tax Section Mapper

An offline, client-side React and TypeScript reference app for searching the
provided Income Tax Act, 1961 to Income Tax Act, 2025 spreadsheet.

## Run locally

```sh
npm install
npm run dev
```

Run the production build and focused Redux search tests with:

```sh
npm run build
npm test
```

## Source data

`src/data/sectionMappings.json` contains all 896 data rows from the linked
spreadsheet tab. `sourceColumns` preserves its first row, and every mapping
keeps its complete 24-cell `sourceCells` array, including blank and unusual
values. The source columns with labels are `Income Tax Act, 1961` and
`Income Tax Act, 2025`; the remaining cells are exposed as source notes rather
than being guessed to be descriptions or change classifications.

Search ignores letter case and whitespace in old-Act cell values and returns
all matching source rows. An empty new-Act cell is not treated as proof that no
equivalent exists.

## Redux data flow

The JSON dataset initializes `sectionMappingSlice` outside its reducers. The
search form dispatches `setSearchQuery` as the user types and `searchSection`
on submit. The reducer stores the first selected mapping, search status, and a
deduplicated recent-query history; selectors return every matching mapping for
the results list. `clearSearch` leaves history intact, while
`clearSearchHistory` clears it independently.

## Component structure

- `src/app/store.ts` configures the Redux Toolkit store; `hooks.ts` exports
  typed React Redux hooks.
- `src/features/sectionMapping/` contains the data types, slice, selectors,
  and reducer/search tests.
- `src/components/` contains the search form, paired old/new entry cards,
  source-note display, and search history.
- `src/pages/Dashboard.tsx` composes the responsive dashboard and source
  attribution.

The spreadsheet has no dedicated old/new heading, description, or changes
columns. The app preserves its wording and shows additional cells as unclassified
source notes instead of inventing section descriptions or legal
classifications.
