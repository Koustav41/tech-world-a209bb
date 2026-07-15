import { pgTable, serial, text, integer, numeric, boolean, timestamp } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial().primaryKey(),
  name: text().notNull(),
  email: text().notNull().unique(),
  password: text(),
  picture: text(),
  isGoogle: boolean("is_google").notNull().default(false),
  phone: text(),
  address: text(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const admins = pgTable("admins", {
  id: serial().primaryKey(),
  name: text().notNull().default("Admin"),
  email: text().notNull().unique(),
  password: text().notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const products = pgTable("products", {
  id: serial().primaryKey(),
  title: text().notNull(),
  price: numeric({ precision: 10, scale: 2 }).notNull(),
  originalPrice: numeric("original_price", { precision: 10, scale: 2 }),
  category: text(),
  stockCount: integer("stock_count"),
  stockStatus: text("stock_status"),
  image: text(),
  badge: text(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const cartItems = pgTable("cart_items", {
  id: serial().primaryKey(),
  userId: integer("user_id").references(() => users.id),
  productId: integer("product_id").references(() => products.id),
  title: text().notNull(),
  price: numeric({ precision: 10, scale: 2 }).notNull(),
  quantity: integer().notNull().default(1),
  image: text(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const orders = pgTable("orders", {
  id: serial().primaryKey(),
  orderId: text("order_id").notNull().unique(),
  userEmail: text("user_email").notNull(),
  subtotal: numeric({ precision: 10, scale: 2 }).notNull(),
  shippingCost: numeric("shipping_cost", { precision: 10, scale: 2 }).notNull().default("0"),
  discount: numeric({ precision: 10, scale: 2 }).notNull().default("0"),
  total: numeric({ precision: 10, scale: 2 }).notNull(),
  paymentMethod: text("payment_method"),
  status: text().notNull().default("Processing"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const orderItems = pgTable("order_items", {
  id: serial().primaryKey(),
  orderId: integer("order_id").notNull().references(() => orders.id),
  productId: integer("product_id").references(() => products.id),
  title: text().notNull(),
  price: numeric({ precision: 10, scale: 2 }).notNull(),
  quantity: integer().notNull().default(1),
  image: text(),
});

export const feedbacks = pgTable("feedbacks", {
  id: serial().primaryKey(),
  name: text().notNull(),
  email: text().notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});
