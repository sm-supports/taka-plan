import { MAX_DATA_BYTES } from "@/lib/server/accounts";
import { HttpError, httpError, json, toResponse } from "@/lib/server/http";
import { NO_STORE, repo, requireAppCsrf, requireUser } from "../../auth/shared";

/** GET → { data, version, updatedAt } (data null, version 0 when nothing is saved yet). */
export async function GET(req: Request): Promise<Response> {
  try {
    const user = await requireUser(req);
    const stored = await repo().getData(user.id);
    return json(stored ? { data: JSON.parse(stored.data) as unknown, version: stored.version, updatedAt: stored.updatedAt } : { data: null, version: 0, updatedAt: null }, { headers: NO_STORE });
  } catch (e) {
    return toResponse(e);
  }
}

/**
 * PUT { data, baseVersion } → { version, updatedAt }. 409 { current } when another device saved
 * since baseVersion: the client merges and tries again. `data` must be a JSON object up to 1 MB.
 */
export async function PUT(req: Request): Promise<Response> {
  try {
    requireAppCsrf(req);
    const user = await requireUser(req);
    const declared = Number(req.headers.get("content-length") ?? "");
    if (Number.isFinite(declared) && declared > MAX_DATA_BYTES + 1024) throw new HttpError(413, "TOO_LARGE", "Saved data is over 1 MB");
    const text = await req.text();
    if (new TextEncoder().encode(text).byteLength > MAX_DATA_BYTES + 1024) throw new HttpError(413, "TOO_LARGE", "Saved data is over 1 MB");
    let body: { data?: unknown; baseVersion?: unknown };
    try {
      body = JSON.parse(text) as typeof body;
    } catch {
      throw new HttpError(400, "BAD_JSON", "Request body must be valid JSON");
    }
    const data = body?.data;
    const baseVersion = body?.baseVersion;
    if (typeof data !== "object" || data === null || Array.isArray(data)) return httpError(400, "BAD_DATA", "data must be an object");
    if (typeof baseVersion !== "number" || !Number.isInteger(baseVersion) || baseVersion < 0) return httpError(400, "BAD_VERSION", "baseVersion must be a whole number");
    const result = await repo().saveData(user.id, JSON.stringify(data), baseVersion, new Date().toISOString());
    if (!result.ok) {
      const cur = result.current;
      return json(
        { error: { code: "CONFLICT", message: "Saved from another device first" }, current: cur ? { data: JSON.parse(cur.data) as unknown, version: cur.version, updatedAt: cur.updatedAt } : null },
        { status: 409, headers: NO_STORE },
      );
    }
    return json({ version: result.version, updatedAt: result.updatedAt }, { headers: NO_STORE });
  } catch (e) {
    return toResponse(e);
  }
}
