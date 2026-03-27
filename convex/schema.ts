import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

/**
 * Esquema de Base de Datos para The Living Ledger
 * Define las tablas (colecciones) principales de Convex
 */
export default defineSchema({
  users: defineTable({
    name: v.string(),
    email: v.string(),
    impact_points: v.number(),
    role: v.union(v.literal("donor"), v.literal("solicitor")),

  }).index("by_email", ["email"]),

  campaigns: defineTable({
    author_id: v.id("users"),
    title: v.string(),
    story: v.string(),
    category: v.string(),
    goal_amount: v.number(),
    raised_amount: v.number(),
    evidence_urls: v.array(v.string()), // URLs to stored images
    status: v.union(v.literal("pending_review"), v.literal("active"), v.literal("closed")),
  }).index("by_author", ["author_id"])
    .index("by_status", ["status"]),

  donations: defineTable({
    campaign_id: v.id("campaigns"),
    donor_id: v.id("users"),
    amount: v.number(),
    is_anonymous: v.boolean(),
  }).index("by_campaign", ["campaign_id"])
    .index("by_donor", ["donor_id"]),

  notifications: defineTable({
    user_id: v.id("users"),
    title: v.string(),
    message: v.string(),
    is_read: v.boolean(),
    type: v.string(), // "approval", "donation", etc.
  }).index("by_user", ["user_id"]),

  updates: defineTable({
    campaign_id: v.id("campaigns"),
    title: v.string(),
    message: v.string(),
    image_url: v.optional(v.string()), // URL or Storage ID
  }).index("by_campaign", ["campaign_id"]),
});
