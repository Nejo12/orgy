import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'order',
  title: 'Bestellung',
  type: 'document',
  fields: [
    defineField({
      name: 'orderNumber',
      title: 'Bestellnummer',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'createdAt',
      title: 'Erstellt am',
      type: 'datetime',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'customer',
      title: 'Kunde',
      type: 'object',
      fields: [
        defineField({
          name: 'email',
          title: 'E-Mail',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'firstName',
          title: 'Vorname',
          type: 'string',
        }),
        defineField({
          name: 'lastName',
          title: 'Nachname',
          type: 'string',
        }),
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'shippingAddress',
      title: 'Lieferadresse',
      type: 'object',
      fields: [
        defineField({ name: 'firstName', title: 'Vorname', type: 'string' }),
        defineField({ name: 'lastName', title: 'Nachname', type: 'string' }),
        defineField({ name: 'street', title: 'Straße', type: 'string' }),
        defineField({ name: 'city', title: 'Stadt', type: 'string' }),
        defineField({ name: 'postalCode', title: 'PLZ', type: 'string' }),
        defineField({ name: 'country', title: 'Land', type: 'string' }),
        defineField({ name: 'phone', title: 'Telefon', type: 'string' }),
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'items',
      title: 'Artikel',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'productId', title: 'Produkt-ID', type: 'string' }),
            defineField({ name: 'variantId', title: 'Varianten-ID', type: 'string' }),
            defineField({
              name: 'name',
              title: 'Artikelname',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({ name: 'slug', title: 'Slug', type: 'string' }),
            defineField({ name: 'sku', title: 'SKU', type: 'string' }),
            defineField({ name: 'size', title: 'Größe', type: 'string' }),
            defineField({ name: 'color', title: 'Farbe', type: 'string' }),
            defineField({ name: 'imageUrl', title: 'Bild URL', type: 'url' }),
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
            defineField({
              name: 'lineTotal',
              title: 'Zeilensumme',
              type: 'number',
              validation: (Rule) => Rule.required().min(0),
            }),
            defineField({
              name: 'currency',
              title: 'Währung',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
          ],
        },
      ],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'pricing',
      title: 'Preisübersicht',
      type: 'object',
      fields: [
        defineField({
          name: 'subtotal',
          title: 'Zwischensumme',
          type: 'number',
          validation: (Rule) => Rule.required().min(0),
        }),
        defineField({
          name: 'shipping',
          title: 'Versand',
          type: 'number',
          validation: (Rule) => Rule.required().min(0),
        }),
        defineField({
          name: 'tax',
          title: 'Steuer',
          type: 'number',
          validation: (Rule) => Rule.required().min(0),
        }),
        defineField({
          name: 'discount',
          title: 'Rabatt',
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
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'stripe',
      title: 'Stripe',
      type: 'object',
      fields: [
        defineField({
          name: 'checkoutSessionId',
          title: 'Checkout Session ID',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
        defineField({ name: 'paymentIntentId', title: 'Payment Intent ID', type: 'string' }),
        defineField({ name: 'customerId', title: 'Customer ID', type: 'string' }),
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'paymentStatus',
      title: 'Zahlungsstatus',
      type: 'string',
      options: {
        list: [
          { title: 'Ausstehend', value: 'pending' },
          { title: 'Bezahlt', value: 'paid' },
          { title: 'Fehlgeschlagen', value: 'failed' },
          { title: 'Rückerstattet', value: 'refunded' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'fulfillmentStatus',
      title: 'Fulfillment Status',
      type: 'string',
      options: {
        list: [
          { title: 'Unfulfilled', value: 'unfulfilled' },
          { title: 'Processing', value: 'processing' },
          { title: 'Shipped', value: 'shipped' },
          { title: 'Delivered', value: 'delivered' },
          { title: 'Cancelled', value: 'cancelled' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'orderNumber',
      subtitle: 'customer.email',
      total: 'pricing.total',
      status: 'paymentStatus',
    },
    prepare(selection) {
      const { title, subtitle, total, status } = selection;
      return {
        title,
        subtitle: `${subtitle || 'kein Kunde'} · €${Number(total || 0).toFixed(2)} · ${status || 'unknown'}`,
      };
    },
  },
});
