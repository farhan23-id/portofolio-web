// Buku catatan: nama (key) -> daftar jam kedatangan (milidetik sejak 1970)
const visits = new Map<string, number[]>();

// Bersih-bersih dijalankan kalau buku sudah berisi lebih dari 1000 nama (key)
const CLEANUP_THRESHOLD = 1000;

// Jendela waktu TERLAMA yang dipakai di seluruh kode (di sini: 1 jam, untuk 'global').
// Sebuah catatan baru dianggap basi kalau SEMUA jamnya lebih tua dari ini.
const MAX_WINDOW_MS = 60 * 60 * 1000;

export function rateLimit(
  key: string,
  limit: number,
  windowMs: number
): boolean {
  const now = Date.now();

  // 1. Bersih-bersih: hapus catatan yang sudah basi supaya memori tidak membengkak
  if (visits.size > CLEANUP_THRESHOLD) {
    for (const [name, timestamps] of visits) {
      const allExpired = timestamps.every(
        (time) => now - time >= MAX_WINDOW_MS
      );
      if (allExpired) visits.delete(name);
    }
  }

  // 2. Ambil jam kedatangan milik key ini, lalu buang yang sudah di luar jendela waktu
  const previous = visits.get(key) ?? [];
  const recent = previous.filter((time) => now - time < windowMs);

  // 3. Jatah sudah habis? Tolak (dan jangan dicatat)
  if (recent.length >= limit) {
    visits.set(key, recent);
    return false;
  }

  // 4. Masih ada jatah: catat kedatangan ini, lalu izinkan
  recent.push(now);
  visits.set(key, recent);
  return true;
}

// Khusus untuk testing
export function rateLimitSize(): number {
  return visits.size;
}
export function resetRateLimit(): void {
  visits.clear();
}
