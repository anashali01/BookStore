# BookStore

A simple, professional bookstore CRUD web app built with Node.js, Express, EJS and MongoDB.  
Supports adding, listing, editing and deleting books via a clean UI and RESTful routes.

## Features
- Create a new book (image URL, title, price, description)
- Read / list all books (tables view)
- Update existing books (edit form)
- Delete books
- Simple auth pages scaffolded: Login & Signup pages (no auth logic included)
- Server-side validation via Mongoose schema
- EJS templates and static assets in `public/`

## Tech Stack
- Node.js + Express
- MongoDB + Mongoose
- EJS templating
- body-parser, dotenv

## Project Structure (important files)
- `d:\BookStore\index.js` — Express app and routes
- `d:\BookStore\models\book.model.js` — Mongoose Book model (fields: image, title, price, description)
- `d:\BookStore\views\pages\form-basic.ejs` — Add book form
- `d:\BookStore\views\pages\edit-book.ejs` — Edit book form
- `d:\BookStore\views\pages\tables.ejs` — Books listing
- `d:\BookStore\config\db.js` — MongoDB connection
- `d:\BookStore\public/` — static assets (CSS, JS, images)

## Book model
Fields (Mongoose):
- image: String (required) — URL or path to cover image
- title: String (required)
- price: Number (required)
- description: String (required)
- timestamps: createdAt / updatedAt

## Setup & Run

Prerequisites:
- Node.js (v16+ recommended)
- MongoDB running (local or Atlas)

1. Clone
   git clone <repo-url>
2. Install
   cd d:\BookStore
   npm install
3. Create `.env` in project root:
   MONGO_URI=mongodb://localhost:27017/bookstore
   PORT=8101
4. Start
   npm run dev   # if you have nodemon
   or
   npm start

## Environment example
````text
MONGO_URI=mongodb://127.0.0.1:27017/bookstore
PORT=8101