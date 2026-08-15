import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { CogIcon } from "@sanity/icons";
import { schemaTypes } from "./schemaTypes";

const SETTINGS_TYPE = "settings";
const SETTINGS_ID = "settings";
const SINGLETON_ACTIONS = new Set(["publish", "discardChanges", "restore"]);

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
              .id(SETTINGS_ID)
              .icon(CogIcon)
              .child(
                S.document()
                  .schemaType(SETTINGS_TYPE)
                  .documentId(SETTINGS_ID)
                  .title("Inställningar")
              ),
            S.divider(),
            S.documentTypeListItem("post").title("Inlägg"),
            S.documentTypeListItem("product").title("Produkter"),
            S.documentTypeListItem("category").title("Kategorier"),
          ]),
    }),
    visionTool(),
  ],
  schema: {
    types: schemaTypes,
    templates: (templates) =>
      templates.filter(({ schemaType }) => schemaType !== SETTINGS_TYPE),
  },
  document: {
    newDocumentOptions: (prev) =>
      prev.filter((template) => template.templateId !== SETTINGS_TYPE),
    actions: (prev, { schemaType }) =>
      schemaType === SETTINGS_TYPE
        ? prev.filter(({ action }) => action && SINGLETON_ACTIONS.has(action))
        : prev,
  },
});
