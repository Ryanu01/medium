import axios from "axios"
import { useEffect, useState } from "react"
import { BACKEND_URL_DEV } from "../config"
import {  useParams } from "react-router-dom"
import { ViewBlogSkeleton } from "./ViewBlogSkeleton"
import { AppBar } from "../components/Appbar"

export const Blog = () => {

    const [title, setTitle] = useState("")
    const [content, setContent] = useState("")
    const [authorName, setAuthorName] = useState("");
    const { id } = useParams()
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        try {
            let userId: string;
            axios.get(`${BACKEND_URL_DEV}/api/v1/blogs/${id}`, {
                headers: {
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            }).then(response => {
                setTitle(response.data.blog.title)
                setContent(response.data.blog.content)
                userId = response.data.blog.authorId
            }).catch(e => {
                alert(`${e}`)
            }).finally(() => {
                axios.get(`${BACKEND_URL_DEV}/api/v1/users/get-user-data/${userId}`)
                .then(resolve => {
                    setAuthorName(resolve.data.user.name)
                    setLoading(false)
                }).catch(e => {
                    alert(e)
                })
            })

        } catch (error) {
            alert(`${error}`)
        }
    }, [id])

    return <div>
        <AppBar />
        <div  className="pt-10">
        {loading ? <ViewBlogSkeleton /> : 
            <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-8">
                    <div className="h-max p-10 flex flex-col justify-center">
                        <div className="flex flex-col justify-center">
                            <div className="text-5xl font-bold">
                                {title}
                            </div>
                            <div className="pt-10 text-slate-700">
                                {content}
                            </div>
                        </div>

                    </div>
                </div>
                <div className="pl-10 pt-45 hidden lg:block lg:col-span-4">
                    <div>
                        Author
                    </div>

                    <div className="pt-5 pl-5 font-bold text-2xl">
                        {authorName.toUpperCase()}
                    </div>
                    
                </div>

            </div>
        }
        </div>
    </div>
}