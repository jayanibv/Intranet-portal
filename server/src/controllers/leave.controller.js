// controllers/leave.controller.js
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// --------------------- EXISTING FUNCTIONS ---------------------
export const applyLeave = async (req, res) => {
  try {
    let { type, startDate, endDate, reason } = req.body;

    if (typeof type === "string") {
      type = type.toUpperCase();
    }

    const validTypes = ["ANNUAL", "SICK", "UNPAID", "OTHER"];
    if (!validTypes.includes(type)) {
      type = "OTHER";
    }

    const leave = await prisma.leaveRequest.create({
      data: {
        userId: req.user.id,
        type,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        reason: reason || "",
        status: "PENDING",
      },
    });

    res.status(201).json({
      message: "Leave applied successfully",
      leave,
    });
  } catch (err) {
    console.error("Error applying leave:", err);
    res.status(500).json({ error: "Failed to apply leave" });
  }
};

export const myLeaves = async (req, res) => {
  try {
    const leaves = await prisma.leaveRequest.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: "desc" },
    });

    res.json(leaves);
  } catch (err) {
    console.error("Error fetching leave history:", err);
    res.status(500).json({ error: "Failed to fetch leave history" });
  }
};

// --------------------- ADMIN FUNCTIONS ---------------------

// Get all pending leaves
export const listPendingLeaves = async (req, res) => {
  try {
    const leaves = await prisma.leaveRequest.findMany({
      where: { status: "PENDING" },
      include: {
        user: { select: { id: true, name: true, email: true, department: true } },
      },
      orderBy: { createdAt: "asc" },
    });

    res.json(leaves);
  } catch (err) {
    console.error("Error fetching pending leaves:", err);
    res.status(500).json({ error: "Failed to fetch pending leaves" });
  }
};

// Approve or reject a leave
export const updateLeaveStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ["APPROVED", "REJECTED"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: "Invalid status" });
    }

    const leave = await prisma.leaveRequest.update({
      where: { id },
      data: {
        status,
        approverId: req.user.id, // Admin ID
      },
    });

    res.json({ message: `Leave ${status.toLowerCase()} successfully`, leave });
  } catch (err) {
    console.error("Error updating leave status:", err);
    res.status(500).json({ error: "Failed to update leave status" });
  }
};
