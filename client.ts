import { createClient } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";

export const projectId = "9r33i0al";
export const dataset = "production";

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2024-01-01",
  useCdn: true,
});

const builder = imageUrlBuilder(client);

export const urlFor = (source: SanityImageSource) => builder.image(source);

export const SETTINGS_ID = "settings";

export const settingsQuery = (projection: string) =>
  `*[_id == "${SETTINGS_ID}"][0]{${projection}}`;

export default client;
