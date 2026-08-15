import { defineField, defineType } from "sanity";

export const settings = defineType({
  name: "settings",
  title: "Inställningar",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Titel",
      type: "string",
    }),
    defineField({
      name: "aboutme",
      title: "Om mig-inlägg",
      type: "reference",
      to: [{ type: "post" }],
    }),
    defineField({
      name: "messageBlog",
      title: "Meddelande blogg",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "messageProducts",
      title: "Meddelande ateljé",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "messageImage",
      title: "Meddelandebild",
      type: "image",
      options: { hotspot: true },
    }),
  ],
});
