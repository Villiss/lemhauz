import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

import { contactPackageLabels, contactSchema, isEmail } from '@/lib/contactSchema';
import { createRateLimiter, getClientIp } from '@/lib/rateLimit';

const resend = new Resend(process.env.RESEND_API_KEY);

const ALLOWED_ORIGINS = ['https://lemhauz.sk', 'https://www.lemhauz.sk'];

const SILENT_SUCCESS = { message: 'Email bol úspešne odoslaný' };

// A real person sends one inquiry, maybe a correction — five per 10 minutes is plenty.
const isRateLimited = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

function isTrustedOrigin(req: NextRequest): boolean {
  if (process.env.NODE_ENV !== 'production') {
    return true;
  }

  const origin = req.headers.get('origin');
  if (origin) {
    return ALLOWED_ORIGINS.includes(origin);
  }

  const referer = req.headers.get('referer');
  return referer !== null && ALLOWED_ORIGINS.some((allowed) => referer.startsWith(allowed));
}

// User input goes into the email HTML — escape it so nobody can inject markup into our inbox.
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(req: NextRequest) {
  try {
    // Requesty mimo nášho frontendu (priame API volania botov) tichým 200
    // odradíme bez odoslania mailu, aby bot nevedel, že bol odhalený.
    if (!isTrustedOrigin(req)) {
      return NextResponse.json(SILENT_SUCCESS, { status: 200 });
    }

    if (isRateLimited(getClientIp(req.headers))) {
      return NextResponse.json(
        { error: 'Príliš veľa pokusov. Skúste to znova o pár minút.' },
        { status: 429 }
      );
    }

    const body = await req.json();

    // Honeypot pole – neviditeľné pre človeka, boty ho zvyknú vyplniť.
    if (body?.company) {
      return NextResponse.json(SILENT_SUCCESS, { status: 200 });
    }

    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? 'Skontrolujte vyplnené údaje' },
        { status: 400 }
      );
    }

    const { packageId, name, contact, message } = parsed.data;
    const packageLabel = contactPackageLabels[packageId];
    const messageHtml = message
      ? escapeHtml(message).replace(/\n/g, '<br>')
      : '<em>Bez správy</em>';

    const { data, error } = await resend.emails.send({
      from: 'Lemhauz <info@lemhauz.sk>',
      to: ['lukas.vilim@lemhauz.sk'],
      subject: `Nový dopyt: ${packageLabel} – ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Nový dopyt z kontaktného formulára</h2>
          <div style="background: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Balík:</strong> ${escapeHtml(packageLabel)}</p>
            <p><strong>Meno:</strong> ${escapeHtml(name)}</p>
            <p><strong>Kontakt:</strong> ${escapeHtml(contact)}</p>
          </div>
          <div style="background: white; padding: 20px; border-radius: 8px; border-left: 4px solid #0a0a0a;">
            <h3 style="color: #333; margin-top: 0;">Správa:</h3>
            <p style="line-height: 1.6; color: #555;">${messageHtml}</p>
          </div>
        </div>
      `,
      // Phone-only inquiries have no address to reply to.
      replyTo: isEmail(contact) ? contact : undefined,
    });

    if (error) {
      console.error('Resend odmietol email:', error);
      return NextResponse.json(
        { error: 'Chyba pri odosielaní emailu' },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { message: 'Email bol úspešne odoslaný', data },
      { status: 200 }
    );
  } catch (error) {
    console.error('Chyba pri odosielaní emailu:', error);
    return NextResponse.json(
      { error: 'Chyba pri odosielaní emailu' },
      { status: 500 }
    );
  }
}
