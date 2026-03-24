import { z } from "zod";
import { checkEnsAvailability } from "./service.js";
const plugin = async (app) => {
    const zapp = app.withTypeProvider();
    zapp.post("/check", {
        schema: {
            body: z.object({
                name: z.string().min(1),
            }),
            response: {
                200: z.object({
                    input: z.string(),
                    name: z.string(),
                    label: z.string(),
                    available: z.boolean(),
                }),
            },
        },
    }, async (req) => {
        return await checkEnsAvailability(req.body);
    });
};
export const ensAvailabilityTool = {
    id: "ens-availability",
    prefix: "/tools/ens-availability",
    plugin,
};
//# sourceMappingURL=index.js.map