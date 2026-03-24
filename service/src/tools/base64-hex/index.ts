import type { ToolDefinition } from "../types.js";
import type { FastifyPluginAsync } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { convertBase64Hex } from "./service.js";

const plugin: FastifyPluginAsync = async (app) => {
  const zapp = app.withTypeProvider<ZodTypeProvider>();

  zapp.post(
    "/convert",
    {
      schema: {
        body: z.object({
          input: z.string(),
          from: z.enum(["base64", "hex"]),
          to: z.enum(["base64", "hex"]),
        }),
        response: {
          200: z.object({
            input: z.string(),
            from: z.enum(["base64", "hex"]),
            to: z.enum(["base64", "hex"]),
            bytesLength: z.number().int().nonnegative(),
            output: z.string(),
          }),
        },
      },
    },
    async (req) => {
      return convertBase64Hex(req.body);
    },
  );
};

export const base64HexTool: ToolDefinition = {
  id: "base64-hex",
  prefix: "/tools/base64-hex",
  plugin,
};

