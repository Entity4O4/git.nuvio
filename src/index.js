const TYPES = ["movie", "series"];

const MANIFEST = {
  id: "com.entity404.gitnuvio",
  version: "0.1.0",
  name: "Git Nuvio",
  description: "A modular Nuvio addon.",
  types: TYPES,
  resources: ["catalog"],
  catalogs: []
};

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};

function json(data, status = 200, cache = "no-store", head = false) {
  return new Response(head ? null : JSON.stringify(data), {
    status,
    headers: {
      ...CORS_HEADERS,
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": cache
    }
  });
}

function decodeSegment(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return null;
  }
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const method = request.method;

    if (method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: CORS_HEADERS
      });
    }

    if (method !== "GET" && method !== "HEAD") {
      return json({ error: "Method not allowed" }, 405);
    }

    const head = method === "HEAD";
    const path = url.pathname;

    if (path === "/" || path === "/health") {
      return json({
        name: "Git Nuvio",
        status: "online",
        version: MANIFEST.version
      }, 200, "no-store", head);
    }

    if (path === "/manifest.json") {
      return json(
        MANIFEST,
        200,
        "public, max-age=300",
        head
      );
    }

    const parts = path.split("/").filter(Boolean);

    if (parts[0] === "catalog" && (parts.length === 3 || parts.length === 4)) {
      const type = decodeSegment(parts[1]);
      const lastPart = parts[parts.length - 1];

      if (
        !TYPES.includes(type) ||
        !lastPart.endsWith(".json")
      ) {
        return json({ error: "Invalid catalog request" }, 400, "no-store", head);
      }

      return json(
        { metas: [] },
        200,
        "public, max-age=60",
        head
      );
    }

    return json({ error: "Not found" }, 404, "no-store", head);
  }
};
