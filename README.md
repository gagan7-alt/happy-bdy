# Happy Birthday Website

A romantic birthday website for your girlfriend, with her photo, a birthday wish, a love letter, and three small games.

## What is inside

- **Hero**: her photo in an arch frame with a birthday greeting, under twinkling fairy lights.
- **Make a wish**: tap the cake to blow out the candles and get a confetti surprise.
- **Love letter**: a romantic Happy Birthday message.
- **Games**
  - Match the hearts (memory card game)
  - Catch the love (catch falling hearts in 30 seconds)
  - Us quiz (5 questions about the two of you)

## Folder structure

```
birthday-website/
├── index.html      page structure and the letter text
├── style.css       all colours, fonts and layout
├── script.js       games, confetti, fairy lights and settings
├── images/
│   └── her.jpg     her photo
└── README.md
```

## How to personalise it

1. Open `script.js`. At the top, edit the `CONFIG` block:
   - `herName`: her name
   - `yourName`: your name (shown at the end of the letter)
   - `wishMessage`: the message after she blows out the candles
   - `quiz`: your own questions, options and the correct answer (`answer` counts from 0)
2. Open `index.html` and edit the letter paragraphs inside the `letter` section to add your own memories.
3. To change the photo, replace `images/her.jpg` with another image of the same name, or change the `src` in `index.html`.
4. To change colours, edit the variables at the top of `style.css`.

## How to run

Just double-click `index.html` to open it in your browser. No installation is needed.
The fonts load from Google Fonts, so connect to the internet for the best look.

## How to put it online (free)

1. Create a GitHub repository and upload all the files (keep the `images` folder).
2. Go to **Settings > Pages**, choose the `main` branch and the root folder, then save.
3. In a minute your site will be live at `https://<your-username>.github.io/<repo-name>/`.
4. Send her the link on her birthday.

## Tips

- Open it on her phone before she does, to make sure everything looks right.
- Plan the moment: send the link at midnight, or show it to her in person.

Made with love.
