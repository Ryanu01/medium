import { PrismaClient } from "@prisma/client/edge"
import { withAccelerate } from "@prisma/extension-accelerate"
import { blogInputSchema } from "@ryangomes0109/medium-common"
import { Context } from "hono"

export const createBlog = async (c: Context) => {
    try {
        const prisma = new PrismaClient({
            datasourceUrl: c.env.DATABASE_URL
        }).$extends(withAccelerate())

        const {title, content} = await c.req.json()

        const body = await c.req.json()
        const {success} = blogInputSchema.safeParse(body)
        if(!success) {
            return c.body("Invalid inputs", 411)
        }
        const userId = c.get("userId")

        const userExist = await prisma.user.findFirst({
            where: {
                id: userId.userId
            }
        })

        if(!userExist) {
            return c.body("User does not exist", 404)
        }

        if(!title || !content) {
            return c.body("Invalid inputs", 411)
        }

        const blog = await prisma.blog.create({
            data: {
                authorId: userExist.id,
                title,
                content
            }
        })

        return c.json({
            message: "Blog created",
            blog
        })
    } catch (error) {
        return c.json({
            message: `Error occured ${error}`
        })
    }
}

export const getBlogs = async (c: Context) => {
    try {
        const prisma = new PrismaClient({
            datasourceUrl: c.env.DATABASE_URL
        }).$extends(withAccelerate())

        const userId = c.get("userId")
        if(!userId) {
            return c.body("User does not exist", 404)
        }

        const user = await prisma.user.findFirst({
            where:{
                id: userId.userId
            }
        })

        if(!user) {
            return c.body("User does not exist", 404) 
        }

        const blogs = await prisma.blog.findFirst({
            where: {
                authorId: user.id
            }
        })

        if(!blogs) {
            return c.body("No blogs for this user", 203)
        }

        return c.json({
            blogs
        })
    } catch (error) {
        return c.json({
            message: `Error occured ${error}`
        })
    }
}

export const getBlogsBulk = async (c: Context) => {
    try {
        const prisma = new PrismaClient({
            datasourceUrl: c.env.DATABASE_URL
        }).$extends(withAccelerate())

        const blogs = await prisma.blog.findMany()

        return c.json({
            blogs
        })
    } catch (error) {
        return c.json({
            message: `Error occured ${error}`
        })       
    }
}

export const getBlogById = async (c: Context) => {
    try {
        const prisma = new PrismaClient({
            datasourceUrl: c.env.DATABASE_URL
        }).$extends(withAccelerate())

        const userId = c.get("userId")

        const user = await prisma.user.findFirst({
            where: {
                id: userId.userId
            }
        })

        if(!user) {
            return c.body("User not found", 404)
        }
        const id = c.req.param("id")
        const blog = await prisma.blog.findFirst({
            where: {
                id
            }
        })

        return c.json({
            blog
        })
    } catch (error) {
        return c.json({
            message: `Error occured ${error}`
        })              
    }
}

export const updateBlog = async (c: Context) => {
    try {
        const prisma = new PrismaClient({
            datasourceUrl: c.env.DATABASE_URL
        }).$extends(withAccelerate())

        const userId = c.get("userId")
        const user = await prisma.user.findFirst({
            where: {
                id: userId.userId
            }
        })
        
        if(!user) {
            return c.body("User does not exist", 404)
        }

        const id = c.req.param("id")

        const {title, content, published} = await c.req.json()

        const updateBlog = await prisma.blog.update({
            where: {
                authorId: user.id,
                id
            }, data: {
                title,
                content,
                published 
            }
        })

        return c.json({
            updateBlog
        })
    } catch (error) {
        return c.json({
            message: `Error occured ${error}`
        })       
    }
}