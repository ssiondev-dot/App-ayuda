import { mutation, query, action } from "./_generated/server";
import { v } from "convex/values";
import { api } from "./_generated/api";

/**
 * Obtiene todas las campañas que tienen estado "active"
 */
export const getActive = query({
  args: {},
  handler: async (ctx) => {
    const campaigns = await ctx.db
      .query("campaigns")
      .filter((q) => q.eq(q.field("status"), "active"))
      .order("desc")
      .collect();

    return Promise.all(
      campaigns.map(async (campaign) => {
        const resolvedUrls = await Promise.all(
          campaign.evidence_urls.map(async (urlOrId) => {
            if (urlOrId.startsWith("http")) return urlOrId;
            return await ctx.storage.getUrl(urlOrId);
          })
        );
        return {
          ...campaign,
          evidence_urls: resolvedUrls.filter((url): url is string => url !== null),
        };
      })
    );
  },
});

export const getById = query({
  args: { id: v.id("campaigns") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const getByAuthor = query({
  args: { author_id: v.id("users") },
  handler: async (ctx, args) => {
    const campaigns = await ctx.db
      .query("campaigns")
      .withIndex("by_author", (q) => q.eq("author_id", args.author_id))
      .collect();

    return Promise.all(
      campaigns.map(async (campaign) => {
        const resolvedUrls = await Promise.all(
          campaign.evidence_urls.map(async (urlOrId) => {
            if (urlOrId.startsWith("http")) return urlOrId;
            return await ctx.storage.getUrl(urlOrId);
          })
        );
        return {
          ...campaign,
          evidence_urls: resolvedUrls.filter((url): url is string => url !== null),
        };
      })
    );
  },
});

export const getStats = query({
  args: {},
  handler: async (ctx) => {
    const campaigns = await ctx.db.query("campaigns").collect();
    const users = await ctx.db.query("users").collect();
    const totalRaised = campaigns.reduce((sum, c) => sum + (c.raised_amount || 0), 0);
    
    // Devolvemos las 3 campañas más recientes con URLs resueltas para el "Impact Feed"
    const recentCampaigns = await Promise.all(
      campaigns.slice(-3).map(async (campaign) => {
        const resolvedUrls = await Promise.all(
          campaign.evidence_urls.map(async (urlOrId) => {
            if (urlOrId.startsWith("http")) return urlOrId;
            return await ctx.storage.getUrl(urlOrId);
          })
        );
        return {
          ...campaign,
          evidence_urls: resolvedUrls.filter((url): url is string => url !== null),
        };
      })
    );

    return {
      totalCampaigns: campaigns.length,
      totalUsers: users.length,
      totalRaised,
      recentCampaigns,
    };
  },
});

/**
 * Crea una nueva campaña asociándola a un usuario (author_id)
 */
export const create = mutation({
  args: {
    author_id: v.id("users"),
    title: v.string(),
    story: v.string(),
    category: v.string(),
    goal_amount: v.number(),
    evidence_urls: v.array(v.string()), 
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("campaigns", {
      author_id: args.author_id,
      title: args.title,
      story: args.story,
      category: args.category,
      goal_amount: args.goal_amount,
      raised_amount: 0,
      evidence_urls: args.evidence_urls,
      status: "pending_review", // Cambio a pendiente para revisión manual
    });
  },
});

export const approve = mutation({
  args: { campaignId: v.id("campaigns") },
  handler: async (ctx, args) => {
    const campaign = await ctx.db.get(args.campaignId);
    if (!campaign) throw new Error("Campaña no encontrada");

    await ctx.db.patch(args.campaignId, { status: "active" });

    // Notificar al autor
    await ctx.db.insert("notifications", {
      user_id: campaign.author_id,
      title: "🚀 ¡Campaña Aprobada!",
      message: `Tu caso "${campaign.title}" ha sido verificado y ya está activo en la plataforma.`,
      is_read: false,
      type: "approval",
    });

    return { success: true };
  },
});

export const reject = mutation({
  args: { campaignId: v.id("campaigns"), reason: v.string() },
  handler: async (ctx, args) => {
    const campaign = await ctx.db.get(args.campaignId);
    if (!campaign) throw new Error("Campaña no encontrada");

    await ctx.db.patch(args.campaignId, { status: "closed" });

    // Notificar al autor
    await ctx.db.insert("notifications", {
      user_id: campaign.author_id,
      title: "❌ Caso Rechazado",
      message: `Tu caso "${campaign.title}" no pudo ser aprobado. Motivo: ${args.reason}`,
      is_read: false,
      type: "rejection",
    });

    return { success: true };
  },
});

export const donate = mutation({
  args: {
    campaignId: v.id("campaigns"),
    donorId: v.id("users"),
    amount: v.number(),
    isAnonymous: v.boolean(),
  },
  handler: async (ctx, args) => {
    // 1. Registra la donación
    await ctx.db.insert("donations", {
      campaign_id: args.campaignId,
      donor_id: args.donorId,
      amount: args.amount,
      is_anonymous: args.isAnonymous,
    });

    // 2. Actualiza el monto recaudado de la campaña
    const campaign = await ctx.db.get(args.campaignId);
    if (!campaign) throw new Error("Campaña no encontrada");
    
    await ctx.db.patch(args.campaignId, {
      raised_amount: (campaign.raised_amount || 0) + args.amount,
    });

    // 3. Opcional: Sumar puntos de impacto al usuario (1 punto por dólar)
    const user = await ctx.db.get(args.donorId);
    if (user) {
      await ctx.db.patch(args.donorId, {
        impact_points: (user.impact_points || 0) + Math.floor(args.amount),
      });
    }

    return { success: true };
  },
});


