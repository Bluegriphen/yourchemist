
import { Suspense } from 'react'
import { BlogPost } from '@/lib/types'
import BlogBg from '../icons/BlogBg'
import BlogCard from '../ui/BlogCard'
import { client } from '@/sanity/lib/client'
import { BLOG_QUERY } from '@/sanity/lib/queries'

async function BlogPosts() {
  const posts: BlogPost[] = await client.fetch(BLOG_QUERY)

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 justify-items-center">
      {posts.map((post) => (
        <BlogCard key={post._id} post={post} />
      ))}
    </div>
  )
}

function BlogPostsSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading blog posts"
      className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 justify-items-center"
    >
      {[0, 1, 2].map((item) => (
        <div
          key={item}
          aria-hidden="true"
          className="aspect-[425/539] w-full max-w-[425px] animate-pulse rounded-card bg-gray-200"
        />
      ))}
    </div>
  )
}

const BlogSection = () => {
  return (
    <section className="relative flex w-full justify-center overflow-hidden">
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[281px] w-full">
          <BlogBg/>
        </span>
        <div className='container-page relative z-10 flex justify-center '>
          <div className='flex w-full max-w-[1319px] py-15 h-full flex-col justify-center'>
            <h2 className='text-center pb-10'>Stay Informed, Stay Healthy</h2>
            <Suspense fallback={<BlogPostsSkeleton />}>
              <BlogPosts />
            </Suspense>
          </div>
        </div>
    </section>
  )
}

export default BlogSection
