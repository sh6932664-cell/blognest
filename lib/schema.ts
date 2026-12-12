import {
  sqliteTable,
  integer,
  text,
} from "drizzle-orm/sqlite-core";

/*export const persons = sqliteTable("persons",
  { id : integer("id").primaryKey({autoIncrement:true}),
    name : text("name").notNull(),
    age : integer("age").notNull(),                                   
 });
*/
  export const users = sqliteTable("users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
});

export const articles = sqliteTable("articles", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  category: text("category").notNull(),
  title: text("title").notNull(),
  content: text("content").notNull(),

  
  authorId: integer("author_id")
    .notNull()
    .references(() => users.id),

  createdAt: text("created_at")
    .notNull()
    .$defaultFn(() => new Date().toISOString()),
});

export const sessions = sqliteTable("sessions", {
  id: text("id").primaryKey(),

  userId: integer("user_id")
    .notNull()
    .references(() => users.id),

  expiresAt: text("expires_at").notNull(),
});