import { GET, PUT } from "../../../server/api/me/data/route";
export const onRequestGet = (ctx: { request: Request }) => GET(ctx.request);
export const onRequestPut = (ctx: { request: Request }) => PUT(ctx.request);
