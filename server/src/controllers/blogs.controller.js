import { prisma } from "../utils/prisma.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

// ✅ Create a blog
export const createBlog = asyncHandler(async (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ message: "Title and content are required" });
  }

  const blog = await prisma.blog.create({
    data: {
      title,
      content,
      authorId: req.user.id, // from requireAuth middleware
    },
    include: { author: true },
  });

  res.status(201).json(blog);
});

// ✅ Get all blogs
export const getBlogs = asyncHandler(async (_req, res) => {
  const blogs = await prisma.blog.findMany({
    include: { author: true },
    orderBy: { createdAt: "desc" },
  });

  res.json(blogs);
});

// ✅ Get single blog by ID
export const getBlogById = asyncHandler(async (req, res) => {
  const blog = await prisma.blog.findUnique({
    where: { id: req.params.id },
    include: { author: true },
  });

  if (!blog) return res.status(404).json({ message: "Blog not found" });
  res.json(blog);
});

// ✅ Update a blog (only owner or admin can update)
export const updateBlog = asyncHandler(async (req, res) => {
  const { title, content } = req.body;

  const blog = await prisma.blog.findUnique({ where: { id: req.params.id } });
  if (!blog) return res.status(404).json({ message: "Blog not found" });

  // only the owner or admin can edit
  if (blog.authorId !== req.user.id && req.user.role !== "ADMIN") {
    return res.status(403).json({ message: "Not authorized" });
  }

  const updated = await prisma.blog.update({
    where: { id: req.params.id },
    data: { title, content },
    include: { author: true },
  });

  res.json(updated);
});

// ✅ Delete a blog
export const deleteBlog = asyncHandler(async (req, res) => {
  const blog = await prisma.blog.findUnique({ where: { id: req.params.id } });
  if (!blog) return res.status(404).json({ message: "Blog not found" });

  if (blog.authorId !== req.user.id && req.user.role !== "ADMIN") {
    return res.status(403).json({ message: "Not authorized" });
  }

  await prisma.blog.delete({ where: { id: req.params.id } });
  res.json({ message: "Blog deleted" });
});
