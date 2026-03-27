import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

/**
 * Genera una URL temporal para subir un archivo directamente al almacenamiento de Convex.
 */
export const generateUploadUrl = mutation(async (ctx) => {
  return await ctx.storage.generateUploadUrl();
});

/**
 * Obtiene la URL pública de un archivo dado su storageId.
 */
export const getUrl = query({
  args: { storageId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.storage.getUrl(args.storageId);
  },
});
