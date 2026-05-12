# Client Details Guide

Edit `weddingConfig.js` for each client. Most client work should only require this file.

Key fields:

- `brideName`, `groomName`, `coupleNickname`
- `weddingDate`, `weddingDay`, `weddingTime`
- `heroPhoto`, `bride.photo`, `groom.photo`, `gallery`
- `story`, `coupleMessage`, `specialMessage`
- `events`
- `venue.name`, `venue.address`, `venue.mapsLink`, `venue.image`
- `livestream.link`, `livestream.embedUrl`
- `contacts`
- `socialLinks`

Image options:

- Use full hosted image URLs, like the current sample Unsplash URLs.
- Or place files in the `public` folder and use paths like `/clients/anaya/hero.jpg`.

Recommended workflow:

1. Duplicate the existing config values.
2. Replace client names, date, venue, contacts, and messages.
3. Replace photos.
4. Run `npm.cmd run build` before delivery.
