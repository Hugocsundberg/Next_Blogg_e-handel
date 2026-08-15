import { defineField, defineType } from "sanity";

export const product = defineType({
  name: "product",
  title: "Produkt",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Titel",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "desc",
      title: "Beskrivning",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "images",
      title: "Bilder",
      type: "array",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            {
              name: "alt",
              type: "string",
              title: "Alt text",
            },
          ],
        },
      ],
    }),
    defineField({
      name: "price",
      title: "Pris (kr)",
      type: "number",
    }),
    defineField({
      name: "productWidth",
      title: "Bredd (cm)",
      type: "number",
    }),
    defineField({
      name: "productHeight",
      title: "Höjd (cm)",
      type: "number",
    }),
    defineField({
      name: "productDept",
      title: "Djup (cm)",
      type: "number",
    }),
    defineField({
      name: "sold",
      title: "Såld",
      type: "boolean",
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: "title",
      media: "images.0",
      sold: "sold",
    },
    prepare({ title, media, sold }) {
      return {
        title,
        subtitle: sold ? "Såld" : "Tillgänglig",
        media,
      };
    },
  },
});
