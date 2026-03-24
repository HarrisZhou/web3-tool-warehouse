import Fastify from "fastify";
import cors from "@fastify/cors";
import { serializerCompiler, validatorCompiler } from "fastify-type-provider-zod";
import { registerTools } from "./tools/index.js";
export function buildApp() {
    const app = Fastify({ logger: true }).withTypeProvider();
    app.setValidatorCompiler(validatorCompiler);
    app.setSerializerCompiler(serializerCompiler);
    app.setErrorHandler((err, req, reply) => {
        req.log.error(err);
        const statusCode = err.statusCode && err.statusCode >= 400 ? err.statusCode : 500;
        reply.code(statusCode).send({ message: err.message });
    });
    void app.register(cors, {
        origin: true,
    });
    app.get("/health", async () => {
        return { ok: true };
    });
    app.register(async (api) => {
        await registerTools(api);
    }, { prefix: "/api" });
    return app;
}
//# sourceMappingURL=app.js.map