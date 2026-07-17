import Link from 'next/link'
import Image from 'next/image'

const navLinks = [
  { href: '/', label: 'Shop' },
  { href: '/blog', label: 'Blog' },
]

export default function Header() {
  return (
    <header className="border-b border-sage/20 bg-cream">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/logo.svg"
            alt="Digital Harvest Co."
            width={180}
            height={40}
            className="h-8 w-auto"
            priority
          />
        </Link>
        <nav className="flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-sage/80 transition-colors hover:text-terracotta"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/my-downloads"
            className="rounded-full bg-terracotta px-4 py-1.5 text-xs font-semibold text-cream transition-colors hover:bg-terracotta/90"
          >
            My Downloads
          </Link>
        </nav>
      </div>
    </header>
  )
}
