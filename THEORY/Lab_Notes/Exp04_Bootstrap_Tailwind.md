# Theory — Experiment 4: Bootstrap vs Tailwind CSS

## Two Design Philosophies
| Aspect | Bootstrap 5 | Tailwind CSS |
|---|---|---|
| Approach | Component-based (`.card`, `.btn`, `.navbar`) | Utility-first (`flex`, `p-6`, `rounded-xl`) |
| Grid System | 12-column responsive grid (`col-md-6 col-lg-4`) | CSS Grid/Flex utilities (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`) |
| Customization | Override Sass variables | Configure `tailwind.config.js` |
| Production Size | Larger unless unused CSS is purged | Very small (~3 KB) after purging unused utilities |

- **Lab Implementation:** [LAB/Exp04_Bootstrap_Tailwind](../LAB/Exp04_Bootstrap_Tailwind/README.md)
