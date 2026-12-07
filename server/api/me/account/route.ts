import { clearUserCookie } from "@/lib/server/accounts";
import { isSecureRequest } from "@/lib/server/admin-auth";
import { toResponse } from "@/lib/server/http";
import { NO_STORE, repo, requireAppCsrf, requireUser } from "../../auth/shared";

/** DELETE → 204: deletes the account, every session and all saved data. */
export async function DELETE(req: Request): Promise<Response> {
  try {
    requireAppCsrf(req);
    const user = await requireUser(req);
    await repo().deleteUser(user.id);
    return new Response(null, { status: 204, headers: { ...NO_STORE, "Set-Cookie": clearUserCookie(isSecureRequest(req)) } });
  } catch (e) {
    return toResponse(e);
  }
}
