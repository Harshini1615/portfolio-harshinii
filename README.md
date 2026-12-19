# Sri Harshini Botcha — Data Science Portfolio

A dark, glassmorphic personal portfolio built for hackathon applications, showcasing Data Science coursework, an analytics internship, projects, and certifications.

## Structure
```
.
├── index.html      # Page content
├── css/style.css   # Styling, layout, scroll-reveal states
└── js/script.js    # Active nav highlighting + scroll-reveal animation
```

## Relay demo

[Open the live incident desk](https://portfolio-harshinii.vercel.app/relay/) · [Relay source and tests](https://github.com/Harshini1615/relay-incident-desk)

The homepage and other projects keep their original links. The Relay client is served at `/relay/`, with its Express API at `/api/relay`. Each visitor has a temporary practice session. Use fictional details.

## Running locally

Open `index.html` to view the portfolio. To work on the simulator locally, use the linked Relay repository and follow its setup instructions.

## Deployment

Vercel runs `node scripts/build.mjs` on Linux. The script copies the portfolio assets and builds a pinned, tested commit of Relay. To deploy a new Relay version, update `revision` in that file after its tests pass. Only `site/` is published as static content. The MongoDB binary and Express bundle stay in the function runtime.

## Credits

Fonts from Google Fonts include Space Grotesk, Inter and Caveat.
