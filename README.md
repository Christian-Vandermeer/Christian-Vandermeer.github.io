# christian-vandermeer.github.io

Portfolio for Christian Vandermeer, Mechatronics & Robotics Engineering at Queen's University (mre @ QU).

Live at https://christian-vandermeer.github.io/

## Pages

| File | Page |
|------|------|
| `index.html` | Home: introduction, selected work, coursework notes |
| `work.html` | Every project, each with its photos, drawings or video |
| `experience.html` | Work and leadership roles |
| `coursework.html` | ELEC 425 lab notes, ELEC 475 (coming), relevant courses |
| `about.html` | Bio, education, skills, awards, contact |

All pages share `style.css` and `main.js` (plays the silent clips only while they're on screen, and not at all for visitors who prefer reduced motion). The header and footer are repeated in each page, so a nav change has to be made in all five files.

## Media

Web-ready files live in `media/`. Keep photos around 1,000 px wide and clips short, silent and under ~1 MB. The originals in `images/` aren't used by the site.

To make a new clip from a phone video:

```bash
ffmpeg -ss 2 -t 8 -i input.MOV -an -vf "scale=540:-2,fps=30" -c:v libx264 -crf 27 -pix_fmt yuv420p -movflags +faststart media/name.mp4
ffmpeg -ss 1 -i media/name.mp4 -frames:v 1 -q:v 4 media/name.jpg
```

When the ELEC 475 repository is public, replace the "Coming soon" text on `index.html` and the dashed note on `coursework.html` with a link.
