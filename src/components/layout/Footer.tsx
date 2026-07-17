import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="border-t border-sage/20 bg-cream">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <Image
              src="/logo-icon.svg"
              alt=""
              width={20}
              height={20}
              className="h-5 w-auto"
            />
            <p className="font-serif text-sm text-charcoal/60">
              &copy; {new Date().getFullYear()} Digital Harvest Co.
            </p>
          </div>
          <div className="flex gap-6 text-xs text-sage/60">
            <span>Crafted with intention</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
