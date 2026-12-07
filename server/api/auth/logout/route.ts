import { clearUserCookie } from "@/lib/server/accounts";
import { isSecureRequest } from "@/lib/server/admin-auth";
import { getUserRepo } from "@/lib/server/env";
import { toResponse } from "@/lib/server/http";
import { NO_STORE, requireAppCsrf, sessionHash } from "../shared";

/** POST → 204: ends this device's session (other devices stay signed in). */
export async function POST(req: Request): Promise<Response> {
  try {
    requireAppCsrf(req);
    const h = await sessionHash(req);
    if (h) await getUserRepo()?.deleteSession(h);
    return new Response(null, { status: 204, headers: { ...NO_STORE, "Set-Cookie": clearUserCookie(isSecureRequest(req)) } });
  } catch (e) {
    return toResponse(e);
  }
}
