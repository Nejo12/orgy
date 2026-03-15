import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'order',
  title: 'Bestellung',
  type: 'document',
  fields: [
    defineField({
      name: 'stripeSessionId',
      title: 'Stripe Session ID',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'stripePaymentIntentId',
      title: 'Stripe Payment Intent ID',
      type: 'string',
    }),
    defineField({
      name: 'stripeCustomerId',
      title: 'Stripe Customer ID',
      type: 'string',
    }),
    defineField({
      name: 'customerEmail',
      title: 'Kunden E-Mail',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'customerName',
      title: 'Kundenname',
      type: 'string',
    }),
    defineField({
      name: 'shippingAddress',
      title: 'Lieferadresse Snapshot',
      type: 'object',
      fields: [
        defineField({ name: 'line1', title: 'Adresse Zeile 1', type: 'string' }),
        defineField({ name: 'line2', title: 'Adresse Zeile 2', type: 'string' }),
        defineField({ name: 'city', title: 'Stadt', type: 'string' }),
        defineField({ name: 'state', title: 'Bundesland', type: 'string' }),
        defineField({ name: 'postalCode', title: 'PLZ', type: 'string' }),
        defineField({ name: 'country', title: 'Land', type: 'string' }),
      ],
    }),
    defineField({
      name: 'items',
      title: 'Artikel Snapshot',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'productId',
              title: 'Produkt Identifier',
              type: 'string',
            }),
            defineField({
              name: 'name',
              title: 'Name Snapshot',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'quantity',
              title: 'Menge',
              type: 'number',
              validation: (Rule) => Rule.required().min(1),
            }),
            defineField({
              name: 'unitPrice',
              title: 'Einzelpreis',
              type: 'number',
              validation: (Rule) => Rule.required().min(0),
            }),
          ],
        },
      ],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'subtotal',
      title: 'Zwischensumme',
      type: 'number',
      validation: (Rule) => Rule.required().min(0),
    }),
    defineField({
      name: 'total',
      title: 'Gesamt',
      type: 'number',
      validation: (Rule) => Rule.required().min(0),
    }),
    defineField({
      name: 'currency',
      title: 'Währung',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'paymentStatus',
      title: 'Payment Status',
      type: 'string',
      options: {
        list: [
          { title: 'Pending', value: 'pending' },
          { title: 'Paid', value: 'paid' },
          { title: 'Failed', value: 'failed' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'createdAt',
      title: 'Created At',
      type: 'datetime',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'stripeSessionId',
      subtitle: 'customerEmail',
      total: 'total',
      status: 'paymentStatus',
    },
    prepare(selection) {
      const { title, subtitle, total, status } = selection;
      return {
        title: title || 'Order',
        subtitle: `${subtitle || 'kein Kunde'} · €${Number(total || 0).toFixed(2)} · ${status || 'unknown'}`,
      };
    },
  },
});
