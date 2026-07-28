// This file does two jobs:
//   1. It declares how the tables relate to each other.
//   2. It is the single place the rest of the app imports models from.
//
// Why are the relationships here instead of inside each model file?
// If product.js imported category.js AND category.js imported product.js,
// they would be stuck waiting on each other and one of them would end up
// undefined. This file imports everything and is imported by nothing, so
// there is no loop.
import sequelize from "../config/sequelize.js";
import User from "./user.js";
import Category from "./category.js";
import Product from "./product.js";
import Order from "./order.js";
import OrderItem from "./orderItem.js";
import Review from "./review.js";

// Read each pair as one sentence about your data.
// "as" is the name you use later when loading related rows, e.g.
//   Product.findAll({ include: [{ model: Category, as: "category" }] })

// A user places many orders; each order belongs to one user.
User.hasMany(Order, { foreignKey: "user_id", as: "orders" });
Order.belongsTo(User, { foreignKey: "user_id", as: "user" });

// A category holds many products; each product sits in one category.
Category.hasMany(Product, { foreignKey: "category_id", as: "products" });
Product.belongsTo(Category, { foreignKey: "category_id", as: "category" });

// An order is made up of many line items.
// onDelete: "CASCADE" means deleting an order also deletes its line items,
// so you never end up with orphaned rows pointing at an order that is gone.
Order.hasMany(OrderItem, {
  foreignKey: "order_id",
  as: "items",
  onDelete: "CASCADE",
});
OrderItem.belongsTo(Order, { foreignKey: "order_id", as: "order" });

// The same product can appear on many different orders.
Product.hasMany(OrderItem, { foreignKey: "product_id", as: "orderItems" });
OrderItem.belongsTo(Product, { foreignKey: "product_id", as: "product" });

// A user writes many reviews.
User.hasMany(Review, { foreignKey: "user_id", as: "reviews" });
Review.belongsTo(User, { foreignKey: "user_id", as: "user" });

// A product collects many reviews. Delete the product, its reviews go too.
Product.hasMany(Review, {
  foreignKey: "product_id",
  as: "reviews",
  onDelete: "CASCADE",
});
Review.belongsTo(Product, { foreignKey: "product_id", as: "product" });

export { sequelize, User, Category, Product, Order, OrderItem, Review };
