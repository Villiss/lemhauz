import { defineField, defineType } from 'sanity'
import { orderRankField, orderRankOrdering } from '@sanity/orderable-document-list'
import { CommentIcon } from '@sanity/icons/Comment'

export const testimonial = defineType({
  name: 'testimonial',
  title: 'Referencia',
  type: 'document',
  icon: CommentIcon,
  orderings: [orderRankOrdering],
  fields: [
    defineField({
      name: 'quote',
      title: 'Citát',
      description: 'Presne tak, ako to klient napísal — bez úprav.',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'name',
      title: 'Meno',
      description: 'Napr. „Tomáš S."',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'company',
      title: 'Firma',
      description: 'Nepovinné.',
      type: 'string',
    }),
    orderRankField({ type: 'testimonial' }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'quote' },
  },
})
