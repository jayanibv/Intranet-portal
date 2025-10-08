import asyncHandler from "express-async-handler";
import { prisma } from "../prismaClient.js";

export const listRoles = asyncHandler(async (_req, res) => {
  const roles = await prisma.role.findMany();
  res.json(roles);
});

export const updateRole = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const data = req.body;
  const role = await prisma.role.update({ where: { id }, data });
  res.json(role);
});

export const deleteRole = asyncHandler(async (req, res) => {
  await prisma.role.delete({ where: { id: req.params.id } });
  res.status(204).send();
});
