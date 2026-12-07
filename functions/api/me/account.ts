import { DELETE } from "../../../server/api/me/account/route";
export const onRequestDelete = (ctx: { request: Request }) => DELETE(ctx.request);
