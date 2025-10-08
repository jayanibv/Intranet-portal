import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

function isAdmin(user) {
  return user.role === "ADMIN";
}

export async function createUpdate(req, res) {
  try {
    const { title, body } = req.body;
    if (!title || !body) return res.status(400).json({ message: "Title and body required" });

    const update = await prisma.update.create({
      data: {
        title,
        body,
        authorId: req.user.id,
        isImportant: isAdmin(req.user), // mark important if admin
      },
      include: { author: { select: { id: true, name: true, role: true } } },
    });

    res.status(201).json(update);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to create update" });
  }
}

export async function listUpdates(req, res) {
  try {
    const updates = await prisma.update.findMany({
      orderBy: [{ isImportant: "desc" }, { createdAt: "desc" }],
      include: { author: { select: { id: true, name: true, role: true } } },
    });
    res.json(updates);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch updates" });
  }
}

export async function getUpdate(req, res) {
  try {
    const update = await prisma.update.findUnique({
      where: { id: req.params.id },
      include: { author: { select: { id: true, name: true, role: true } } },
      orderBy: { createdAt: "desc" },
    });
    if (!update) return res.status(404).json({ message: "Not found" });
    res.json(update);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch update" });
  }
}

export async function updateUpdate(req, res) {
  try {
    const update = await prisma.update.findUnique({ where: { id: req.params.id } });
    if (!update) return res.status(404).json({ message: "Not found" });

    const isOwner = update.authorId === req.user.id;
    if (!(isOwner || isAdmin(req.user))) {
      return res.status(403).json({ message: "Forbidden" });
    }

    const { title, body } = req.body;
    const updated = await prisma.update.update({
      where: { id: update.id },
      data: { ...(title && { title }), ...(body && { body }) },
      include: { author: { select: { id: true, name: true, role: true } } },
    });

    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to update" });
  }
}

export async function deleteUpdate(req, res) {
  try {
    const update = await prisma.update.findUnique({ where: { id: req.params.id } });
    if (!update) return res.status(404).json({ message: "Not found" });

    const isOwner = update.authorId === req.user.id;
    if (!(isOwner || isAdmin(req.user))) {
      return res.status(403).json({ message: "Forbidden" });
    }

    await prisma.update.delete({ where: { id: update.id } });
    res.status(204).end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to delete" });
  }
}
