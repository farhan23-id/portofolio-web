'use client';
import * as Dialog from '@radix-ui/react-dialog';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import MenuOverlay from '../sections/MenuOverlay';
import { useLenis } from 'lenis/react';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const lenis = useLenis();

  // Kunci scroll saat menu terbuka
  useEffect(() => {
    if (isOpen) {
      lenis?.stop();
    } else {
      lenis?.start();
    }
    return () => lenis?.start();
  }, [isOpen, lenis]);

  const handleOpenChange = (open: boolean) => {
    if (open) lenis?.scrollTo(0, { immediate: true });
    setIsOpen(open);
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={handleOpenChange}>
      <header className="absolute top-0 left-1/2 z-60 flex h-27.75 w-full max-w-canvas -translate-x-1/2 items-center justify-between px-6 sm:px-10 lg:px-margin">
        <Link href="/" className="relative h-5 w-40">
          <Image
            src="/icons/Logo.svg"
            alt="FARHAN.DEV"
            width={605}
            height={64}
            loading="eager"
            className="cursor-pointer object-contain object-left"
          />
        </Link>

        <Dialog.Trigger
          data-menu-toggle
          aria-label="Toggle Menu"
          className="group pointer-events-auto -my-4 -mr-2 flex w-[calc(56*var(--px))] cursor-pointer flex-col items-end justify-center gap-2 px-2 py-4"
        >
          <span className="block h-0.5 w-[calc(40*var(--px))] origin-center bg-ink transition-transform duration-300 ease-in-out group-data-[state=open]:translate-y-1.25 group-data-[state=open]:scale-x-80 group-data-[state=open]:rotate-45" />
          <span className="block h-0.5 w-[calc(40*var(--px))] origin-center bg-ink transition-transform duration-300 ease-in-out group-data-[state=open]:-translate-y-1.25 group-data-[state=open]:scale-x-80 group-data-[state=open]:-rotate-45" />
        </Dialog.Trigger>
      </header>
      <MenuOverlay />
    </Dialog.Root>
  );
}

export default Navbar;
