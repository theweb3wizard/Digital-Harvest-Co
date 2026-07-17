import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About — Digital Harvest Co.',
  description: 'We create thoughtfully crafted digital products for students, nonprofits, and anyone managing chronic illness.',
}

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl">About</h1>

      <div className="mt-8 space-y-5 text-charcoal/70 leading-relaxed">
        <p>
          Digital Harvest Co. makes thoughtfully crafted digital products — planners, trackers, templates, and
          systems — for people who need tools that actually fit their lives.
        </p>

        <p>
          We focus on underserved niches: neurodivergent students navigating college, small nonprofits
          writing their first grants, people managing chronic illness like Hashimoto&apos;s and ME/CFS,
          and renters growing food on apartment balconies.
        </p>

        <p>
          Every product is designed to be practical, printable or device-friendly, and built from real
          experience with the problem it solves. No fluff, no generic advice — just things that work.
        </p>

        <hr className="border-sage/10" />

        <h2 className="font-serif text-xl font-bold text-charcoal">Our Name</h2>
        <p>
          &ldquo;Harvest&rdquo; isn&rsquo;t just about the produce on a balcony trellis. It&rsquo;s about
          the harvest of focus from a well-planned semester, the harvest of funding from a successful
          grant application, and the harvest of health data that helps you understand your own body.
        </p>
      </div>
    </div>
  )
}
