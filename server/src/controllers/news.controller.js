import { prisma } from '../utils/prisma.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

export const listNews = asyncHandler(async (req, res) => {
  const posts = await prisma.newsPost.findMany({
    orderBy: [{ isPinned: 'desc' }, { publishedAt: 'desc' }],
    include: { author: { select: { id: true, name: true, email: true, role: true } } }
  });
  res.json(posts);
});

export const createNews = asyncHandler(async (req, res) => {
  const { title, content, visibility = 'PUBLIC', isPinned = false } = req.body;
  const post = await prisma.newsPost.create({
    data: { title, content, visibility, isPinned, authorId: req.user.id }
  });
  // Optionally broadcast via Socket.IO: app.get('io').emit('news:created', post);
  res.status(201).json(post);
});

export const updateNews = asyncHandler(async (req, res) => {
  const id = req.params.id;
  const post = await prisma.newsPost.update({
    where: { id },
    data: { ...req.body }
  });
  res.json(post);
});

export const deleteNews = asyncHandler(async (req, res) => {
  const id = req.params.id;
  await prisma.newsPost.delete({ where: { id } });
  res.status(204).send();
});
