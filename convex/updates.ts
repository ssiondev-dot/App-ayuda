import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

/**
 * Crea una nueva actualización para una campaña.
 */
export const create = mutation({
  args: {
    campaign_id: v.id("campaigns"),
    title: v.string(),
    message: v.string(),
    image_url: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("updates", {
      campaign_id: args.campaign_id,
      title: args.title,
      message: args.message,
      image_url: args.image_url,
    });
  },
});

/**
 * Obtiene todas las actualizaciones de una campaña específica, ordenadas por tiempo (más recientes primero).
 */
export const getByCampaign = query({
  args: { campaign_id: v.id("campaigns") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("updates")
      .withIndex("by_campaign", (q) => q.eq("campaign_id", args.campaign_id))
      .order("desc")
      .collect();
  },
});
