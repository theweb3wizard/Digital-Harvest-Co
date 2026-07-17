import Link from 'next/link'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { formatDistanceToNow } from 'date-fns'
import JsonLd from '@/components/layout/JsonLd'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Blog — Digital Harvest Co.',
  description: 'Tips, guides, and stories about ADHD-friendly study systems, grant writing for nonprofits, chronic illness tracking, and balcony gardening.',
}

export default async function BlogIndexPage() {
  const supabase = await createServerSupabaseClient()

  const { data: posts } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('published', true)
    .order('created_at', { ascending: false })

  const blogIndexSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Blog — Digital Harvest Co.',
    description: metadata.description,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: (posts ?? []).map((post, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `https://digital-harvest-co.vercel.app/blog/${post.slug}`,
      })),
    },
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <JsonLd data={blogIndexSchema} />
      <h1 className="font-serif text-3xl font-bold text-charcoal">Blog</h1>
      <p className="mt-1 text-sm text-charcoal/50">Tips, guides, and stories from Digital Harvest Co.</p>

      {posts && posts.length > 0 ? (
        <div className="mt-10 space-y-8">
          {posts.map((post) => (
            <article key={post.id} className="group border-b border-sage/10 pb-8">
              <Link href={`/blog/${post.slug}`}>
                <span className="mb-2 inline-block text-xs font-semibold uppercase tracking-widest text-sage">
                  {post.category}
                </span>
                <h2 className="font-serif text-xl font-bold text-charcoal transition-colors group-hover:text-terracotta sm:text-2xl">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/60">{post.excerpt}</p>
                <p className="mt-3 text-xs text-charcoal/30">
                  {formatDistanceToNow(new Date(post.created_at), { addSuffix: true })}
                </p>
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-dashed border-sage/20 p-12 text-center">
          <p className="font-serif text-lg text-charcoal/50">No posts yet.</p>
        </div>
      )}
    </div>
  )
}
