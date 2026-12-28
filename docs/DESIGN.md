# Portfolio design

Exact sizes and components for the site. `SPEC.md` covers behavior and wording. `docs/design.png` shows how it looks.

If they disagree: `SPEC.md` wins on behavior and wording, and this file wins on looks.

## 1. Colors

| Token | Dark | Light |
|---|---|---|
| `--bg` | `#1c1c1c` | `#f0f0f0` |
| `--panel` | `#2b2b2b` | `#ffffff` |
| `--ink` | `#d9d9d9` | `#3a3a3a` |
| `--line` | `#5a5a5a` | `#b8b8b8` |
| `--accent` | `#fb3376` | `#c4124f` |

- Text on `--accent` uses `--bg`.
- Don't use `--accent` for text on `--panel`.
- No other colors, shadows, or gradients.

## 2. Type

Red Hat Display everywhere.

| Style | Size | Weight | Line height | Letter spacing |
|---|---|---|---|---|
| Answer | `clamp(32px, 4.2vw, 54px)` | 700 | 1.1 | -0.025em |
| Featured project name | `clamp(34px, 4.2vw, 54px)` | 800 | 1.05 | -0.025em |
| Question, smaller project name | 30px | 800 | 1.2 | -0.01em (question only) |
| Footer line | 28px | 800 | 1.25 | 0 |
| Email | 21px | 700 | 1.55 | 0 |
| Topic | 20px | 700 | 1.55 | 0 |
| Featured project text | 20px | 500 | 1.55 | 0 |
| Body | 18px | 500 | 1.55 | 0 |

## 3. Layout

```text
+--------------------------------------------------+
| Raul Gutierrez     Resume GitHub LinkedIn [Mode] |
|                                                  |
| Intro                  Answer, large             |
| What are you hiring    ------------------------- |
| for?                   Label   What I did        |
| [ Topic, selected ]    ------------------------- |
| [ Topic ]              Label   What I did        |
| [ Topic ]                                        |
|--------------------------------------------------|
| Featured project             Smaller project     |
| Text                         Text                |
| [Live demo] Read the code    Read the code       |
|--------------------------------------------------|
| Hiring for something else?   email               |
+--------------------------------------------------+
```

- Content is at most 1080px wide, centered. Side padding is `clamp(20px, 4vw, 40px)`.
- Picker and projects each have two columns, 72px apart.
- The narrow column is `flex: 1 1 280px`. The wide one is `flex: 2 1 460px`.
- Below about 880px, the columns stack. The picker goes above the answer.
- The projects section's background runs the full width of the window.

| Section | Top | Bottom | Gap when stacked |
|---|---|---|---|
| Header | 32px | 32px | 8px |
| Picker | 56px | 80px | 40px |
| Projects | 72px | 72px | 56px |
| Footer | 64px | 72px | 12px |

## 4. Components

### Header
- Name on the left, weight 800. Everything else on the right, 28px apart.
- Links are underlined, with 10px of padding above and below.

### ThemeButton
- A 20px sun or moon icon in `--ink`, centered in a 44px square.
- 2px `--line` border, 4px corners, no fill.

### TopicPicker
- Intro: at most 34 characters wide, 28px below it.
- Question: the page's `h1`, 18px below it.
- One button per topic, stacked with no gap, filling the column.

| Topic button | Background | Text |
|---|---|---|
| Normal | None | `--ink` |
| Selected | `--accent` | `--bg` |

Each is at least 54px tall, with 18px side padding, left-aligned text, a 1px `--line` top border, and square corners.

### Answer
- Text in `--accent`, 32px below it.
- Each evidence row has 16px of padding above and below, and a 1px `--line` top border.
- The label is 150px wide, weight 800, with 28px beside it. On narrow screens, it sits above the text.
- With two columns, keep at least 520px of height so the page doesn't jump. When stacked, remove that minimum.

### FeaturedProject
- Name, then text (18px above, 20px below, at most 52 characters wide), then links 28px apart.
- With no demo link, show only "Read the code".

### ProjectCard
- Name, then text (14px above, 12px below), then "Read the code".
- No border or background. It isn't a boxed card.

### Links and buttons
- **Main button:** `--accent` fill, `--bg` text, weight 800, 13px by 24px padding, 4px corners, no underline. Used only for the live demo.
- **Text link:** `--ink`, underlined. In projects, weight 800.
- **Hover:** the underline thickens to 3px.
- **Keyboard focus:** 3px outline in the element's text color, 4px away from it.

### Footer
- Line on the left and email on the right, 48px apart. They stack on a phone.

## 5. Fix these when building

The mockup took a few shortcuts. Don't copy them:

- `<main>` should contain both the picker and the projects.
- The mode button should follow the system setting on the first visit.
- Projects come from `src/content.ts`, so Multi-Docker is the featured one at launch.
