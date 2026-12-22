# AURELIS · Watch storefront and 3D configurator

[Live demo](https://aurelis-watch-studio.vercel.app/) · [Browse all 30 watches](https://aurelis-watch-studio.vercel.app/shop) · [Customize a watch](https://aurelis-watch-studio.vercel.app/customizer)

Explore five collections in a midnight navy and champagne gold storefront. Compare illustrated watches by material and price, save favorites, or build a custom watch and see the price change as you select components.

The public demo uses a local catalog. Checkout shows an order preview without collecting payment or placing an order. Browsers without WebGL 2 get a 2D watch preview.

## Run the public demo locally

Use Node.js 22.12+ with npm. The showcase build runs without the API or MongoDB.

```sh
cd client
npm ci
npm run build -- --mode showcase
npm run preview
```

## Try the configurator

1. Browse `/shop` or go directly to `/customizer`.
2. Choose a case material, dial color and strap. Compare the preview and price as you change options.
3. Select **Export snapshot** in the 3D viewer or the 2D fallback to download a PNG. The exported file follows the pattern `AURELIS-<slug>-custom.png`.
4. Add the configuration to the cart and review the selected materials.

### Check the 2D export

In a browser without WebGL 2, choose a distinctive strap and dial combination. Export the snapshot and open the PNG. Check that the colors match the preview and the visible watch stays the same size during export. The [export handler](client/src/components/customizer/WatchConfigurator.tsx#L107) renders a scaled copy of the SVG for this path.

## Run the full stack locally

Use Node.js 22.12+ with npm, a WebGL-capable browser and a local MongoDB instance. Start each terminal at the repository root.

**Terminal 1 · API**

Create `server/.env` locally with `MONGODB_URI=mongodb://127.0.0.1:27017/aurelis`. Use a development database and keep credentials out of Git.

```sh
cd server
npm install
npm start
```

Open [the health endpoint](http://localhost:5000/api/health) to check the HTTP server. Check the terminal separately for MongoDB connection errors.

**Terminal 2 · storefront**

```sh
cd client
npm ci
npm run dev
```

Open the URL printed by Vite. Keep the API on port 5000 for local development. The [catalog context](client/src/context/ProductContext.tsx) calls that port directly, even when the [Axios client](client/src/services/api.ts) uses a different `VITE_API_URL`.

## Code guide

| Area | Implementation |
| --- | --- |
| Showcase catalog and illustrations | [Collection](client/src/data/collection.ts) |
| Homepage and carousel | [HomePage](client/src/pages/HomePage.tsx) |
| Options, pricing and PNG export | [WatchConfigurator](client/src/components/customizer/WatchConfigurator.tsx) |
| Scene and camera | [WatchViewer](client/src/components/3d/WatchViewer.tsx) |
| Watch geometry and materials | [WatchModel](client/src/components/3d/WatchModel.tsx) |
| Storefront routes | [App](client/src/App.tsx) |
| Express routes and startup | [API server](server/server.js) |

## Client checks

From `client/`, run `npm run lint` for Oxlint and `npm run build` for TypeScript and Vite. Use `npm run preview` to inspect the built client locally.
