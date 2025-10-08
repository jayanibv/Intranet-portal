// controllers/calendar.controller.js
import { prisma } from "../utils/prisma.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

// GET /api/calendar  (any logged-in user)
export const listEvents = asyncHandler(async (_req, res) => {
  const events = await prisma.calendarEvent.findMany({
    orderBy: [{ date: "asc" }],
    include: { author: { select: { id: true, name: true, email: true, role: true } } },
  });
  res.json(events);
});

// POST /api/calendar  (ADMIN only)
export const createEvent = asyncHandler(async (req, res) => {
  const { title, date, details } = req.body;

  if (!title || !date) {
    return res.status(400).json({ message: "Title and date are required" });
  }

  const event = await prisma.calendarEvent.create({
    data: {
      title,
      date: new Date(date),       // accepts ISO or yyyy-mm-dd / datetime-local
      details: details ?? null,
      createdBy: req.user.id,     // matches schema (relation to User)
    },
  });

  res.status(201).json(event);
});
