import { contactSchema } from '../lib/contact';

const valid = {
  name: 'Budi',
  email: 'budi@gmail.com',
  reason: 'Freelance project',
  message: 'Halo, saya mau bikin website toko.',
};

type Case = {
  label: string;
  input: Record<string, string>;
  expectOk: boolean;
  expectErrorOn?: string;
};

const cases: Case[] = [
  { label: 'data valid', input: valid, expectOk: true },
  {
    label: 'spasi di sekitar nilai di-trim',
    input: { ...valid, name: '  Budi  ' },
    expectOk: true,
  },
  {
    label: 'nama kosong',
    input: { ...valid, name: '' },
    expectOk: false,
    expectErrorOn: 'name',
  },
  {
    label: 'nama 1 huruf',
    input: { ...valid, name: 'B' },
    expectOk: false,
    expectErrorOn: 'name',
  },
  {
    label: 'email tanpa @',
    input: { ...valid, email: 'budi.gmail.com' },
    expectOk: false,
    expectErrorOn: 'email',
  },
  {
    label: 'reason di luar pilihan',
    input: { ...valid, reason: 'Spam' },
    expectOk: false,
    expectErrorOn: 'reason',
  },
  {
    label: 'pesan terlalu pendek',
    input: { ...valid, message: 'hi' },
    expectOk: false,
    expectErrorOn: 'message',
  },
  {
    label: 'pesan > 2000 karakter',
    input: { ...valid, message: 'a'.repeat(2001) },
    expectOk: false,
    expectErrorOn: 'message',
  },
  {
    label: 'pesan hanya spasi',
    input: { ...valid, message: '        ' },
    expectOk: false,
    expectErrorOn: 'message',
  },
];

let failed = 0;
for (const c of cases) {
  const r = contactSchema.safeParse(c.input);
  const errorFields = r.success
    ? []
    : r.error.issues.map((i) => String(i.path[0]));
  const pass =
    r.success === c.expectOk &&
    (!c.expectErrorOn || errorFields.includes(c.expectErrorOn));
  if (!pass) failed++;
  console.log(
    `${pass ? 'PASS' : 'FAIL'}  ${c.label}${r.success ? '' : '  -> ' + errorFields.join(', ')}`
  );
}
console.log(failed === 0 ? '\nSemua test lolos' : `\n${failed} test gagal`);
process.exit(failed === 0 ? 0 : 1);
