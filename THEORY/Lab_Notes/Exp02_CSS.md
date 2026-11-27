# Theory — Experiment 2: Cascading Style Sheets (CSS)

## Types of CSS & Priority
1. **Inline CSS (`style="..."`):** Highest specificity (`1000`), applied directly on elements.
2. **Internal CSS (`<style>` in `<head>`):** Applies to a single HTML document.
3. **External CSS (`<link rel="stylesheet" href="...">`):** Reusable across multiple pages and cacheable (recommended).

## Specificity Hierarchy
`!important` > Inline (`1000`) > ID (`100`) > Class / Attribute / Pseudo-class (`10`) > Element / Pseudo-element (`1`).

## Core Topics
- **Box Model:** Content &rarr; Padding &rarr; Border &rarr; Margin (`box-sizing: border-box` includes padding and border inside `width`).
- **Selectors:** Element, class, ID, universal, descendant (`A B`), child (`A > B`), adjacent sibling (`A + B`), general sibling (`A ~ B`), attribute (`[type="email"]`), pseudo-classes (`:hover`), and pseudo-elements (`::first-letter`).
- **Modern Layouts:** Flexbox (1D row/column) and CSS Grid (2D rows and columns).
- **Motion:** `transition` for state changes and `@keyframes` for multi-step animations.

- **Lab Implementation:** [LAB/Exp02_CSS](../LAB/Exp02_CSS/README.md)
