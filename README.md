## Detailed Project Approach

This project was designed to demonstrate the creation of reusable, customizable React components and modern styling techniques. Below is an outline of our development approach:

1. **Component-First Architecture**  
   - Broke down the UI into two core components: **InputField** and **DataTable**.  
   - Ensured each component is self-contained, accepts props for configuration, and emits events (e.g., input change, row select).

2. **InputField Component Design**  
   - **Variants & Sizes:** Implemented three sizes (`sm`, `md`, `lg`) to accommodate different form designs.  
   - **Interactive Features:**  
     - _Clearable:_ “X” button to reset the input value.  
     - _Password Toggle:_ Eye icon to switch between text and password.  
   - **Validation States:**  
     - _Invalid:_ Red border and error message when validation fails.  
     - _Disabled:_ Field can be disabled until prerequisites are met.  
   - **User Guidance:** Helper text below the input to guide users.

3. **DataTable Component Design**  
   - **Sorting:** Default alphabetical sort on the **Name** column; sortable headers for other columns.  
   - **Selection:** Checkbox per row, with a detailed list of selected users shown below the table.  
   - **Loading & Empty States:** Visual feedback during data operations and a message when no rows exist.  
   - **Accessibility:** Used semantic HTML `<table>`, ARIA attributes, and keyboard navigation support.

4. **Theming & Styling**  
   - **TailwindCSS v3:** Rapid utility-first styling, configured with a custom `tailwind.config.js`.  
   - **Light/Dark Mode:** React state toggle to switch themes; CSS variables and Tailwind classes for smooth transitions.  
   - **Responsive Layout:** CSS Grid and Flexbox to ensure usability on mobile and desktop.

5. **State Management & Data Flow**  
   - **React Hooks:** `useState` for form inputs, table data, selected rows, and theme state.  
   - **Derived Data:** `useMemo` to maintain a sorted copy of user data without mutating original state.  
   - **Form Handling:** Centralized validation function to enforce required fields and string types before submission.

6. **Dev Workflow & Tooling**  
   - **TypeScript:** Strong typing for props, state, and utility functions.  
   - **PostCSS & Autoprefixer:** Automated vendor prefixing.  
   - **Git & GitHub:** Version control with clear commits and a structured README.  
   - **CI/CD Ready:** Project structure and scripts compatible with Vercel, Netlify, or GitHub Pages.
