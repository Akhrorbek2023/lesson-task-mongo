# Task 3 - Category/Product/Order API

`type: "module"` bilan yozilgan Express + MongoDB (Mongoose) API.

## Folder Structure

```txt
task-2/
├── .env.example
├── package.json
├── README.md
└── src
    ├── app.js
    ├── server.js
    ├── config
    │   └── db.js
    ├── controllers
    │   ├── category.controller.js
    │   └── product.controller.js
    ├── models
    │   ├── category.model.js
    │   └── product.model.js
    └── routes
        ├── category.routes.js
        └── product.routes.js
```

## Models

- Category:
  - `name` (required, unique)
- Product:
  - `title` (required)
  - `price` (required, number)
  - `category` (required, ObjectId, `ref: "Category"`)

## Endpoints

- `POST /categories` - category yaratish
- `GET /categories` - category list
- `POST /products` - product yaratish (`category` bodyda bo'lishi kerak)
- `GET /products` - hamma product (`populate("category")` bilan)
- `GET /categories/:id/products` - faqat shu categoryga tegishli productlar
- `POST /orders` - order yaratish
- `GET /orders` - order list
- `GET /orders/stats/status-count` - status bo'yicha orderlar soni (`group + count`)
- `GET /orders/stats/status-avg-total` - status bo'yicha o'rtacha `total`

## Order model

- `customer` (required, string)
- `status` (required, enum: `paid | pending | canceled`)
- `total` (required, number)
- `itemsCount` (required, number)

## Run

1. Dependency o'rnating:
   ```bash
   npm install
   ```
2. `.env.example` dan `.env` yarating va `MONGO_URI` ni to'ldiring.
3. Serverni ishga tushiring:
   ```bash
   npm run dev
   ```
