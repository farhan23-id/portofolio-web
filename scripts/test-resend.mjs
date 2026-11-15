import { Resend } from 'resend';

const apiKey = process.env.RESEND_API_KEY;
const to = process.env.CONTACT_TO_EMAIL;

if (!apiKey || !to) {
  console.error('GAGAL: RESEND_API_KEY atau CONTACT_TO_EMAIL belum terbaca.');
  console.error(
    'Pastikan .env.local ada di folder paling luar dan dijalankan dengan --env-file.'
  );
  process.exit(1);
}

console.log(`Key terbaca : ${apiKey.slice(0, 5)}… (${apiKey.length} karakter)`);
console.log(`Tujuan      : ${to}`);

const resend = new Resend(apiKey);
const { data, error } = await resend.emails.send({
  from: 'Portfolio <onboarding@resend.dev>',
  to,
  subject: '[Test] Form kontak portofolio',
  text: 'Kalau kamu membaca ini, Resend dan API key sudah bekerja.',
});

if (error) {
  console.error('\nGAGAL dari Resend:', error.name, '-', error.message);
  process.exit(1);
}

console.log('\nBERHASIL. ID email:', data.id);
console.log(
  'Cek inbox Gmail (dan folder Spam), serta dashboard Resend > Emails.'
);
