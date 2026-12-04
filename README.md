# Release Board

A static website listing movies and TV shows (all genres) that are in cinemas, streaming now or coming soon, with a live countdown to each premiere. No build step, no dependencies.

## Files

- `index.html` – the page (styles are inside it)
- `movies.js` – the list of titles (edit this to add or change things)
- `app.js` – the logic (filters, search, countdowns)
- `README.md` – this file

## Publish on GitHub Pages

1. Create a repository and upload all 4 files to the main folder.
2. Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. After a minute the site is at `https://YOUR-NAME.github.io/REPO-NAME/`.
4. After updating files, hard-refresh with Ctrl+Shift+R.

## Add a title

Open `movies.js` and add a line inside `window.RELEASES`:

```js
{ t: "Title", d: "2027-05-28", k: "movie", g: ["Action", "Sci-Fi"], by: "Studio, cast, notes." },
```

- `k` is `"movie"` or `"tv"`
- `g` genres: Action, Adventure, Animation, Comedy, Crime, Drama, Family, Fantasy, Horror, Romance, Sci-Fi, Thriller
- No date yet? Use `d: null, when: "2027"` and it goes to "Date not announced yet".
- `clash: "Other title"` marks two releases on the same day.
- Change `window.UPDATED` at the top when you re-check dates.

Movies show as "In cinemas now" for 49 days after release, TV shows as "Now streaming" for 30 days (`IN_CINEMAS_DAYS` and `STREAMING_DAYS` in `app.js`).

Last checked: 4 December 2026. Dates can change.
