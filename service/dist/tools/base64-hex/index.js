import { z } from "zod";
import { convertBase64Hex } from "./service.js";
const plugin = async (app) => {
    const zapp = app.withTypeProvider();
    zapp.post("/convert", {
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
    }, async (req) => {
        return convertBase64Hex(req.body);
    });
};
export const base64HexTool = {
    id: "base64-hex",
    prefix: "/tools/base64-hex",
    plugin,
};
//# sourceMappingURL=index.js.map