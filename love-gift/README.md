# Love Gift Website For Manshi Yadav

This is a static HTML/CSS/JavaScript romantic gift website. Open `index.html` in a browser, or host the whole `love-gift` folder on any static host.

## Customize The Main Details

Open `js/script.js` and edit the `LOVE_CONFIG` object at the very top:

```javascript
const LOVE_CONFIG = {
  name: "Manshi Yadav",
  specialDate: "ADD_DATE_HERE",
  song: {
    title: "Romantic Manshi Theme",
    artist: "A soft love melody",
    file: "music/romantic-manshi-theme.wav"
  },
  video: {
    title: "A Few Seconds Of Us 🎬",
    file: "videos/our-video.mp4",
    poster: "images/video-poster.svg",
    caption: "Some memories are better watched than explained."
  },
  photos: [
    "images/photo-placeholder.svg"
  ],
  finalMessage: "I love you, Manshi. Today, tomorrow and always."
};
```

## Replace Photos

Put your real photos inside the `images` folder, then update `LOVE_CONFIG.photos`.

Example:

```javascript
photos: [
  "images/photo1.jpg",
  "images/photo2.jpg",
  "images/photo3.jpg"
]
```

You can also edit each memory caption in `LOVE_CONFIG.memories`.

## Replace Music

The site includes an original romantic instrumental theme at:

```text
music/romantic-manshi-theme.wav
```

To use a different song, place it in the `music` folder and change this line in `LOVE_CONFIG.song`:

```javascript
file: "music/your-file-name.mp3"
```

Browsers require the visitor to click play before audio can start.

## Replace Video

Place your video at:

```text
videos/our-video.mp4
```

Or change this line in `LOVE_CONFIG.video`:

```javascript
file: "videos/your-video-name.mp4"
```

You can also change the section title, poster image, and caption in `LOVE_CONFIG.video`. MP4 and WebM files are supported.

## Edit Timeline

In `js/script.js`, edit `LOVE_CONFIG.timeline`. Each item has:

```javascript
["Chapter label", "Title", "Description"]
```

## Edit The Letter

In `js/script.js`, search for `setupTypewriter()`. Replace the text inside the `text` constant with your own letter.

## Files

```text
love-gift/
|-- index.html
|-- css/
|   |-- style.css
|-- js/
|   |-- script.js
|-- images/
|   |-- photo-placeholder.svg
|   |-- video-poster.svg
|-- videos/
|   |-- our-video.mp4
|-- music/
|   |-- romantic-manshi-theme.wav
|-- README.md
```

## Notes

- The site works without external animation libraries.
- It respects `prefers-reduced-motion`.
- The gallery, timeline, music, video, secret room, gift reveal, question scene, and constellation are all interactive.
