import { getStore } from "@netlify/blobs";

// Live und Test (Branch-/Vorschau-Adressen mit "--") haben getrennte Speicher,
// damit Tests nie die echte Seite verändern.
export function speicherFuer(req) {
  const host = new URL(req.url).hostname;
  const test = host.includes("--") || host === "localhost";
  const name = test ? "ff-test" : "ff-live";
  const siteID = process.env.BLOBS_SITE_ID;
  const token = process.env.BLOBS_TOKEN;
  return siteID && token ? getStore({ name, siteID, token }) : getStore(name);
}
