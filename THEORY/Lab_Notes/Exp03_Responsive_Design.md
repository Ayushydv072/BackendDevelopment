# Theory — Experiment 3: Responsive Web Design

## Viewport & Fluid Layouts
Mobile browsers default to a ~980px virtual viewport unless `<meta name="viewport" content="width=device-width, initial-scale=1.0">` is set.

## Breakpoints & Media Queries
- `<= 480px`: Small phones (single-column layout, stacked nav).
- `<= 768px`: Tablets (2-column grid).
- `<= 1024px`: Small laptops (3-column grid).
- `> 1024px`: Desktops (4-column grid).
- `@media (prefers-color-scheme: dark)`: Adapts colors to the OS theme preference.

## Flexbox vs CSS Grid
- **Flexbox:** 1D alignment (best for navigation bars and single-axis rows).
- **Grid:** 2D rows and columns (best for responsive card grids and page layouts).

- **Lab Implementation:** [LAB/Exp03_Responsive_HTML_CSS](../LAB/Exp03_Responsive_HTML_CSS/README.md)
