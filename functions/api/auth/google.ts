import { POST } from "../../../server/api/auth/google/route";
export const onRequestPost = (ctx: { request: Request }) => POST(ctx.request);
