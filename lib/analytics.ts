import { track } from '@vercel/analytics';

import type { ContactPackageId } from '@/lib/contactSchema';

// Tracking event definitions pre Lemhauz website (prehľad v ANALYTICS_EVENTS.md)
export const Analytics = {
  packageCtaClicked: (packageId: ContactPackageId) => {
    track('Package_CTA_Clicked', { package: packageId });
  },

  contactForm: {
    submitted: (packageId: ContactPackageId) => track('Contact_Form_Submitted', { package: packageId }),
    success: (packageId: ContactPackageId) => track('Contact_Form_Success', { package: packageId }),
    error: (errorType: 'server' | 'network') => track('Contact_Form_Error', { error_type: errorType }),
  },
};
