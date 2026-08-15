import { defineField, defineType } from "sanity";

export const post = defineType({
  name: "post",
  title: "Inlägg",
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
      name: "excerpt",
      title: "Utdrag",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "body",
      title: "Innehåll",
      type: "blockContent",
    }),
    defineField({
      name: "product",
      title: "Kopplad produkt",
      type: "reference",
      to: [{ type: "product" }],
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "excerpt",
    },
  },
});
