# SCANDIWEB Junior Full-Stack Developer Test — Implementation Plan



> **Project**: eCommerce SPA with PHP 8.1+ GraphQL backend + React (class components) frontend  

> **Repo**: `c:\Users\PC\Documents\GitHub\scandiweb`  

> **Deploy**: `root@172.233.40.200` → `/var/www/scandiweb`  

> **Status**: ✅ DEPLOYED & VERIFIED — http://scandiweb.daqa.web/



---



## PHASE 1 — Project Scaffolding



| # | Task | Status | Notes |

|---|------|--------|-------|

| 1.1 | Clone starter carcass (Mr0Bread/fullstack-test-starter) | ✅ | FastRoute + webonyx/graphql-php |

| 1.2 | Add `vlucas/phpdotenv` to composer.json | ✅ | For DB config |

| 1.3 | Create `.env` and `config/database.php` | ✅ | DB_HOST, DB_NAME, DB_USER, DB_PASS |

| 1.4 | Create Vite React app in `frontend/` | ✅ | `npm create vite@latest` with react template |

| 1.5 | Install frontend deps: `react-router-dom` | ✅ | No Apollo — plain fetch client |

| 1.6 | Set up folder structure (backend + frontend) | ✅ | See structure below |

| 1.7 | Create `.gitignore` for full project | ✅ | vendor/, node_modules/, .env, dist/ |



### Target Backend Structure

```

scandiweb/

├── public/

│   └── index.php                 # Entry point (from starter)

├── src/

│   ├── Controller/

│   │   └── GraphQL.php           # GraphQL endpoint (rewrite starter)

│   ├── Models/

│   │   ├── AbstractModel.php

│   │   ├── Category.php

│   │   ├── Product/

│   │   │   ├── AbstractProduct.php

│   │   │   ├── ClothesProduct.php

│   │   │   └── TechProduct.php

│   │   ├── Attribute/

│   │   │   ├── AbstractAttribute.php

│   │   │   ├── TextAttribute.php

│   │   │   └── SwatchAttribute.php

│   │   ├── Price.php

│   │   ├── Currency.php

│   │   └── Order.php

│   ├── GraphQL/

│   │   ├── TypeRegistry.php

│   │   ├── Types/

│   │   │   ├── QueryType.php

│   │   │   ├── MutationType.php

│   │   │   ├── CategoryType.php

│   │   │   ├── ProductType.php

│   │   │   ├── AttributeSetType.php

│   │   │   ├── AttributeType.php

│   │   │   ├── PriceType.php

│   │   │   └── CurrencyType.php

│   │   └── Resolvers/

│   │       ├── CategoryResolver.php

│   │       ├── ProductResolver.php

│   │       ├── AttributeResolver.php

│   │       └── OrderResolver.php

│   └── Database/

│       └── Connection.php

├── config/

│   └── database.php

├── schema.sql

├── seed.php

├── composer.json

├── .htaccess

└── .env

```



### Target Frontend Structure

```

frontend/

├── src/

│   ├── components/

│   │   ├── Header/

│   │   │   ├── Header.jsx

│   │   │   └── Header.module.css

│   │   ├── CartOverlay/

│   │   │   ├── CartOverlay.jsx

│   │   │   └── CartOverlay.module.css

│   │   ├── ProductCard/

│   │   │   ├── ProductCard.jsx

│   │   │   └── ProductCard.module.css

│   │   ├── ProductGallery/

│   │   │   ├── ProductGallery.jsx

│   │   │   └── ProductGallery.module.css

│   │   ├── AttributeSelector/

│   │   │   ├── AttributeSelector.jsx

│   │   │   └── AttributeSelector.module.css

│   │   └── HtmlParser/

│   │       └── HtmlParser.jsx

│   ├── pages/

│   │   ├── CategoryPage.jsx

│   │   ├── CategoryPage.module.css

│   │   ├── ProductPage.jsx

│   │   └── ProductPage.module.css

│   ├── context/

│   │   └── CartContext.jsx

│   ├── hoc/

│   │   ├── withCart.jsx

│   │   └── withRouter.jsx

│   ├── graphql/

│   │   ├── client.js

│   │   └── queries.js

│   ├── utils/

│   │   └── helpers.js

│   ├── App.jsx

│   ├── App.css

│   ├── main.jsx

│   └── index.css

├── vite.config.js

└── package.json

```



---



## PHASE 2 — Database & Data Layer



| # | Task | Status | Notes |

|---|------|--------|-------|

| 2.1 | Create `schema.sql` with all tables | ✅ | categories, products, product_galleries, attribute_sets, attribute_items, prices, orders, order_items, order_item_attributes |

| 2.2 | Create `Database\Connection.php` (PDO singleton) | ✅ | Uses .env via phpdotenv |

| 2.3 | Create `seed.php` script | ✅ | Reads data.json, populates all tables |

| 2.4 | Test DB connection + seeding locally | ✅ | Verify all 8 products, 3 categories inserted |



### Database Schema Details

```sql

-- categories: id (PK auto), name (UNIQUE)

-- products: id (VARCHAR PK), name, in_stock (BOOL), description (TEXT), category_name (FK), brand

-- product_galleries: id (PK auto), product_id (FK), image_url (TEXT), position (INT)

-- attribute_sets: id (PK auto), product_id (FK), attribute_id (VARCHAR), name, type ENUM('text','swatch')

-- attribute_items: id (PK auto), attribute_set_id (FK), display_value, value, item_id

-- prices: id (PK auto), product_id (FK), amount DECIMAL(10,2), currency_label, currency_symbol

-- orders: id (PK auto), total DECIMAL(10,2), created_at TIMESTAMP

-- order_items: id (PK auto), order_id (FK), product_id (FK), quantity INT

-- order_item_attributes: id (PK auto), order_item_id (FK), attribute_set_id VARCHAR, selected_value VARCHAR

```



---



## PHASE 3 — Backend: OOP Models (Polymorphism)



| # | Task | Status | Notes |

|---|------|--------|-------|

| 3.1 | Create `AbstractModel` base class | ✅ | DB connection, common findAll/findById |

| 3.2 | Create `Category` model | ✅ | Simple model, findAll() |

| 3.3 | Create `Product/AbstractProduct` | ✅ | Abstract with factory method, shared props |

| 3.4 | Create `Product/ClothesProduct` | ✅ | Extends AbstractProduct, clothes-specific |

| 3.5 | Create `Product/TechProduct` | ✅ | Extends AbstractProduct, tech-specific |

| 3.6 | Create `Attribute/AbstractAttribute` | ✅ | Abstract with factory, getType() abstract |

| 3.7 | Create `Attribute/TextAttribute` | ✅ | getType() → "text" |

| 3.8 | Create `Attribute/SwatchAttribute` | ✅ | getType() → "swatch", hex validation |

| 3.9 | Create `Price` and `Currency` models | ✅ | Simple data models |

| 3.10 | Create `Order` model | ✅ | Insert order + items + selected attributes |



### Polymorphism Requirements

- **Products**: `AbstractProduct::create($data)` factory → returns `ClothesProduct` or `TechProduct` based on category. No switch/if at consumer level.

- **Attributes**: `AbstractAttribute::create($data)` factory → returns `TextAttribute` or `SwatchAttribute` based on type. No switch/if at consumer level.

- Each subclass handles its own specifics (attribute resolution, validation, etc.)



---



## PHASE 4 — Backend: GraphQL Schema & Resolvers



| # | Task | Status | Notes |

|---|------|--------|-------|

| 4.1 | Create `TypeRegistry` (lazy singleton) | ✅ | Caches all type instances, avoids circular refs |

| 4.2 | Create `CategoryType` | ✅ | Fields: name |

| 4.3 | Create `ProductType` | ✅ | Fields: id, name, inStock, gallery, description, category, brand, attributes (via AttributeResolver), prices |

| 4.4 | Create `AttributeSetType` | ✅ | Fields: id, name, type, items → [AttributeType] |

| 4.5 | Create `AttributeType` | ✅ | Fields: id, displayValue, value |

| 4.6 | Create `PriceType` | ✅ | Fields: amount (Float), currency → CurrencyType |

| 4.7 | Create `CurrencyType` | ✅ | Fields: label, symbol |

| 4.8 | Create `QueryType` | ✅ | categories, product(id), products(category) |

| 4.9 | Create `MutationType` | ✅ | createOrder(items: [OrderItemInput!]!) |

| 4.10 | Create `CategoryResolver` | ✅ | Fetches categories from DB |

| 4.11 | Create `ProductResolver` | ✅ | Fetches products, single product, with polymorphic instantiation |

| 4.12 | Create `AttributeResolver` | ✅ | Fetches attributes for a product, returns via own classes |

| 4.13 | Create `OrderResolver` | ✅ | Inserts order into DB, returns order ID |

| 4.14 | Rewrite `Controller\GraphQL.php` | ✅ | Replace placeholder with real schema + CORS headers |

| 4.15 | Update `public/index.php` | ✅ | Add OPTIONS preflight, keep FastRoute |

| 4.16 | Test all GraphQL queries/mutations | ✅ | Use curl/Postman |



### GraphQL Queries

```graphql

query { categories { name } }

query { products(category: "clothes") { id name inStock gallery description category brand attributes { id name type items { id displayValue value } } prices { amount currency { label symbol } } } }

query { product(id: "ps-5") { id name inStock gallery description category brand attributes { id name type items { id displayValue value } } prices { amount currency { label symbol } } } }

mutation { createOrder(items: [{ productId: "ps-5", quantity: 1, selectedAttributes: [{ attributeSetId: "Color", attributeItemValue: "#44FF03" }] }]) { id } }

```



---



## PHASE 5 — Frontend: Core Setup & Utilities



| # | Task | Status | Notes |

|---|------|--------|-------|

| 5.1 | Create GraphQL client (`graphql/client.js`) | ✅ | Plain fetch wrapper, configurable base URL |

| 5.2 | Define all queries/mutations (`graphql/queries.js`) | ✅ | GET_CATEGORIES, GET_PRODUCTS, GET_PRODUCT, CREATE_ORDER |

| 5.3 | Create `withRouter` HOC | ✅ | Injects useParams, useNavigate, useLocation into class components |

| 5.4 | Create `helpers.js` utilities | ✅ | toKebabCase(), formatPrice(), generateCartItemKey() |

| 5.5 | Create `HtmlParser` component | ✅ | Parse HTML to React elements WITHOUT dangerouslySetInnerHTML |



---



## PHASE 6 — Frontend: Cart State Management



| # | Task | Status | Notes |

|---|------|--------|-------|

| 6.1 | Create `CartContext` with Provider (class component) | ✅ | State: cartItems[], methods: add/remove/update/clear/getTotal/getCount |

| 6.2 | Create `withCart` HOC | ✅ | Functional HOC to inject cart props into class components |

| 6.3 | Cart item identity logic | ✅ | productId + selectedAttributes hash → same = increment, different = new entry |

| 6.4 | localStorage persistence | ✅ | Save on every change, restore on mount |

| 6.5 | Test cart functionality | ✅ | Add/remove/quantity/clear/persistence |



### Cart Item Structure

```js

{

  product: { id, name, gallery, prices, brand, attributes },

  selectedAttributes: { "Size": "S", "Color": "#000000" },

  quantity: 1,

  key: "ps-5-Color:#44FF03-Capacity:512G"  // unique identity

}

```



---



## PHASE 7 — Frontend: Components



| # | Task | Status | Notes |

|---|------|--------|-------|

| 7.1 | `Header` component + CSS | ✅ | Categories, logo, cart button with count bubble |

| 7.2 | `CartOverlay` component + CSS | ✅ | Item list, attributes, qty +/-, total, place order, grey overlay |

| 7.3 | `ProductCard` component + CSS | ✅ | Image, name, price, Quick Shop on hover, out-of-stock handling |

| 7.4 | `AttributeSelector` component + CSS | ✅ | Reusable: text buttons + color swatches, selectable prop |

| 7.5 | `ProductGallery` component + CSS | ✅ | Thumbnails left, main image, prev/next arrows |

| 7.6 | `CategoryPage` page + CSS | ✅ | Grid of ProductCards, category heading |

| 7.7 | `ProductPage` (PDP) page + CSS | ✅ | Gallery, attributes, price, description, add-to-cart |



### Critical data-testid Attributes

```

Header:

  - data-testid='category-link'

  - data-testid='active-category-link'

  - data-testid='cart-btn'



Cart Overlay:

  - data-testid='cart-item-attribute-${kebab}'

  - data-testid='cart-item-attribute-${attrKebab}-${optionKebab}'

  - data-testid='cart-item-attribute-${attrKebab}-${optionKebab}-selected'

  - data-testid='cart-item-amount-decrease'

  - data-testid='cart-item-amount-increase'

  - data-testid='cart-item-amount'

  - data-testid='cart-total'



Product Listing:

  - data-testid='product-${product-name-kebab}'



Product Details:

  - data-testid='product-attribute-${attr-kebab}'

  - data-testid='product-gallery'

  - data-testid='product-description'

  - data-testid='add-to-cart'

```



---



## PHASE 8 — Frontend: Routing & App Shell



| # | Task | Status | Notes |

|---|------|--------|-------|

| 8.1 | Set up `App.jsx` with BrowserRouter | ✅ | Routes: /, /:category, /product/:id |

| 8.2 | Wrap App in CartProvider | ✅ | Context available to all components |

| 8.3 | Default route → first category | ✅ | "all" category as default |

| 8.4 | Test full navigation flow | ✅ | Category → product → back |



---



## PHASE 9 — Styling & Polish



| # | Task | Status | Notes |

|---|------|--------|-------|

| 9.1 | Global styles (index.css) | ✅ | Reset, fonts, variables |

| 9.2 | Header styles | ✅ | Fixed top, flex layout, green accent (#5ECE7B) |

| 9.3 | Product grid styles | ✅ | 3 columns, card layout, hover effects |

| 9.4 | Cart overlay styles | ✅ | Dropdown, semi-transparent backdrop |

| 9.5 | PDP styles | ✅ | Gallery layout, attribute buttons, add-to-cart button |

| 9.6 | Out-of-stock styles | ✅ | Greyed image (opacity: 0.5), "OUT OF STOCK" overlay |

| 9.7 | Responsive / cross-browser check | ✅ | Basic responsiveness |



---



## PHASE 10 — Deployment



| # | Task | Status | Notes |

|---|------|--------|-------|

| 10.1 | Build frontend (`npm run build`) | ✅ | Produces dist/ |

| 10.2 | SSH into server, install PHP 8.1 + MySQL + Apache | ✅ | root@172.233.40.200 |

| 10.3 | Create MySQL database + user | ✅ | |

| 10.4 | Upload backend files, run `composer install` | ✅ | |

| 10.5 | Run schema.sql + seed.php | ✅ | Populate DB |

| 10.6 | Upload frontend dist/ | ✅ | |

| 10.7 | Configure Apache vhost + .htaccess | ✅ | SPA fallback + /graphql routing |

| 10.8 | Configure CORS if needed | ✅ | |

| 10.9 | Test deployed URL end-to-end | ✅ | All pages, cart, order |

| 10.10 | Run Auto QA at http://165.227.98.170/ | ✅ | Screenshot all PASS |



---



## PHASE 11 — Final Verification



| # | Task | Status | Notes |

|---|------|--------|-------|

| 11.1 | Verify all data-testid attributes present | ✅ | |

| 11.2 | Test GraphQL queries via curl | ✅ | categories, products, product, createOrder |

| 11.3 | Test cart: add, remove, quantity, persist, place order | ✅ | |

| 11.4 | Test out-of-stock: greyed, no quick shop, no add-to-cart | ✅ | |

| 11.5 | Test PDP: gallery arrows, attribute selection, description HTML parsed | ✅ | |

| 11.6 | Auto QA all PASS | ✅ | Screenshot for submission |

| 11.7 | Push to GitHub, share with tests@scandiweb.com | ✅ | |

| 11.8 | Email recruiter with URL + repo + screenshot | ✅ | |



---



## Progress Summary



| Phase | Description | Tasks | Done | Status |

|-------|-------------|-------|------|--------|

| 1 | Project Scaffolding | 7 | 0 | ✅ |

| 2 | Database & Data Layer | 4 | 0 | ✅ |

| 3 | OOP Models (Polymorphism) | 10 | 0 | ✅ |

| 4 | GraphQL Schema & Resolvers | 16 | 0 | ✅ |

| 5 | Frontend Core Setup | 5 | 0 | ✅ |

| 6 | Cart State Management | 5 | 0 | ✅ |

| 7 | Frontend Components | 7 | 0 | ✅ |

| 8 | Routing & App Shell | 4 | 0 | ✅ |

| 9 | Styling & Polish | 7 | 0 | ✅ |

| 10 | Deployment | 10 | 0 | ✅ |

| 11 | Final Verification | 8 | 0 | ✅ |

| **TOTAL** | | **83** | **0** | 🔴 |



---



*Last updated: 2026-02-26*



