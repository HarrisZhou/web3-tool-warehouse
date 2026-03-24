import type { ToolDefinition } from "../types.js";
import type { FastifyPluginAsync } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { generateKeccak256 } from "./service.js";

const plugin: FastifyPluginAsync = async (app) => {
  const zapp = app.withTypeProvider<ZodTypeProvider>();

  zapp.post(
    "/hash",
    {
      schema: {
        body: z.object({
          input: z.string(),
          encoding: z.enum(["utf8", "hex"]).optional(),
        }),
        response: {
          200: z.object({
            input: z.string(),
            encoding: z.enum(["utf8", "hex"]),
            bytesHex: z.string(),
            hash: z.string(),
          }),
        },
      },
    },
    async (req) => {
      return generateKeccak256(req.body);
    },
  );
};

export const keccak256Tool: ToolDefinition = {
  id: "keccak256",
  prefix: "/tools/keccak256",
  plugin,
};

