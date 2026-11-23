'use client';

import { useEffect, type RefObject } from 'react';

const key = (id: string) => `returnTo:${id}`;

// Panggil sebelum pindah halaman
export function markReturnTo(id: string) {
  sessionStorage.setItem(key(id), '1');
}

// Pakai di section yang jadi tujuan kembali
export function useReturnToSection(
  id: string,
  ref: RefObject<HTMLElement | null>
) {
  useEffect(() => {
    if (sessionStorage.getItem(key(id))) {
      sessionStorage.removeItem(key(id));
      ref.current?.scrollIntoView({ behavior: 'instant', block: 'start' });
    }
  }, [id, ref]);
}
