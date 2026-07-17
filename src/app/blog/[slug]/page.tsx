import { notFound } from 'next/navigation'
import Link from 'next/link'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { formatDistanceToNow } from 'date-fns'
import JsonLd from '@/components/layout/JsonLd'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const supabase = await createServerSupabaseClient()
  const { data: post } = await supabase
    .from('blog_posts')
    .select('title, excerpt')
    .eq('slug', slug)
    .eq('published', true)
    .single()

  if (!post) return { title: 'Post Not Found' }

  return {
    title: `${post.title} — Digital Harvest Co. Blog`,
    description: post.excerpt,
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const supabase = await createServerSupabaseClient()

  const { data: post } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('slug', slug)
    .eq('published', true)
    .single()

  if (!post) notFound()

  const plainExcerpt = post.excerpt
  const publishedDate = new Date(post.created_at).toISOString()

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: plainExcerpt,
    datePublished: publishedDate,
    author: {
      '@type': 'Organization',
      name: 'Digital Harvest Co.',
    },
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: extractFAQ(post.content),
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <JsonLd data={blogSchema} />
      <JsonLd data={faqSchema} />

      <Link
        href="/blog"
        className="mb-6 inline-flex items-center gap-1 text-sm text-sage hover:text-terracotta"
      >
        &larr; Back to Blog
      </Link>
      <span className="mb-2 inline-block text-xs font-semibold uppercase tracking-widest text-sage">
        {post.category}
      </span>
      <h1 className="font-serif text-3xl font-bold leading-tight text-charcoal sm:text-4xl">
        {post.title}
      </h1>
      <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-charcoal/40">
        <span>Digital Harvest Co.</span>
        <span>&middot;</span>
        <time dateTime={publishedDate}>
          Last updated {formatDistanceToNow(new Date(post.created_at), { addSuffix: true })}
        </time>
      </div>
      <div
        className="prose prose-sm prose-sage mt-8 max-w-none"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
      <hr className="my-12 border-sage/10" />
      <div className="rounded-2xl bg-sage/5 p-6 text-center">
        <p className="font-serif text-sm text-charcoal/60">
          Written by Digital Harvest Co. &mdash; creating thoughtfully crafted digital products for
          students, nonprofits, and chronic illness management.
        </p>
      </div>
    </article>
  )
}

function extractFAQ(html: string): Array<{ '@type': string; name: string; acceptedAnswer: { '@type': string; text: string } }> {
  const questions: Array<{ q: string; a: string }> = []

  const qMatch = html.match(/<h[23][^>]*>(.*?)<\/h[23]>/g)
  if (!qMatch) return []

  for (const heading of qMatch) {
    const text = heading.replace(/<[^>]*>/g, '').trim()
    if (text.length > 10 && text.length < 120 && text.includes('?')) {
      const nextContent = html.slice(html.indexOf(heading) + heading.length)
      const nextSection = nextContent.split(/<h[23]/)[0]
      const clean = nextSection.replace(/<[^>]*>/g, '').trim().slice(0, 300)
      if (clean.length > 20) {
        questions.push({ q: text, a: clean.slice(0, 300) })
      }
    }
  }

  return questions.slice(0, 5).map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  }))
}
