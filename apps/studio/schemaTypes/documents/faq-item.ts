import { defineField, defineType } from 'sanity'
import { orderRankField, orderRankOrdering } from '@sanity/orderable-document-list'
import { HelpCircleIcon } from '@sanity/icons/HelpCircle'

export const faqItem = defineType({
  name: 'faqItem',
  title: 'Otázka',
  type: 'document',
  icon: HelpCircleIcon,
  orderings: [orderRankOrdering],
  fields: [
    defineField({
      name: 'question',
      title: 'Otázka',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'answer',
      title: 'Odpoveď',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    orderRankField({ type: 'faqItem' }),
  ],
  preview: {
    select: { title: 'question', subtitle: 'answer' },
  },
})
