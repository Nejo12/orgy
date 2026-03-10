import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'settings',
  title: 'Einstellungen',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Titel',
      type: 'string',
      initialValue: 'Site Einstellungen',
      readOnly: true,
    }),
    defineField({
      name: 'siteName',
      title: 'Seitenname',
      type: 'string',
      initialValue: 'Streetshop.at',
    }),
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'announcementBar',
      title: 'Ankündigungsleiste',
      type: 'object',
      fields: [
        {
          name: 'enabled',
          title: 'Aktiviert',
          type: 'boolean',
          initialValue: true,
        },
        {
          name: 'text',
          title: 'Text',
          type: 'string',
          initialValue: 'Kostenloser Versand ab €50 | Sichere Bezahlung',
        },
        {
          name: 'backgroundColor',
          title: 'Hintergrundfarbe',
          type: 'string',
          options: {
            list: [
              { title: 'Street Red', value: '#E31E24' },
              { title: 'Street Black', value: '#0A0A0A' },
              { title: 'Street Yellow', value: '#FFC600' },
            ],
          },
          initialValue: '#E31E24',
        },
      ],
    }),
    defineField({
      name: 'contactInfo',
      title: 'Kontaktinformationen',
      type: 'object',
      fields: [
        {
          name: 'email',
          title: 'E-Mail',
          type: 'string',
          validation: (Rule) => Rule.email(),
        },
        {
          name: 'phone',
          title: 'Telefon',
          type: 'string',
        },
        {
          name: 'address',
          title: 'Adresse',
          type: 'text',
          rows: 3,
        },
      ],
    }),
    defineField({
      name: 'socialMedia',
      title: 'Social Media',
      type: 'object',
      fields: [
        {
          name: 'instagram',
          title: 'Instagram',
          type: 'url',
        },
        {
          name: 'facebook',
          title: 'Facebook',
          type: 'url',
        },
        {
          name: 'youtube',
          title: 'YouTube',
          type: 'url',
        },
        {
          name: 'twitter',
          title: 'Twitter',
          type: 'url',
        },
      ],
    }),
    defineField({
      name: 'newsletter',
      title: 'Newsletter',
      type: 'object',
      fields: [
        {
          name: 'enabled',
          title: 'Aktiviert',
          type: 'boolean',
          initialValue: true,
        },
        {
          name: 'title',
          title: 'Titel',
          type: 'string',
          initialValue: 'Stay Connected',
        },
        {
          name: 'description',
          title: 'Beschreibung',
          type: 'text',
          rows: 2,
          initialValue:
            'Melde dich für unseren Newsletter an und erhalte 10% Rabatt auf deine erste Bestellung!',
        },
        {
          name: 'discountPercentage',
          title: 'Rabatt %',
          type: 'number',
          initialValue: 10,
        },
      ],
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Site Einstellungen',
      };
    },
  },
});
