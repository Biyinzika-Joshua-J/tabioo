import Link from 'next/link';

export default function Logo() {
  return (
    <Link href="/" className="inline-flex" aria-label="Cruip">
      <span className="font-bold text-xl">Tabioo</span>
    </Link>
  );
}
