import type { FastifyInstance } from "fastify";
import type { ToolDefinition } from "./types.js";
import { cryptoProfitTool } from "./crypto-profit/index.js";
import { ensAvailabilityTool } from "./ens-availability/index.js";
import { keccak256Tool } from "./keccak256/index.js";
import { base64HexTool } from "./base64-hex/index.js";

const tools: ToolDefinition[] = [cryptoProfitTool, ensAvailabilityTool, keccak256Tool, base64HexTool];

export async function registerTools(app: FastifyInstance) {
  app.get("/tools", async () => {
    return {
      tools: tools.map((t) => ({ id: t.id, prefix: `/api${t.prefix}` })),
    };
  });

  for (const tool of tools) {
    app.register(tool.plugin, { prefix: tool.prefix });
  }
}


