import { Hono } from "hono";
import { authMiddleware } from "../middleware/authMiddleware";
import { createBlog, getBlogById, getBlogs, getBlogsBulk, updateBlog } from "../controler/blogControler";

export const blogRouter = new Hono()

blogRouter.post("/create-blog", authMiddleware, createBlog)
blogRouter.get("/", authMiddleware, getBlogs)
blogRouter.get("/bulk", getBlogsBulk)
blogRouter.get("/:id", authMiddleware, getBlogById)
blogRouter.put("/:id", authMiddleware, updateBlog)