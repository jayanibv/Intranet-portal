// controllers/helpdesk.controller.js
import { prisma } from "../utils/prisma.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

// Create new ticket (user)
export const createTicket = asyncHandler(async (req, res) => {
  const { subject, description, priority } = req.body;
  if (!subject || !description) {
    return res.status(400).json({ message: "Subject and description are required" });
  }

  const ticket = await prisma.helpdeskTicket.create({
    data: {
      subject,
      description,
      priority: priority || "MEDIUM",
      createdById: req.user.id,
    },
  });

  res.status(201).json(ticket);
});

// Get my tickets (user)
export const getMyTickets = asyncHandler(async (req, res) => {
  const tickets = await prisma.helpdeskTicket.findMany({
    where: { createdById: req.user.id },
    orderBy: { createdAt: "desc" },
  });
  res.json(tickets);
});

// Get all tickets (admin)
export const getAllTickets = asyncHandler(async (_req, res) => {
  const tickets = await prisma.helpdeskTicket.findMany({
    include: {
      createdBy: { select: { id: true, name: true, email: true } },
      assignedTo: { select: { id: true, name: true, email: true } },
    },
    orderBy: { createdAt: "desc" },
  });
  res.json(tickets);
});


// Update ticket status / assign (admin)
export const updateTicket = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status, assignedToId } = req.body;

  const ticket = await prisma.helpdeskTicket.update({
    where: { id },
    data: {
      ...(status && { status }),
      ...(assignedToId && { assignedToId }),
    },
  });

  res.json(ticket);
});
