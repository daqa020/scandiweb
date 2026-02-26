# 🛒 Scandiweb Junior Developer Test Task

A full-stack e-commerce single-page application built as part of the **Scandiweb Junior Developer** selection process.

---

## 📸 Screenshots

### Product Listing Page (PLP)
![Product Listing Page](docs/screenshots/plp.png)

### Product Details Page (PDP) with Cart Overlay
![Product Details Page with Cart](docs/screenshots/pdp-cart.png)

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19 (Class Components), React Router v7, CSS Modules, Vite |
| **Backend** | PHP 8.1+, GraphQL (webonyx/graphql-php), FastRoute |
| **Database** | MySQL 5.6 (via Docker) |
| **Package Manager** | Composer (PHP), npm (JS) |

---

## ✨ Features

- **Product Listing Page (PLP)** — Browse all products or filter by category (All / Clothes / Tech)
- **Product Details Page (PDP)** — View product images via gallery carousel, read descriptions, select attributes (size, color, capacity…)
- **Attribute Selection** — Text and swatch attribute types supported; must select all attributes before adding to cart
- **Cart Overlay** — Persistent mini-cart accessible from the header; shows items, selected attributes, quantity controls, total price, and a Place Order button
- **Add to Cart** — Hover quick-add on listing cards; full add on product page
- **Place Order** — Submits the order via GraphQL mutation and clears the cart
- **GraphQL API** — All data (categories, products, attributes, prices) served via a custom PHP GraphQL endpoint

---

## 📁 Project Structure

```
scandiweb/
├── frontend/                  # React SPA
│   ├── src/
│   │   ├── components/
│   │   │   ├── AttributeSelector/   # Text & swatch attribute UI
│   │   │   ├── CartOverlay/         # Mini-cart dropdown
│   │   │   ├── Header/              # Nav + cart icon + category links
│   │   │   ├── HtmlParser/          # Safe HTML description renderer
│   │   │   ├── ProductCard/         # PLP card with quick-add
│   │   │   ├── ProductGallery/      # PDP image carousel
│   │   │   └── Toast/               # Notification toasts
│   │   ├── context/
│   │   │   └── CartContext.jsx      # Global cart state (React Context)
│   │   ├── graphql/
│   │   │   ├── client.js            # Lightweight GraphQL client
│   │   │   └── queries.js           # All GQL queries & mutations
│   │   ├── hoc/
│   │   │   ├── withCart.jsx         # HOC injecting cart context
│   │   │   └── withRouter.jsx       # HOC wrapping useNavigate/useParams
│   │   ├── pages/
│   │   │   ├── CategoryPage.jsx     # PLP
│   │   │   └── ProductPage.jsx      # PDP
│   │   └── utils/
│   │       └── helpers.js           # Currency formatter, etc.
│   └── index.html
│
├── src/                       # PHP Backend
│   ├── Controller/            # Request router & GraphQL executor
│   ├── Database/              # PDO connection singleton
│   ├── GraphQL/               # Schema, types, queries, mutations
│   └── Models/                # Product, Category, Order, Attribute models
│
├── public/
│   └── index.php              # Entry point
│
├── schema.sql                 # MySQL database schema
├── composer.json              # PHP dependencies
└── .env.example               # Environment variable template
```

---

## 🚀 Getting Started

### Prerequisites

- PHP 8.1+
- Composer
- Docker (for MySQL 5.6)
- Node.js 18+ & npm

> **Why Docker for MySQL?**
> MySQL 5.6 is EOL and no longer available in Ubuntu's official package repositories.
> Running it via Docker is the cleanest cross-platform solution.

---

### 1. Clone the repository

```bash
git clone https://github.com/daqa020/scandiweb.git
cd scandiweb
```

### 2. Backend setup

```bash
# Install PHP dependencies
composer install

# Copy environment config
cp .env.example .env
```

Edit `.env` with your database credentials:

```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=scandiweb_store
DB_USER=root
DB_PASS=your_password
```

### 3. Start MySQL 5.6 via Docker

```bash
# Pull and run MySQL 5.6 container
docker run -d \
  --name scandiweb-mysql \
  -e MYSQL_ROOT_PASSWORD=root \
  -e MYSQL_DATABASE=scandiweb_store \
  -p 3306:3306 \
  mysql:5.6
```

Then import the schema:

```bash
# Wait a few seconds for MySQL to start, then:
docker exec -i scandiweb-mysql mysql -uroot -proot scandiweb_store < schema.sql
```

Optionally seed with sample data:

```bash
php seed.php
```

> Update `.env` with:
> ```
> DB_HOST=127.0.0.1
> DB_PORT=3306
> DB_USER=root
> DB_PASS=root
> ```

### 4. Start the PHP dev server

```bash
php -S localhost:8000 -t public/
```

The GraphQL API will be available at `http://localhost:8000/graphql`.

---

### 5. Frontend setup

```bash
cd frontend
npm install
npm run dev
```

The React app will be available at `http://localhost:5173`.

---

## 🔌 GraphQL API

The API exposes the following operations:

### Queries

| Query | Description |
|---|---|
| `categories` | List all product categories |
| `category(name)` | Fetch products in a category |
| `product(id)` | Fetch a single product with full details |

### Mutations

| Mutation | Description |
|---|---|
| `placeOrder(items)` | Place an order with selected products and attributes |

**Example query:**

```graphql
{
  category(name: "all") {
    name
    products {
      id
      name
      inStock
      brand
      gallery
      prices {
        amount
        currency { symbol label }
      }
      attributes {
        id
        name
        type
        items {
          id
          displayValue
          value
        }
      }
    }
  }
}
```

---

## ⚙️ Production Build

```bash
# Build the React frontend
cd frontend
npm run build
```

The built files in `frontend/dist/` can be served by Nginx or Apache alongside the PHP backend.

---

## 🧪 Design Decisions

- **Class Components** — following Scandiweb's preference for class-based React components
- **No Redux** — cart state is managed via React Context API to keep things lean
- **CSS Modules** — scoped styles per component, no external UI libraries
- **Custom GraphQL Client** — a lightweight `fetch`-based client instead of Apollo, keeping the bundle small
- **HOC Pattern** — `withCart` and `withRouter` HOCs allow class components to consume hooks and context cleanly

---

## 📄 License

This project was created as a technical assessment submission for Scandiweb and is **not intended for commercial use**.
