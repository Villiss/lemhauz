import type { StructureResolver } from 'sanity/structure'
import { orderableDocumentListDeskItem } from '@sanity/orderable-document-list'
import { CaseIcon } from '@sanity/icons/Case'
import { CommentIcon } from '@sanity/icons/Comment'
import { HelpCircleIcon } from '@sanity/icons/HelpCircle'

// Every list is sorted by drag & drop; that order is the order on the website.
export const structure: StructureResolver = (S, context) =>
  S.list()
    .title('Obsah')
    .items([
      orderableDocumentListDeskItem({ type: 'project', title: 'Projekty', icon: CaseIcon, S, context }),
      orderableDocumentListDeskItem({ type: 'testimonial', title: 'Referencie', icon: CommentIcon, S, context }),
      orderableDocumentListDeskItem({ type: 'faqItem', title: 'Časté otázky', icon: HelpCircleIcon, S, context }),
    ])
