import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemaTypes";

export default defineConfig({
  name: "marinas-atelje",
  title: "Marinas Ateljé",
  projectId: "9r33i0al",
  dataset: "production",
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Innehåll")
          .items([
            S.listItem()
              .title("Inställningar")
              .id("settings")
              .child(
                S.documentTypeList("settings").title("Inställningar")
              ),
            S.documentTypeListItem("post").title("Inlägg"),
            S.documentTypeListItem("product").title("Produkter"),
            S.documentTypeListItem("category").title("Kategorier"),
          ]),
    }),
    visionTool(),
  ],
  schema: {
    types: schemaTypes,
  },
});
