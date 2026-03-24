import { buildApp } from "./app.js";
import dotenv from "dotenv";
dotenv.config();
async function main() {
    const app = buildApp();
    const port = Number(process.env.PORT ?? 5173);
    const host = process.env.HOST ?? "0.0.0.0";
    try {
        await app.listen({ port, host });
    }
    catch (err) {
        app.log.error(err);
        process.exit(1);
    }
}
void main();
//# sourceMappingURL=server.js.map