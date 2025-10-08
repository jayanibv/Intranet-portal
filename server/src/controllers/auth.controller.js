import { prisma } from '../utils/prisma.js';
import { signJwt } from '../utils/jwt.js';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { loginSchema, registerSchema } from '../utils/validation.js';

export const register = asyncHandler(async (req, res) => {
  const { error, value } = registerSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.message });

  const { email, password, name, role } = value;
  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) return res.status(409).json({ message: 'Email already registered' });

  // ❌ no hashing
  const user = await prisma.user.create({
    data: { 
      email, 
      password,   // save plain password
      name, 
      role: role ?? 'EMPLOYEE' 
    }
  });

  const token = signJwt({ id: user.id, email: user.email, name: user.name, role: user.role });
  res.status(201).json({ 
    token, 
    user: { id: user.id, email: user.email, name: user.name, role: user.role } 
  });
});

export const login = asyncHandler(async (req, res) => {
  const { error, value } = loginSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.message });

  const { email, password } = value;
  const user = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  console.log("Login attempt:", email, password);
  console.log("Found user:", user?.email, user?.password);

  // ❌ no hashing, just compare directly
  if (password !== user.password) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const token = signJwt({ id: user.id, email: user.email, name: user.name, role: user.role });
  res.json({ 
    token, 
    user: { id: user.id, email: user.email, name: user.name, role: user.role } 
  });
});

export const me = asyncHandler(async (req, res) => {
  if (!req.user) return res.status(401).json({ message: "Unauthorized" });
  const user = await prisma.user.findUnique({
    where: { id: req.user.id },
    select: { id: true, email: true, name: true, role: true }
  });
  res.json(user);
});


// Placeholder for SSO (OIDC) – integrate later with your IdP
export const ssoCallback = asyncHandler(async (_req, res) => {
  return res.status(501).json({ message: 'SSO not implemented yet' });
});
