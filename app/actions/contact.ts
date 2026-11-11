'use server';

import { Resend } from 'resend';
import {
  contactSchema,
  type ContactState,
  type ContactField,
} from '@/lib/contact';

const SUCCESS =
  'Thanks! Your message landed in my inbox. I usually reply the same day.';

export async function sendContact(
  _prev: ContactState,
  formData: FormData
): Promise<ContactState> {
  // honeypot: bot mengisi field tersembunyi ini, manusia tidak
  if (String(formData.get('website') ?? '').length > 0) {
    return { status: 'success', message: SUCCESS };
  }

  const values = {
    name: String(formData.get('name') ?? ''),
    email: String(formData.get('email') ?? ''),
    reason: String(formData.get('reason') ?? ''),
    message: String(formData.get('message') ?? ''),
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

  const { name, email, reason, message } = parsed.data;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: 'Portfolio <onboarding@resend.dev>',
      to,
      replyTo: email, // tombol Reply di inbox langsung ke pengirim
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
