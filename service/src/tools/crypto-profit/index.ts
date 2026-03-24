import type { ToolDefinition } from "../types.js";
import type { FastifyPluginAsync } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { calculateCryptoProfit } from "./service.js";

const plugin: FastifyPluginAsync = async (app) => {
  const zapp = app.withTypeProvider<ZodTypeProvider>();

  zapp.post(
    "/calculate",
    {
      schema: {
        body: z.object({
          buyPrice: z.coerce.number().positive(),
          sellPrice: z.coerce.number().positive(),
          quantity: z.coerce.number().positive(),
          buyFeePercent: z.coerce.number().min(0).max(100).optional(),
          sellFeePercent: z.coerce.number().min(0).max(100).optional(),
          buyFeeFlat: z.coerce.number().min(0).optional(),
          sellFeeFlat: z.coerce.number().min(0).optional(),
          taxPercent: z.coerce.number().min(0).max(100).optional(),
        }),
        response: {
          200: z.object({
            buyCost: z.number(),
            sellProceeds: z.number(),
            profit: z.number(),
            roiPercent: z.number(),
            taxEstimated: z.number(),
            profitAfterTax: z.number(),
            roiPercentAfterTax: z.number(),
            breakEvenSellPrice: z.number(),
          }),
        },
      },
    },
    async (req) => {
      const result = calculateCryptoProfit(req.body);
      return result;
    },
  );
};

export const cryptoProfitTool: ToolDefinition = {
  id: "crypto-profit",
  prefix: "/tools/crypto-profit",
  plugin,
};


