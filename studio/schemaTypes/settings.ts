import { defineField, defineType } from "sanity";
import { CogIcon } from "@sanity/icons";

export const settings = defineType({
  name: "settings",
  title: "Inställningar",
  type: "document",
  icon: CogIcon,
  fields: [
    defineField({
      name: "aboutme",
      title: "Om mig-inlägg",
      description:
        "Välj det inlägg som ska visas som Om mig i menyn. Det finns bara en inställning för hela sajten.",
      type: "reference",
      to: [{ type: "post" }],
      options: { disableNew: true },
    }),
    defineField({
      name: "messageBlog",
      title: "Meddelande blogg",
      description:
        "Bannertext högst upp på startsidan. Lämna tomt om ingen banner ska visas.",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "messageProducts",
      title: "Meddelande ateljé",
      description:
        "Bannertext högst upp i ateljén. Lämna tomt om ingen banner ska visas.",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "messageImage",
      title: "Meddelandebild",
      description: "Bilden som visas i banner-meddelandet.",
      type: "image",
      options: { hotspot: true },
    }),
  ],
  preview: {
    prepare() {
      return { title: "Inställningar" };
    },
  },
});
