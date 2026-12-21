# AURELIS · 3D watch configurator

A watch storefront where shoppers can compare designs, customize a watch in 3D and download a PNG of their configuration. The React client renders the model in the browser and the Express API connects to MongoDB.

## Try the configurator

1. Browse `/shop` or go directly to `/customizer`.
2. Choose a case material, dial color and strap. Compare the preview and price as you change options.
3. Download a snapshot. The exported file follows the pattern `AURELIS-<slug>-custom.png`.
4. Add the configuration to the cart and review the selected materials.

## Run locally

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
| Options, pricing and PNG export | [WatchConfigurator](client/src/components/customizer/WatchConfigurator.tsx) |
| Scene and camera | [WatchViewer](client/src/components/3d/WatchViewer.tsx) |
| Watch geometry and materials | [WatchModel](client/src/components/3d/WatchModel.tsx) |
| Storefront routes | [App](client/src/App.tsx) |
| Express routes and startup | [API server](server/server.js) |

## Client checks

From `client/`, run `npm run lint` for Oxlint and `npm run build` for TypeScript and Vite. Use `npm run preview` to inspect the built client locally.
