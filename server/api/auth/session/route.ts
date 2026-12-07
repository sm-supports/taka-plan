import { getGoogleClientId, getUserRepo } from "@/lib/server/env";
import { json, toResponse } from "@/lib/server/http";
import { NO_STORE, currentUser } from "../shared";

/** GET → { user | null, configured }: who is signed in, and whether accounts work here (a Google client id and the database). */
export async function GET(req: Request): Promise<Response> {
  try {
    return json({ user: await currentUser(req), configured: Boolean(getGoogleClientId() && getUserRepo()) }, { headers: NO_STORE });
  } catch (e) {
    return toResponse(e);
  }
}
