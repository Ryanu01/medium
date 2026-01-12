import { useEffect, useState } from "react"
import axios from "axios"
import { BACKEND_URL_DEV } from "../config"
import { Link } from "react-router-dom"
import { BlogCardSkeleton } from "./BlogCardSkeleton"
import { AppBar, Avatar } from "../components/Appbar"

interface Blog {
  id: string
  title: string
  content: string
  published: boolean
  authorId: string
  authorName?: string
}

export const AllBlog = () => {
  const [blogs, setBlogs] = useState<Blog[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchBlogsAndAuthors = async () => {
      try {
        const blogRes = await axios.get(`${BACKEND_URL_DEV}/api/v1/blogs/bulk`)
        const blogsData: Blog[] = blogRes.data.blogs

        const blogsWithAuthors: Blog[] = await Promise.all(
          blogsData.map(async (blog) => {
            const userRes = await axios.get(
              `${BACKEND_URL_DEV}/api/v1/users/get-user-data/${blog.authorId}`
            )

            return {
              ...blog,
              authorName: userRes.data.user.name,
            }
          })
        )

        setBlogs(blogsWithAuthors)
        setLoading(false)
      } catch (error) {
        console.error(error)
        alert("Failed to load blogs")
        setLoading(false)
      }
    }

    fetchBlogsAndAuthors()
  }, [])

  if (loading) {
    return (
      <>
        <BlogCardSkeleton />
        <BlogCardSkeleton />
        <BlogCardSkeleton />
        <BlogCardSkeleton />
      </>
    )
  }

  return (
    <div>
      <AppBar />
      {blogs.map((blog) => (
        <DisplayTitle
          key={blog.id}
          id={blog.id}
          title={blog.title}
          content={blog.content}
          authorName={blog.authorName!}
        />
      ))}
    </div>
  )
}

function DisplayTitle({
  title,
  authorName,
  content,
  id,
}: {
  title: string
  authorName: string
  content: string
  id: string
}) {
  function getContent(text: string) {
    const limit = 240
    return text.length > limit ? text.slice(0, limit) + "..." : text
  }

  return (
    <div className="px-6 py-10 flex justify-center">
      <div className="max-w-2xl w-full">
        <div className="text-sm font-medium tracking-wide text-slate-600 uppercase">
         {authorName}
        </div>

        <Link to={`/blogs/${id}`}>
          <div className="mt-2 font-extrabold text-4xl leading-tight text-slate-900 cursor-default">
            {title}
          </div>
        </Link>

        <div className="mt-4 text-base leading-relaxed text-slate-700 line-clamp-3">
          {getContent(content)}
        </div>
      </div>
    </div>
  )
}

