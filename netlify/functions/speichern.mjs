import { timingSafeEqual } from "node:crypto";
import { speicherFuer } from "./_speicher.mjs";

const antwort = (status, obj) =>
  new Response(JSON.stringify(obj), { status, headers: { "content-type": "application/json" } });

function pinOk(gegeben) {
  const soll = process.env.BEARBEITEN_PIN || "";
  if (!soll || typeof gegeben !== "string") return false;
  const a = Buffer.from(gegeben), b = Buffer.from(soll);
  return a.length === b.length && timingSafeEqual(a, b);
}

async function bearbeite(req) {
  if (req.method !== "POST") return antwort(405, { fehler: "Nur POST" });
  if (!pinOk(req.headers.get("x-pin"))) return antwort(401, { fehler: "Falscher PIN" });

  let body;
  try { body = await req.json(); } catch { return antwort(400, { fehler: "Ungültige Anfrage" }); }

  if (body.aktion === "foto") {
    const pfad = String(body.pfad || "");
    if (!/^(fotos|mini)\/[A-Za-z0-9._\- ()]+\.jpe?g$/i.test(pfad)) return antwort(400, { fehler: "Ungültiger Pfad" });
    const bytes = Buffer.from(String(body.datenBase64 || ""), "base64");
    if (bytes.length < 100 || bytes.length > 4_500_000) return antwort(400, { fehler: "Foto leer oder zu groß" });
    if (!(bytes[0] === 0xff && bytes[1] === 0xd8)) return antwort(400, { fehler: "Kein JPEG" });
    await speicherFuer(req).set(pfad, bytes);
    return antwort(200, { ok: true });
  }

  if (body.aktion === "daten") {
    const text = String(body.datenJs || "");
    if (text.length < 50 || text.length > 2_000_000 || !text.includes("const ARTIKEL")) {
      return antwort(400, { fehler: "Daten unvollständig" });
    }
    await speicherFuer(req).set("daten.js", text);
    return antwort(200, { ok: true });
  }

  return antwort(400, { fehler: "Unbekannte Aktion" });
}

export default async (req) => {
  try { return await bearbeite(req); }
  catch (e) {
    console.error("speichern:", e && e.message);
    return antwort(500, { fehler: "Speicher nicht erreichbar" });
  }
};
