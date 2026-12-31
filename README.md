# ShopX E-commerce Website

![ShopX home page](screenshots-home.png)

A modern purple-themed e-commerce website built using Node.js, Express, EJS and CSS.

**Live demo:** https://shopx-ecommerce-lac.vercel.app

## Features

- Add-to-cart functionality
- Product search
- Login flow (see limitation below)
- Modern UI with animations
- Responsive design

## Known limitation — demo login

The login is a front-end demo only: credentials are kept in the browser's `localStorage`, there is no server-side authentication, no shared demo account and no real user database. Do not enter a real password. A production version would need server-side auth (e.g. hashed passwords + sessions/JWT) and a database.

## Tech Stack

- Node.js
- Express
- EJS
- CSS

## Screenshots

### Product

![ShopX product page](screenshots-product.png)

## Running locally

```bash
git clone https://github.com/parthmishra-dev/shopx-ecommerce.git
cd shopx-ecommerce
npm install
node app.js
```

## Author

Parth Mishra — https://github.com/parthmishra-dev
