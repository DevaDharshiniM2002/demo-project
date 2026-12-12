# PITOR – React E-Commerce Store

## Run
```
npm install
npm run dev
```

## Features
- Home: hero banner, perks strip, categories, best sellers
- Products: search, category / price / rating filters, sorting, pagination (state kept in the URL)
- Product details: gallery, description, quantity, add to cart / buy now, related products
- Cart: quantity update, remove, clear, live totals (shipping, 8% tax), persisted in localStorage
- Checkout: validated customer form, order summary, order confirmation
- Responsive: desktop, tablet and mobile breakpoints

## Structure
- `src/context/CartContext.jsx` – Context API + useReducer + localStorage
- `src/context/useCartDetails.js` – joins cart with product data and calculates totals
- `src/data/products.js` – mock catalogue (swap `image` for real URLs if desired)
- `src/components/` – reusable UI (ProductCard, Pagination, QuantityControl, OrderSummary…)
- `src/pages/` – route pages

## Backend (Express + MongoDB)
```
cd server
npm install
cp .env.example .env     # set MONGO_URI (local MongoDB or Atlas)
npm run seed             # loads the 24 products into MongoDB
npm run dev              # API on http://localhost:5000
```
Then run the frontend in another terminal (`npm run dev`); Vite proxies `/api` to the server.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/products?q&category&max&rating&sort&page&limit` | Search, filter, sort, paginate |
| GET | `/api/products/:id` | Product details |
| POST | `/api/orders` | Create order (prices recalculated server-side) |
| GET | `/api/orders/:orderNumber` | Fetch an order |
| GET | `/api/health` | Health check |

Cart stays in localStorage (per the brief); orders and products live in MongoDB.
For deployment set `VITE_API_URL` (frontend) and `CLIENT_ORIGIN` (server).
