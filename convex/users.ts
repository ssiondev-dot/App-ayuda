import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

/**
 * Ingresa o registra a un usuario en la base de datos The Living Ledger.
 * Si el usuario ya existe (mismo correo), devuelve su ID activo.
 * Si no existe, lo crea con 0 puntos de impacto y rol de donante.
 */
export const get = query({
  args: { id: v.id("users") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});



export const registerOrLogin = mutation({
  args: { name: v.string(), email: v.string() },
  handler: async (ctx, args) => {
    // Buscar si el correo ya existe
    const existingUser = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", args.email))
      .first();

    if (existingUser) {
      return existingUser._id;
    }

    // Si no existe, creamos un registro completamente nuevo
    const newUserId = await ctx.db.insert("users", {
      name: args.name,
      email: args.email,
      impact_points: 0,
      role: "donor",
    });

    return newUserId;
  },
});
export const getTopDonors = query({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("users")
      .order("desc") // Esto asume que queremos los más recientes o necesitamos indexar por puntos
      // Convex no permite .order("desc") en campos sin índice de forma eficiente,
      // pero podemos recolectar y ordenar en memoria si la cantidad es pequeña,
      // o mejor, crear un índice. Por ahora, ordenamos en memoria para simplificar.
      .collect()
      .then(users => 
        users
          .sort((a, b) => (b.impact_points || 0) - (a.impact_points || 0))
          .slice(0, args.limit || 10)
      );
  },
});
