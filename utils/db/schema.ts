import { integer, varchar, pgTable, serial, timestamp, text, jsonb, boolean } from 'drizzle-orm/pg-core';


export const Users = pgTable('users', {
    id: serial('id').primaryKey(),
    email: varchar('email', { length: 90 }).notNull().unique(),
    name: varchar('name', { length: 200 }).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),

});

export const Reports = pgTable('reports', {
    id: serial('id').primaryKey(),
    userId: integer('user_id').notNull().references(() => Users.id),
    location: text('location').notNull(), 
    wasteType: varchar('waste_type', { length: 255 }).notNull(),
    amount: varchar('amount', { length: 50 }).notNull(),
    imageUrl: text('image_url'),
    verificationResults: jsonb('verification_results'),
    status: varchar('status', { length: 255 }).notNull().default('pending'),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    collectorId: integer('collector_id').references(() => Users.id)
});

export const Rewards = pgTable('rewards', {
    id: serial('id').primaryKey(), 
    userId: integer('user_id').notNull().references(() => Users.id),
    points: integer('points').notNull(),
    level: integer('level').notNull().default(1),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
    isAvailable: boolean('is_available').notNull().default(true),
    description: text('description').notNull(),
    name: varchar('name', { length: 255 }).notNull(),
    collectionInfo: text('collection_info').notNull()
});

export const CollectedWastes = pgTable('collected_waste',{
    id:serial('id').primaryKey(),
    reportId: integer('report_id').notNull().references(() => Reports.id),
    collectorId: integer('collector_id').notNull().references(() => Users.id),
    collectionDate: timestamp('collection_date', { withTimezone: true }).notNull().defaultNow(),
    status: varchar('status', { length: 255 }).notNull().default('collected'),
});

export const Notifications = pgTable('notifications', {
    id: serial('id').primaryKey(),
    userId: integer('user_id').notNull().references(() => Users.id),
    message: text('message').notNull(),
    type: varchar('type', { length: 50 }).notNull(),
    isRead: boolean('is_read').notNull().default(false),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

export const Transactions = pgTable('transaction', {
    id: serial('id').primaryKey(),
    userId: integer('user_id').notNull().references(() => Users.id),
    type: varchar('type', { length: 50 }).notNull(),
    amount: integer('amount').notNull(),
    description: text('description').notNull(),
    date: timestamp('date', { withTimezone: true }).notNull().defaultNow(),
})