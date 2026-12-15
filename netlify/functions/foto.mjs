import { speicherFuer } from "./_speicher.mjs";

export default async (req) => {
  const pfad = decodeURIComponent(new URL(req.url).pathname).replace(/^\/+/, "");
  if (!/^(fotos|mini)\/[A-Za-z0-9._\- ()]+\.jpe?g$/i.test(pfad)) {
    return new Response("Nicht gefunden", { status: 404 });
  }
  try {
    const daten = await speicherFuer(req).get(pfad, { type: "arrayBuffer" });
    if (daten) {
      return new Response(daten, {
        status: 200,
        headers: { "content-type": "image/jpeg", "cache-control": "public, max-age=0, must-revalidate" },
      });
    }
  } catch (e) {
    console.error("Foto nicht lesbar:", e && e.message);
  }
  return new Response("Nicht gefunden", { status: 404 });
};
