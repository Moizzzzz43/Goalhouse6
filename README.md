# GOALHOUSE — Football Jersey Store

A responsive React + Vite e-commerce demonstration for a university React assignment. Includes a 12-item fan jersey catalogue, product details, URL-based search and filters, persistent cart, validated demo checkout, contact form, React Router, Context API, and optional football team API data.

## Run locally

1. Install Node.js (18+ recommended).
2. Open this folder in VS Code.
3. Open Terminal and run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (usually `http://localhost:5173`).

Create a production build with `npm run build`; preview it with `npm run preview`.

## Deploy to GitHub and Vercel

1. Create a new GitHub repository named `goalhouse`.
2. In this folder run:

```bash
git init
git add .
git commit -m "Build GOALHOUSE jersey store"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/goalhouse.git
git push -u origin main
```

3. Sign in to Vercel, choose **Add New → Project**, import the repository, and keep the detected Vite settings (`npm run build`, output folder `dist`).
4. Deploy. `vercel.json` rewrites direct route requests to the React app so pages such as `/shop` and `/cart` work after refresh.

## Main concepts to explain

- `src/data/products.js`: array of product objects; the app uses `map`, `filter`, `find`, and sorting.
- `src/context/ShopContext.jsx`: Context API shares cart state and actions across pages. `useEffect` saves cart changes to LocalStorage.
- `src/App.jsx`: React Router maps URLs to page components without full browser reloads.
- `src/components`: reusable Navbar, Footer, Hero, ProductCard, Loading and jersey illustration components.
- `src/pages`: Home, Shop, Product Details, Cart, Checkout, About, Contact and Not Found screens.
- `src/hooks/useProducts.js`: `useEffect` + `fetch` requests English Premier League teams from TheSportsDB; loading, error and fallback states are handled. The shop does not depend on this request.
- Checkout and contact forms use controlled inputs and frontend validation. They are demonstrations only: no payment is processed and no form is transmitted to a backend.

## Notes

- Product artwork is generated as local SVG-based jersey illustrations so the catalogue does not rely on fragile third-party product image links. Club/player names are used for fan-merchandise identification only. GOALHOUSE does not claim official licensing or affiliation.
- Delivery is PKR 250 below PKR 10,000 and free at/above PKR 10,000.
- Cart data is stored in browser LocalStorage under `goalhouse-cart`.
- The API uses TheSportsDB's public test key endpoint. If it is unavailable, sample team entries are shown and the store remains usable.
