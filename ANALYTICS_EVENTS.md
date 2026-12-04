# Custom Analytics Events - Lemhauz Website

Prehľad custom events, ktoré web posiela do `@vercel/analytics`. Všetky sú definované v `lib/analytics.ts`.

## Events

| Event Name | Properties | Kde sa posiela |
|------------|------------|----------------|
| `Package_CTA_Clicked` | `package: string` | Klik na tlačidlo v karte balíka (predvyplní balík vo formulári) |
| `Contact_Form_Submitted` | `package: string` | Odoslanie kontaktného formulára |
| `Contact_Form_Success` | `package: string` | Formulár úspešne odoslaný (hlavný konverzný event) |
| `Contact_Form_Error` | `error_type: "server" \| "network"` | Odoslanie zlyhalo na serveri alebo v sieti |

**Hodnoty `package`:** `complete`, `identity`, `digital`, `undecided` (zdroj: `contactPackageIds` v `lib/contactSchema.ts`).

Návštevnosť stránok meria `<Analytics />` v `app/layout.tsx` automaticky, bez custom eventu.

## Odporúčané metriky

- **Konverzia:** `Contact_Form_Success` / návštevy homepage
- **Záujem o balíky:** `Package_CTA_Clicked` podľa `package`
- **Úspešnosť formulára:** `Contact_Form_Success` / `Contact_Form_Submitted`

## Použitie

```typescript
import { Analytics } from '@/lib/analytics';

Analytics.packageCtaClicked('complete');
Analytics.contactForm.success('identity');
```
