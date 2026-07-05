# Hezekiah Visual Novel

A short educational visual novel about King Hezekiah, built with Monogatari v2.8.0 for a True Jesus Church Religious Education lesson.

## Features

- Home language menu for English, Japanese, Simplified Chinese, and Traditional Chinese
- Bible-check quiz branches between scenes
- Blurred background art to avoid showing clear faces
- Adjustable dialogue font size from 20pt to 100pt
- Keyboard and on-screen controls for returning from settings to the game

## Running Locally

Start a simple static file server from this folder:

```sh
python3 -m http.server 8000
```

Then open:

```text
http://127.0.0.1:8000/index.html
```

## GitHub Pages

This project can be deployed directly to GitHub Pages because it is a static site. In the GitHub repository settings, enable Pages from the `main` branch and the `/` root folder.
