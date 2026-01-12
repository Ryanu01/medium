import { Context, Next } from "hono"
import { verify } from "hono/jwt"
import JWT_SECRET from "../config"

export async function authMiddleware(c: Context, next: Next) {
    try {
        const headers = c.req.header("Authorization")!
        const token = headers.split(" ")[1]
        if(!token) {
            return c.body("unauthorized", 403)
        }

        const decode = await verify(token, JWT_SECRET)

        if(!decode) {
            return c.body("unauthorized", 403)
        }

        c.set("userId", decode.userId)  
        await next()
    } catch (error) {
        return c.body("Error occured", 400)
    }
}