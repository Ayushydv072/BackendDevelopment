# Theory — Experiments 7 & 8 (Combined): ES6, DOM Manipulation, and Event Handling

## Part A: ES6 Features
- Block-scoped `let` and `const` (replacing `var`).
- Arrow functions (`=>`), template literals (`` `${}` ``), array/object destructuring, spread & rest (`...`), default parameters, ES6 `class` inheritance, enhanced object literals, and `Promise` / `async` / `await`.

## Part B: DOM Manipulation
- Selecting elements (`getElementById`, `querySelector`, `querySelectorAll`).
- Safe text updates via `textContent` (preventing XSS from `innerHTML`).
- Dynamic creation (`createElement`, `append`, `replaceChildren`), `classList`, and `dataset` attributes.

## Part C: Event Handling
- `addEventListener()` supports multiple handlers and clean separation from HTML.
- Event propagation phases: Capturing &rarr; Target &rarr; Bubbling (`stopPropagation()`, `preventDefault()`).
- **Event Delegation:** Attaching one listener to a parent (`ul#taskList`) and inspecting `event.target.closest('li')` handles dynamically added elements efficiently.

- **Lab Implementation:** [LAB/Exp07_08_ES6_DOM_Events](../LAB/Exp07_08_ES6_DOM_Events/README.md)
