import { PrismaClient } from "@prisma/client/edge"
import { withAccelerate } from "@prisma/extension-accelerate"
import { Context } from "hono"
import { sign } from "hono/jwt"
import JWT_SECRET from "../config"
import { signInInputSchema, signUpInputSchema } from "@ryangomes0109/medium-common"

export const signup = async (c: Context) => {
    try {
        const prisma = new PrismaClient({
            datasourceUrl: c.env.DATABASE_URL
        }).$extends(withAccelerate())

        const { username, name, password } = await c.req.json()
        const body = await  c.req.json()
        const {success} = signUpInputSchema.safeParse(body)

        if (!success) {
            return c.body("Invalid inputs", 411)
        }

        const user = await prisma.user.findFirst({
            where: {
                username
            }
        })

        if (user) {
            return c.body("User already exists", 400)
        }

        const createUser = await prisma.user.create({
            data: {
                username,
                password,
                name
            }
        })

        return c.json({
            message: "User created successfully",
            createUser
        })
    } catch (error) {
        return c.json({
            message: `Error occured ${error}`
        })
    }

}

export const signin = async (c: Context) => {
    try {
        const prisma = new PrismaClient({
            datasourceUrl: c.env.DATABASE_URL
        })

        const {username, password} = await c.req.json()

        const body = await c.req.json()

        const {success} = signInInputSchema.safeParse(body)

        if (!success) {
            return c.body("Invalid inputs", 411)
        }
        
        const userExist = await prisma.user.findFirst({
            where: {
                username
            }
        })

        if(!userExist) {
            return c.body("User does not exist", 404)
        }

        const token = await sign({userId: userExist.id}, JWT_SECRET)
        
        return c.json({
            token,
            user: userExist.name
        })
    } catch (error) {
        return c.json({
            message: `Error occured ${error}`
        })
    }
}

export const getUserData = async (c: Context) => {
    try {    
       const prisma = new PrismaClient({
            datasourceUrl: c.env.DATABASE_URL
        }).$extends(withAccelerate())

        const  userId  = c.req.param("userId")

        if(!userId) {
            return c.body("No userId Provided", 411)
        }

        const user = await prisma.user.findFirst({
            select: {
                name: true
            },
            where: {
                id: userId
            }
        })

        if(!user) {
            return c.body("user not found", 404)
        }

        return c.json({
            user
        })
    } catch (error) {
        return c.body(`Error occured ${error}`, 400)
    }
}