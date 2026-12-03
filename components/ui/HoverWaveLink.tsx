import Link from 'next/link';

type Props = {
  href: string;
  label: string;
  external?: boolean;
};

export default function HoverWaveLink({
  href,
  label,
  external,
}: Readonly<Props>) {
  const text = label.toUpperCase();
  const className =
    'inline-flex items-center py-[calc(11*var(--px))] text-body-lg text-white transition-colors duration-200 [--hw-base:#fff] pointer-coarse:min-h-[calc(48*var(--px))]';

  const content = (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        <span className="inline-block whitespace-nowrap">
          {Array.from(text).map((ch, i) => (
            <span
              key={ch + i}
              data-hw-char="true"
              data-ch={ch}
              className="inline-block"
              style={{ '--hwi': i } as React.CSSProperties}
            />
          ))}
        </span>
      </span>
    </>
  );

  if (external || href.startsWith('mailto:')) {
    return (
      <a data-hw="true" href={href} className={className}>
        {content}
      </a>
    );
  }

  return (
    <Link data-hw="true" href={href} className={className}>
      {content}
    </Link>
  );
}
