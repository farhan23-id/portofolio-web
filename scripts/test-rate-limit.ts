import { rateLimit, rateLimitSize, resetRateLimit } from '../lib/rate-limit';

// ---------- jam palsu: tes bisa "melompat waktu" tanpa menunggu ----------
const START = 1_000_000_000_000;
let fakeNow = START;
const realNow = Date.now;
Date.now = () => fakeNow;
const at = (ms: number) => {
  fakeNow = START + ms;
};
const SEC = 1000;
const MIN = 60 * SEC;

// ---------- alat bantu tes ----------
let failed = 0;
function check(label: string, actual: boolean, expected: boolean) {
  const pass = actual === expected;
  if (!pass) failed++;

  const status = pass ? 'PASS' : 'FAIL';
  const detail = pass ? '' : `  (dapat ${actual}, harusnya ${expected})`;

  console.log(`${status}  ${label}${detail}`);
}

// ---------- Tes 1: simulasi tabel di penjelasan (3 kali per 10 menit) ----------
console.log('\n[1] Simulasi satu orang');
resetRateLimit();
const W = 10 * MIN;
at(0 * SEC);
check('detik 0   -> diizinkan', rateLimit('a', 3, W), true);
at(120 * SEC);
check('detik 120 -> diizinkan', rateLimit('a', 3, W), true);
at(300 * SEC);
check('detik 300 -> diizinkan', rateLimit('a', 3, W), true);
at(360 * SEC);
check('detik 360 -> DITOLAK (sudah 3)', rateLimit('a', 3, W), false);
at(660 * SEC);
check(
  'detik 660 -> diizinkan (catatan detik 0 sudah lewat 10 menit)',
  rateLimit('a', 3, W),
  true
);
at(670 * SEC);
check(
  'detik 670 -> DITOLAK lagi (isi: 120, 300, 660)',
  rateLimit('a', 3, W),
  false
);

// ---------- Tes 2: percobaan yang ditolak tidak dicatat ----------
console.log('\n[2] Percobaan ditolak tidak memperpanjang hukuman');
resetRateLimit();
at(0);
rateLimit('b', 3, W);
at(1 * SEC);
rateLimit('b', 3, W);
at(2 * SEC);
rateLimit('b', 3, W);
for (let i = 0; i < 50; i++) {
  at(100 * SEC + i * SEC);
  rateLimit('b', 3, W); // spam, semuanya ditolak
}
at(10 * MIN); // tepat 10 menit sejak percobaan pertama
check(
  '10 menit setelah percobaan pertama -> diizinkan walau sempat spam',
  rateLimit('b', 3, W),
  true
);

// ---------- Tes 3: tiap key punya jatah sendiri ----------
console.log('\n[3] Key berbeda tidak saling mengganggu');
resetRateLimit();
at(0);
rateLimit('ip:1.1.1.1', 3, W);
rateLimit('ip:1.1.1.1', 3, W);
rateLimit('ip:1.1.1.1', 3, W);
check('ip:1.1.1.1 sudah habis', rateLimit('ip:1.1.1.1', 3, W), false);
check(
  'ip:2.2.2.2 masih punya jatah penuh',
  rateLimit('ip:2.2.2.2', 3, W),
  true
);

// ---------- Tes 4: gabungan IP + global, seperti di Server Action ----------
console.log('\n[4] Gabungan batas IP dan global (&&)');
resetRateLimit();
at(0);
// batas global dikecilkan jadi 5 supaya mudah dites
const allowRequest = (ip: string) =>
  rateLimit(`ip:${ip}`, 3, 10 * MIN) && rateLimit('global', 5, 60 * MIN);

check('IP A kirim 1', allowRequest('A'), true);
check('IP A kirim 2', allowRequest('A'), true);
check('IP A kirim 3', allowRequest('A'), true);
check('IP A kirim 4 -> DITOLAK oleh batas IP', allowRequest('A'), false);
// Karena && berhenti di pengecekan pertama, percobaan ke-4 tadi TIDAK memakai jatah global.
// Global baru terpakai 3, jadi B dan C masih boleh.
check('IP B kirim 1 (global ke-4)', allowRequest('B'), true);
check('IP C kirim 1 (global ke-5)', allowRequest('C'), true);
check('IP D kirim 1 -> DITOLAK oleh batas global', allowRequest('D'), false);

// ---------- Tes 5: bersih-bersih memori ----------
console.log('\n[5] Bersih-bersih memori');
resetRateLimit();
at(0);
for (let i = 0; i < 1001; i++) rateLimit(`ip:${i}`, 3, 10 * MIN);
rateLimit('global', 2, 60 * MIN);
rateLimit('global', 2, 60 * MIN); // jatah global (2 per jam) habis
check('buku berisi > 1000 key', rateLimitSize() > 1000, true);

at(30 * MIN);
rateLimit('ip:pemicu', 3, 10 * MIN); // panggilan dengan jendela PENDEK memicu bersih-bersih
check(
  'catatan global (jendela 1 jam) belum basi, harus tetap diingat setelah bersih-bersih',
  rateLimit('global', 2, 60 * MIN),
  false
);

at(61 * MIN);
rateLimit('ip:pemicu2', 3, 10 * MIN); // sekarang semua catatan lama sudah basi
check(
  'setelah > 1 jam, catatan basi dihapus (size mengecil)',
  rateLimitSize() <= 3,
  true
);

// ---------- selesai ----------
Date.now = realNow;
console.log(failed === 0 ? '\nSemua test lolos' : `\n${failed} test gagal`);
process.exit(failed === 0 ? 0 : 1);
