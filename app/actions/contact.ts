'use server';

import { headers } from 'next/headers';
import { Resend } from 'resend';
import { rateLimit } from '@/lib/rate-limit';
import {
  contactSchema,
  type ContactState,
  type ContactField,
} from '@/lib/contact';

const SUCCESS =
  'Thanks! Your message landed in my inbox. I usually reply the same day.';

const text = (value: FormDataEntryValue | null): string =>
  typeof value === 'string' ? value : '';

export async function sendContact(
  _prev: ContactState,
  formData: FormData
): Promise<ContactState> {
  const HONEYPOT_FIELD = 'website';

  if (text(formData.get(HONEYPOT_FIELD)).length > 0) {
    return { status: 'success', message: SUCCESS };
  }

  const values = {
    name: text(formData.get('name')),
    email: text(formData.get('email')),
    reason: text(formData.get('reason')),
    message: text(formData.get('message')),
  };

  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    const errors: Partial<Record<ContactField, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as ContactField;
      if (key && !errors[key]) errors[key] = issue.message;
    }
    return {
      status: 'error',
      message: 'Please check the highlighted fields.',
      errors,
      values,
    };
  }

  // 3. Rate limit (setelah validasi, supaya salah ketik tidak menghabiskan jatah)
  const h = await headers();
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';

  const allowed =
    rateLimit(`ip:${ip}`, 3, 10 * 60 * 1000) && // maks 3 pesan per 10 menit per IP
    rateLimit('global', 20, 60 * 60 * 1000); //    maks 20 pesan per jam secara total

  if (!allowed) {
    return {
      status: 'error',
      message: 'Too many messages. Please try again in a few minutes.',
      values,
    };
  }

  // 4. Cek konfigurasi
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error('[contact] RESEND_API_KEY / CONTACT_TO_EMAIL belum diisi');
    return {
      status: 'error',
      message: 'The form is not configured yet. Please email me directly.',
      values,
    };
  }

  // 5. Kirim email
  const { name, email, reason, message } = parsed.data;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: 'Portfolio <onboarding@resend.dev>',
      to,
      replyTo: email,
      subject: `[Portfolio] ${reason} - ${name.replace(/[\r\n]+/g, ' ')}`,
      text: `Name: ${name}\nEmail: ${email}\nReason: ${reason}\n\n${message}`,
    });

    if (error) throw new Error(error.message);
    return { status: 'success', message: SUCCESS };
  } catch (err) {
    console.error('[contact] gagal kirim', err);
    return {
      status: 'error',
      message: 'Something went wrong. Please try again or email me directly.',
      values,
    };
  }
}
