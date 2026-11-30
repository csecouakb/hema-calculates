export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
      "Content-Type": "application/json"
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    const url = new URL(request.url);
    if (!env.DB || !env.SYNC_TOKEN) return Response.json({ error: "Worker not configured" }, { status: 503, headers: cors });
    if (request.headers.get("Authorization") !== `Bearer ${env.SYNC_TOKEN}`) {
      return Response.json({ error: "Unauthorized" }, { status: 401, headers: cors });
    }
    try {
      if (url.pathname === "/health" && request.method === "GET") {
        return Response.json({ ok: true, service: "CashMate Sync" }, { headers: cors });
      }
      if (url.pathname !== "/sync") return Response.json({ error: "Not found" }, { status: 404, headers: cors });
      if (request.method === "POST") {
        const body = await request.json();
        const entries = Array.isArray(body.entries) ? body.entries : [];
        const counts = Array.isArray(body.counts) ? body.counts : [];
        if (entries.length > 5000 || counts.length > 5000) return Response.json({ error: "Batch too large" }, { status: 413, headers: cors });
        const batch = [];
        for (const item of entries) {
          if (!item || typeof item.id !== "string" || !item.id) continue;
          const updated = Number(item.updatedAt || item.createdAt || Date.now());
          batch.push(env.DB.prepare("INSERT INTO entries (id, updated_at, payload) VALUES (?, ?, ?) ON CONFLICT(id) DO UPDATE SET updated_at=excluded.updated_at, payload=excluded.payload WHERE excluded.updated_at >= entries.updated_at").bind(item.id, updated, JSON.stringify(item)));
        }
        for (const item of counts) {
          if (!item || typeof item.id !== "string" || !item.id) continue;
          const updated = Number(item.updatedAt || item.createdAt || Date.now());
          batch.push(env.DB.prepare("INSERT INTO cash_counts (id, updated_at, payload) VALUES (?, ?, ?) ON CONFLICT(id) DO UPDATE SET updated_at=excluded.updated_at, payload=excluded.payload WHERE excluded.updated_at >= cash_counts.updated_at").bind(item.id, updated, JSON.stringify(item)));
        }
        if (batch.length) await env.DB.batch(batch);
        return Response.json({ ok: true, receivedEntries: entries.length, receivedCounts: counts.length, syncedAt: Date.now() }, { headers: cors });
      }
      if (request.method === "GET") {
        const [entryRows, countRows] = await Promise.all([
          env.DB.prepare("SELECT payload FROM entries ORDER BY updated_at ASC").all(),
          env.DB.prepare("SELECT payload FROM cash_counts ORDER BY updated_at ASC").all()
        ]);
        return Response.json({
          ok: true,
          entries: (entryRows.results || []).map(r => JSON.parse(r.payload)),
          counts: (countRows.results || []).map(r => JSON.parse(r.payload)),
          syncedAt: Date.now()
        }, { headers: cors });
      }
      return Response.json({ error: "Method not allowed" }, { status: 405, headers: cors });
    } catch (error) {
      return Response.json({ error: "Sync failed", detail: String(error?.message || error) }, { status: 500, headers: cors });
    }
  }
};