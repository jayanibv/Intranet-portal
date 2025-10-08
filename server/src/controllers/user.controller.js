import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();


const validRoles = ["EMPLOYEE", "HR", "IT", "LEADERSHIP", "COMMS", "ADMIN"];

// ✅ Create new user
export const createUser = async (req, res) => {
  try {
    let { name, email, password, role, department, title } = req.body;

    if (!name || !email || !password || !role) {
      return res
        .status(400)
        .json({ error: "Name, email, password, and role are required" });
    }

    // normalize role (case-insensitive)
    role = role.toUpperCase();
    if (!validRoles.includes(role)) {
      return res
        .status(400)
        .json({ error: `Invalid role: ${role}. Must be one of ${validRoles.join(", ")}` });
    }

    // check duplicate email
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return res.status(400).json({ error: "Email already exists" });
    }

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password, // stored directly (no hashing, per your request)
        role,
        department: department || null,
        title: title || null,
      },
    });

    res.status(201).json({ message: "User created successfully", user });
  } catch (err) {
    console.error("Error creating user:", err);
    res
      .status(500)
      .json({ error: "Failed to create user", details: err.message });
  }
};

// ✅ List all users
export const listUsers = async (_req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        department: true,
        title: true,
        createdAt: true,
      },
      orderBy: { createdAt: "desc" },
    });
    res.json(users);
  } catch (err) {
    console.error("Error fetching users:", err);
    res.status(500).json({ error: "Failed to fetch users" });
  }
};

// ✅ Update user
export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, password, role, department, title } = req.body;

    const user = await prisma.user.update({
      where: { id },
      data: {
        name,
        email,
        password, // 👈 direct update
        role,
        department,
        title,
      },
    });

    res.json({ message: "User updated successfully", user });
  } catch (err) {
    console.error("Error updating user:", err);
    res.status(500).json({ error: "Failed to update user", details: err.message });
  }
};

// ✅ Delete user
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.user.delete({ where: { id } });
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    console.error("Error deleting user:", err);
    res.status(500).json({ error: "Failed to delete user", details: err.message });
  }
};
