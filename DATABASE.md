# The database, explained

This project talks to a PostgreSQL database through a library called
**Sequelize**. This file explains the three ideas you need and the four
commands you will actually type.

---

## The three ideas

### 1. A migration = an instruction to change the database

Before this project existed you would have opened pgAdmin and typed
`CREATE TABLE users (...)` by hand. That works, but it lives only on your
laptop. Nobody else can recreate your database, and you cannot remember what
you changed last Tuesday.

A **migration** is that same SQL, saved as a file. Each file in
`src/migrations/` is one change to the database's shape:

```
20260728000100-create-users.cjs        <- creates the users table
20260728000200-create-categories.cjs   <- creates the categories table
...
20260728000600-add-status-columns-to-users.cjs  <- adds 3 columns to users
```

The numbers at the front are a date and time, so the files always run in the
order they were written. That matters: you cannot create `products` before
`categories` exists, because a product points at a category.

Each migration has two halves:

- `up()` — make the change
- `down()` — undo it

Postgres keeps a hidden table called `SequelizeMeta` listing which migrations
have already run, so running the command twice will not create your tables
twice.

**The rule that will save you pain:** once a migration has run, never edit it.
Write a new migration that changes the thing you got wrong. Editing an old
file does nothing, because Postgres already thinks that file is done.

### 2. A model = a description of a table, in JavaScript

`src/models/product.js` says "the products table has an sku, a name, a price,
and here are the rules for each." Once that exists, you write this:

```js
const products = await Product.findAll();
```

instead of this:

```js
const { rows } = await pool.query("SELECT * FROM products");
```

That is the whole point of Sequelize: JavaScript instead of hand-written SQL
strings.

**Migrations and models are separate things and you must keep them in step.**
The migration builds the actual table in Postgres. The model is your app's
description of that table. Add a column and you need to touch both — a new
migration to add it to the database, and the model so your code can see it.
Nothing checks this for you.

### 3. A seeder = starter data

`src/seeders/` holds rows you want in the table from day one — the admin
account, the two product categories. Structure comes from migrations, contents
come from seeders.

---

## The commands

```bash
npm run db:migrate         # build all the tables (run this first)
npm run db:seed            # add the starter rows
npm run db:migrate:status   # which migrations have run?
npm run db:migrate:undo    # undo the most recent migration
```

Starting completely fresh on a new machine is: create an empty database in
Postgres, `npm install`, `npm run db:migrate`, `npm run db:seed`. That is the
payoff — the whole schema rebuilds itself from files in git.

---

## How the files fit together

```
.env                      your database password (never committed to git)
   |
src/config/sequelize.js   opens the ONE connection the app shares
   |
src/models/*.js           one file per table
   |
src/models/index.js       declares how tables relate; import models FROM HERE
   |
server.js                 connects, then starts Express
```

`src/config/config.cjs` and `.sequelizerc` exist only so the `sequelize-cli`
command-line tool can find your database and your migration files. The running
app never uses them. They end in `.cjs` because this project uses modern
`import` syntax while that tool still expects the older `require` style.

---

## Writing your first query

Always import from `src/models/index.js`, never from a model file directly —
that is the file that sets up the relationships.

```js
import { Product, Category } from "./src/models/index.js";

// everything
const all = await Product.findAll();

// one row by id
const one = await Product.findByPk(1);

// with a condition
const cheap = await Product.findAll({ where: { category_id: 2 } });

// pull in the related category too (this becomes a SQL JOIN)
const withCategory = await Product.findAll({
  include: [{ model: Category, as: "category" }],
});

// create
const created = await Product.create({
  sku: "JU001",
  name: "Orange Juice",
  description: "Fresh orange juice",
  image_url: "orange.jpg",
  price: 1500,
  stock_quantity: 20,
  category_id: 1,
});
```

Three things that surprise people at first:

- `findAll` gives you **model instances**, not plain objects. Add `raw: true`
  if you want plain ones, or call `.toJSON()`.
- `price` comes back as the **string** `"1500.00"`, not the number `1500`.
  That is Postgres protecting decimal precision. Use `Number(price)` for maths.
- The `validate` rules in the models run **before** anything is sent to
  Postgres, so bad input throws a `SequelizeValidationError` in your code
  rather than a database error.

---

## When something goes wrong

**`SequelizeConnectionRefusedError`** — Postgres is not running, or the
host/port in `.env` is wrong. Start Postgres first.

**`relation "products" does not exist`** — you have not run
`npm run db:migrate` yet.

**`column X does not exist`** — the model mentions a column the table does not
have. You changed a model without writing a migration for it.

**A migration failed halfway** — fix the migration file, then
`npm run db:migrate:undo` before re-running, so it starts from a clean state.
