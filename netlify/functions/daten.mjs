import { speicherFuer } from "./_speicher.mjs";

export default async (req) => {
  const kopf = {
    "content-type": "text/javascript; charset=utf-8",
    "cache-control": "no-store",
  };
  try {
    const text = await speicherFuer(req).get("daten.js", { type: "text" });
    if (text) return new Response(text, { status: 200, headers: kopf });
  } catch (e) {
    console.error("Speicher nicht lesbar, nehme Basisdatei:", e && e.message);
  }
  const basis = await fetch(new URL("/daten-basis.js", req.url));
  return new Response(await basis.text(), { status: basis.status, headers: kopf });
};
