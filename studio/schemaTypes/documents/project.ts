import { defineField, defineType } from 'sanity'
import { orderRankField, orderRankOrdering } from '@sanity/orderable-document-list'
import { CaseIcon } from '@sanity/icons/Case'

export const project = defineType({
  name: 'project',
  title: 'Projekt',
  type: 'document',
  icon: CaseIcon,
  orderings: [orderRankOrdering],
  fields: [
    defineField({
      name: 'name',
      title: 'Názov',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Krátky popis',
      description: 'Jedna veta pod názvom, napr. „Eshop pre predaj motokár a súčiastok".',
      type: 'text',
      rows: 2,
      validation: (rule) => rule.required().max(160),
    }),
    defineField({
      name: 'url',
      title: 'Odkaz na web',
      type: 'url',
      validation: (rule) => rule.required().uri({ scheme: ['http', 'https'] }),
    }),
    defineField({
      name: 'category',
      title: 'Kategória',
      description: 'Nepovinné, napr. „Web" alebo „Identita + Web".',
      type: 'string',
    }),
    defineField({
      name: 'image',
      title: 'Screenshot',
      description: 'Ideálne 1600 × 1000 px (pomer 16:10). Bodom „hotspot" určíš, čo má ostať viditeľné.',
      type: 'image',
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    orderRankField({ type: 'project' }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'description', media: 'image' },
  },
})
