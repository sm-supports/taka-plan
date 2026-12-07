import { POST } from "../../../server/api/auth/logout/route";
export const onRequestPost = (ctx: { request: Request }) => POST(ctx.request);
