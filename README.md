# Manash: video editing portfolio
Plain HTML, CSS and JS. No build step.

## Put it online
Drag this folder onto app.netlify.com/drop, or import it into Vercel. Then, in index.html, replace YOUR-DOMAIN with your address so the WhatsApp link preview shows the image.

## Swap videos and posters
Replace videos/video-1.mp4 to video-10.mp4 and posters/poster-1.jpg to poster-10.jpg, keeping the names. Change labels in config.js.
Compress new videos first:

    ffmpeg -i in.mp4 -vf scale=720:1280 -c:v libx264 -crf 28 -c:a aac -movflags +faststart video-1.mp4

The hero loop is videos/hero.mp4 (short, silent). The link preview image is posters/og.jpg.

## Change prices, text and WhatsApp number
Edit config.js. The page title and link preview text are in index.html.

## Client messages
Images are posters/review-1.jpg to 3; text is under reviews in config.js. Use real messages only, with numbers hidden.
