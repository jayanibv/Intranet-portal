import { prisma } from "../utils/prisma.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

// List all policies (any logged-in user can view)
export const listPolicies = asyncHandler(async (req, res) => {
  const policies = await prisma.policy.findMany({
    orderBy: { createdAt: "desc" },
    include: { author: { select: { id: true, name: true, email: true, role: true } } }
  });
  res.json(policies);
});

// Create new policy (admin only)
export const createPolicy = asyncHandler(async (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ error: "Title and content are required" });
  }

  const policy = await prisma.policy.create({
    data: {
      title,
      content,
      createdBy: req.user.id // 👈 this matches your schema
    }
  });

  res.status(201).json(policy);
});
