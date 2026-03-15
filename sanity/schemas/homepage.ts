import { defineField, defineType } from "sanity";

export default defineType({
  name: "homepage",
  title: "Homepage",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Titel",
      type: "string",
      initialValue: "Homepage Einstellungen",
      readOnly: true,
    }),
    defineField({
      name: "heroSlides",
      title: "Hero Slides",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "image",
              title: "Bild",
              type: "image",
              options: {
                hotspot: true,
              },
              validation: (Rule) => Rule.required(),
            },
            {
              name: "title",
              title: "Titel",
              type: "string",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "subtitle",
              title: "Untertitel",
              type: "string",
            },
            {
              name: "ctaText",
              title: "CTA Text",
              type: "string",
              initialValue: "Jetzt Shoppen",
            },
            {
              name: "ctaLink",
              title: "CTA Link",
              type: "string",
              initialValue: "/produkte",
            },
          ],
          preview: {
            select: {
              title: "title",
              media: "image",
            },
          },
        },
      ],
      validation: (Rule) => Rule.max(5),
    }),
    defineField({
      name: "featuredCategories",
      title: "Featured Kategorien",
      type: "array",
      of: [
        {
          type: "reference",
          to: [{ type: "category" }],
        },
      ],
      validation: (Rule) => Rule.max(6),
    }),
    defineField({
      name: "featuredProducts",
      title: "Featured Produkte",
      type: "array",
      of: [
        {
          type: "reference",
          to: [{ type: "product" }],
        },
      ],
      validation: (Rule) => Rule.max(8),
    }),
    defineField({
      name: "brandStory",
      title: "Brand Story",
      type: "object",
      fields: [
        {
          name: "title",
          title: "Titel",
          type: "string",
        },
        {
          name: "content",
          title: "Inhalt",
          type: "array",
          of: [{ type: "block" }],
        },
        {
          name: "image",
          title: "Bild",
          type: "image",
          options: {
            hotspot: true,
          },
        },
        {
          name: "ctaText",
          title: "CTA Text",
          type: "string",
        },
        {
          name: "ctaLink",
          title: "CTA Link",
          type: "string",
        },
      ],
    }),
    defineField({
      name: "demoHero",
      title: "Demo Hero Content",
      type: "object",
      fields: [
        {
          name: "eyebrow",
          title: "Eyebrow",
          type: "string",
        },
        {
          name: "headline",
          title: "Headline",
          type: "string",
        },
        {
          name: "supportingCopy",
          title: "Supporting Copy",
          type: "text",
          rows: 3,
        },
        {
          name: "microCopy",
          title: "Micro Copy",
          type: "string",
        },
        {
          name: "actions",
          title: "Actions",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "label",
                  title: "Label",
                  type: "string",
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: "href",
                  title: "Link",
                  type: "string",
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: "variant",
                  title: "Variante",
                  type: "string",
                  options: {
                    list: ["primary", "secondary"],
                  },
                  initialValue: "primary",
                },
              ],
            },
          ],
          validation: (Rule) => Rule.max(3),
        },
        {
          name: "highlights",
          title: "Highlights",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "label",
                  title: "Label",
                  type: "string",
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: "value",
                  title: "Wert",
                  type: "string",
                  validation: (Rule) => Rule.required(),
                },
              ],
            },
          ],
          validation: (Rule) => Rule.max(4),
        },
        {
          name: "featureCards",
          title: "Feature Cards",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "title",
                  title: "Titel",
                  type: "string",
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: "subtitle",
                  title: "Untertitel",
                  type: "text",
                  rows: 3,
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: "accent",
                  title: "Accent",
                  type: "string",
                  options: {
                    list: ["red", "yellow"],
                  },
                  initialValue: "red",
                },
              ],
            },
          ],
          validation: (Rule) => Rule.max(3),
        },
      ],
    }),
    defineField({
      name: "featuredReleaseSection",
      title: "Featured Release Demo",
      type: "object",
      fields: [
        {
          name: "id",
          title: "ID",
          type: "string",
        },
        {
          name: "sectionLabel",
          title: "Section Label",
          type: "string",
        },
        {
          name: "title",
          title: "Release Title",
          type: "string",
        },
        {
          name: "format",
          title: "Format",
          type: "string",
        },
        {
          name: "releaseNote",
          title: "Release Note",
          type: "string",
        },
        {
          name: "supportingCopy",
          title: "Supporting Copy",
          type: "text",
          rows: 4,
        },
        {
          name: "artwork",
          title: "Artwork Copy",
          type: "object",
          fields: [
            {
              name: "alt",
              title: "Alt Text",
              type: "string",
            },
            {
              name: "stamp",
              title: "Stamp",
              type: "string",
            },
            {
              name: "placeholderTitle",
              title: "Placeholder Title",
              type: "string",
            },
            {
              name: "placeholderSubtitle",
              title: "Placeholder Subtitle",
              type: "string",
            },
          ],
        },
        {
          name: "actions",
          title: "Release Actions",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "label",
                  title: "Label",
                  type: "string",
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: "href",
                  title: "Link",
                  type: "string",
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: "variant",
                  title: "Variante",
                  type: "string",
                  options: {
                    list: ["primary", "secondary", "ghost"],
                  },
                  initialValue: "primary",
                },
              ],
            },
          ],
          validation: (Rule) => Rule.max(4),
        },
      ],
    }),
    defineField({
      name: "upcomingShowsSection",
      title: "Upcoming Shows Demo",
      type: "object",
      fields: [
        {
          name: "sectionLabel",
          title: "Section Label",
          type: "string",
        },
        {
          name: "heading",
          title: "Heading",
          type: "string",
        },
        {
          name: "supportingCopy",
          title: "Supporting Copy",
          type: "text",
          rows: 3,
        },
        {
          name: "scheduleNote",
          title: "Schedule Note",
          type: "string",
        },
        {
          name: "items",
          title: "Shows",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "id",
                  title: "ID",
                  type: "string",
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: "date",
                  title: "Datum",
                  type: "object",
                  fields: [
                    {
                      name: "iso",
                      title: "ISO Datum",
                      type: "date",
                      validation: (Rule) => Rule.required(),
                    },
                    {
                      name: "day",
                      title: "Tag",
                      type: "string",
                    },
                    {
                      name: "month",
                      title: "Monat",
                      type: "string",
                    },
                    {
                      name: "weekday",
                      title: "Wochentag",
                      type: "string",
                    },
                  ],
                },
                {
                  name: "city",
                  title: "Stadt",
                  type: "string",
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: "venue",
                  title: "Venue",
                  type: "string",
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: "support",
                  title: "Support Line",
                  type: "string",
                },
                {
                  name: "cta",
                  title: "CTA",
                  type: "object",
                  fields: [
                    {
                      name: "label",
                      title: "Label",
                      type: "string",
                      validation: (Rule) => Rule.required(),
                    },
                    {
                      name: "href",
                      title: "Link",
                      type: "string",
                    },
                    {
                      name: "kind",
                      title: "Typ",
                      type: "string",
                      options: {
                        list: ["tickets", "status"],
                      },
                      initialValue: "tickets",
                    },
                    {
                      name: "tone",
                      title: "Tone",
                      type: "string",
                      options: {
                        list: ["live", "soon", "sold-out"],
                      },
                      initialValue: "live",
                    },
                  ],
                },
              ],
            },
          ],
          validation: (Rule) => Rule.max(6),
        },
      ],
    }),
    defineField({
      name: "socialSection",
      title: "Social Links Demo",
      type: "object",
      fields: [
        {
          name: "sectionLabel",
          title: "Section Label",
          type: "string",
        },
        {
          name: "heading",
          title: "Heading",
          type: "string",
        },
        {
          name: "supportingCopy",
          title: "Supporting Copy",
          type: "text",
          rows: 3,
        },
        {
          name: "actions",
          title: "Social Links",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "label",
                  title: "Label",
                  type: "string",
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: "href",
                  title: "Link",
                  type: "string",
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: "variant",
                  title: "Variante",
                  type: "string",
                  options: {
                    list: ["primary", "secondary", "ghost"],
                  },
                  initialValue: "primary",
                },
              ],
            },
          ],
          validation: (Rule) => Rule.max(4),
        },
      ],
    }),
  ],
  preview: {
    prepare() {
      return {
        title: "Homepage Einstellungen",
      };
    },
  },
});
