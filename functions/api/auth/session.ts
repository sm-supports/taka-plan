import { GET } from "../../../server/api/auth/session/route";
export const onRequestGet = (ctx: { request: Request }) => GET(ctx.request);
