# ADR: High-Performance Global Task Management

## Status
Accepted

## Context
The application needs to handle a large dataset (200+ items) fetched from an external API while maintaining smooth UI performance and providing a centralized state management system for potential cross-component interaction.

## Decisions

### 1. Global State with Context API
We implemented `TaskContext` to serve as the "Single Source of Truth" for the application.
- **Why**: Standard React state (useState) in a single component becomes difficult to manage if other screens (like a "Summary" or "Home" stats) need access to the same data.
- **Implementation**: Used `useMemo` for the context value and `useCallback` for setter functions to prevent "Re-render Hell" (circular update loops).

### 2. Custom Hook Orchestration (`useTasks`)
We created a custom hook to separate "How we get data" from "How we show data."
- **Why**: Keeps the `Dashboard.jsx` clean and focused purely on layout.
- **Benefit**: The hook handles the sync between the `useFetch` (network layer) and the `TaskContext` (state layer) automatically.

### 3. Data Virtualization (`react-window`)
Instead of rendering 200 `<tr>` elements, we use a "windowing" technique.
- **How**: Only the ~8 rows visible on the screen are actually present in the DOM.
- **Why**: Browsers struggle with many DOM nodes. Virtualization reduces memory usage and ensures scrolling stays at a locked 60fps.
- **Technical Note**: We used `react-window` v2.2.5, which uses a more modern API (`rowComponent`, `rowCount`, `rowHeight`) compared to older versions.

### 4. Semantic Refactoring
Renamed components and routes (Screen 1 → Dashboard, Screen 2 → TaskDetails).
- **Why**: Code readability. "Screen 1" is a placeholder; "Dashboard" is a domain concept.

## Consequences

### Positive
- **Performance**: Near-instant rendering even if the dataset grows to 10,000 items.
- **Developer Experience**: Logical separation of concerns makes the app easier to debug.
- **Scalability**: New components can simply call `useTaskContext()` to get current task data without props-drilling.

### Negative
- **Complexity**: New developers must understand the Context/Hook flow.
- **Fixed Height**: Virtualization requires the list container to have a height (defined in `Dashboard.jsx` as `90vh`) to calculate which rows to show.

## Summary Checklist
- [x] Load 200 items via API
- [x] Store items in Global Context
- [x] Render visible items only (Virtualized)
- [x] Custom hook for logic separation
