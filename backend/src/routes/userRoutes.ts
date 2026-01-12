import { PrismaClient } from "@prisma/client/edge";
import { Hono } from "hono";
import { Context } from "hono/jsx";
import { getUserData, signin, signup } from "../controler/userControler";

export const userRouter = new Hono()

userRouter.post("/signup", signup)
userRouter.post("/signin", signin)
userRouter.get("/get-user-data/:userId", getUserData)