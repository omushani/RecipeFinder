# Grimoire · Personalized Recipe Finder

**[Open the live demo](https://omushani.github.io/Grimoire/)** · [Demo source](docs/) · [React client](src/) · [Express API](server/)

Search by ingredients, narrow the results by cuisine and cooking time, and adjust quantities for the number of people eating.

## Try it in a minute

1. Search for **paneer** and open Smoky Paneer Tikka.
2. Increase the serving count from two to three. The paneer quantity changes from 250 g to 375 g.
3. Tick off ingredients as you cook, or save the recipe with the heart and find it under **Saved**.

## Two ways to run Grimoire

| | Public demo | Full-stack development app |
| --- | --- | --- |
| Interface | HTML, CSS and JavaScript | React and Material UI |
| Recipes | Nine bundled recipes across five cuisines | Spoonacular client and a separate Edamam search route |
| Favourites | Browser local storage | Express and MongoDB with JWT authentication |
| Requirements | Modern browser | Node.js, npm, MongoDB and API credentials |

### Public demo

Open `docs/index.html` or run `python -m http.server 8000 --directory docs` and visit http://localhost:8000. GitHub Pages serves the root of the [gh-pages branch](https://github.com/omushani/Grimoire/tree/gh-pages). Keep it in sync with the contents of `docs/` when publishing changes. The food images are AI-generated illustrations. Favourites are specific to the browser and device.

### Full-stack development app

Run `npm install` from the repository root. Start MongoDB and create a local `.env` file with these settings.

```dotenv
MONGODB_URI=mongodb://127.0.0.1:27017/recipe-finder
JWT_SECRET=replace_with_a_long_random_secret
REACT_APP_SPOONACULAR_API_KEY=your_development_key
EDAMAM_APP_ID=your_edamam_app_id
EDAMAM_APP_KEY=your_edamam_app_key
```

Run `npm run server` in one terminal and `npm start` in another. The API defaults to port 5001 and the client to port 3000. Set `REACT_APP_API_URL` to override the client’s default API base of `http://localhost:5001/api`.

Keep the environment file out of version control. React embeds client environment variables in browser bundles. Move Spoonacular requests behind the backend before deploying the full-stack version with a private key.
