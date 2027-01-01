import { createServer } from "node:http";
import { URL } from "node:url";
import pg from "pg";

const { Pool } = pg;
const port = Number(process.env.PORT ?? 3001);
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is required");
}

const pool = new Pool({ connectionString });

function json(response, status, body) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  response.end(JSON.stringify(body));
}

async function queryRows(sql, params = []) {
  const result = await pool.query(sql, params);
  return result.rows;
}

const server = createServer(async (request, response) => {
  const url = new URL(request.url ?? "/", "http://localhost");
  if (request.method !== "GET") {
    json(response, 405, { error: "Method not allowed" });
    return;
  }

  try {
    if (url.pathname === "/") {
      await pool.query("SELECT 1");
      json(response, 200, { status: "ok", database: "connected" });
      return;
    }
    if (url.pathname === "/customers") {
      json(response, 200, await queryRows("SELECT id, name, account, neighborhood, last_interaction AS last FROM customers ORDER BY name"));
      return;
    }
    if (url.pathname === "/templates") {
      json(response, 200, await queryRows("SELECT id, name, use, edited, status, body FROM templates ORDER BY name"));
      return;
    }
    if (url.pathname === "/reference") {
      json(response, 200, await queryRows("SELECT id, topic, value, source, review FROM reference_records ORDER BY topic"));
      return;
    }
    json(response, 404, { error: "Not found" });
  } catch (error) {
    console.error(error);
    json(response, 500, { error: "Database request failed" });
  }
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Care Assist API listening on http://localhost:${port}`);
});
