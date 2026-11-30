# Solar System Simulator

An interactive 3D model of the Solar System, from the Sun out to the Oort cloud. Runs entirely in the browser: no build step and no dependencies apart from Google Fonts.

- **Real orbits:** the planets, Ceres, Pluto, Eris, Haumea, Makemake and Halley's Comet sit on their real 3D orbits, tilted at their true angles. They are positioned for today's date, and you can run time from real time up to about 14 years per second, or backwards.
- **Data for every body:** size, mass, density, gravity, temperature, live distance and orbital speed, rotation (shown on a spinning globe) and axial tilt.
- **16 major moons** in their parents' equatorial planes.
- **Asteroid belt, Kuiper belt and Oort cloud** drawn with realistic structure and a sparse, honest density.
- **Display options:** compressed or true distances, enlarged or true sizes, and Top, Tilted or Edge-on views.

## Run locally

Open `index.html` directly in a browser, or serve the folder:

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy to GitHub Pages

1. Create a new repository on GitHub, for example `solar-system-sim`.
2. Push these files to the root of the `main` branch:
   ```sh
   git init
   git add .
   git commit -m "Solar System Simulator"
   git branch -M main
   git remote add origin https://github.com/<your-username>/solar-system-sim.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages**. Under **Build and deployment**, set **Source** to *Deploy from a branch*, choose **main** and **/ (root)**, and click **Save**.
4. After a minute or so the site is live at `https://<your-username>.github.io/solar-system-sim/`.

The empty `.nojekyll` file tells GitHub Pages to serve the files as they are, without running Jekyll.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure |
| `styles.css` | Styles |
| `app.js` | Orbit maths, rendering and controls |
| `favicon.svg` | Browser-tab icon |

## Data sources

NASA Planetary Fact Sheet; JPL mean orbital elements (J2000); IAU pole directions. Dwarf planet and comet positions come from their perihelion dates and are approximate. Moon positions along their orbits are illustrative; their periods and distances are real.
