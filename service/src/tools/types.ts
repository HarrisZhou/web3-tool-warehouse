import type { FastifyPluginAsync } from "fastify";

export type ToolDefinition = {
  id: string;
  prefix: string;
  plugin: FastifyPluginAsync;
};


