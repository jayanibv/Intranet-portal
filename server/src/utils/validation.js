import Joi from 'joi';

export const registerSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  name: Joi.string().min(2).required(),
  role: Joi.string().valid('EMPLOYEE', 'HR', 'IT', 'LEADERSHIP', 'COMMS', 'ADMIN').optional(),
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

export const newsCreateSchema = Joi.object({
  title: Joi.string().min(3).required(),
  content: Joi.string().min(3).required(),
  visibility: Joi.string().optional()
});

export const pollCreateSchema = Joi.object({
  question: Joi.string().min(3).required(),
  options: Joi.array().items(Joi.string().min(1)).min(2).required(),
  expiresAt: Joi.date().optional()
});

export const voteSchema = Joi.object({
  optionId: Joi.string().required()
});

export const leaveCreateSchema = Joi.object({
  type: Joi.string().valid('ANNUAL','SICK','UNPAID','OTHER').required(),
  startDate: Joi.date().required(),
  endDate: Joi.date().required(),
  reason: Joi.string().allow('', null)
});

export const helpdeskCreateSchema = Joi.object({
  subject: Joi.string().min(3).required(),
  description: Joi.string().min(3).required(),
  priority: Joi.string().valid('LOW','MEDIUM','HIGH').optional()
});
