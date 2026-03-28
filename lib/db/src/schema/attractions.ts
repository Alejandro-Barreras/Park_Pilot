import { pgTable, serial, text, integer } from "drizzle-orm/pg-core";

export const attractionsTable = pgTable("attractions", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  minAge: integer("min_age").notNull(),
  thrillLevel: text("thrill_level").notNull(),
  durationMinutes: integer("duration_minutes").notNull(),
  icon: text("icon").notNull(),
});

export type Attraction = typeof attractionsTable.$inferSelect;
