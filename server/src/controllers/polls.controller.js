import { prisma } from '../utils/prisma.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

export const listPolls = asyncHandler(async (req, res) => {
  const polls = await prisma.poll.findMany({
    orderBy: { createdAt: 'desc' },
    include: { options: true, votes: true }
  });
  res.json(polls);
});

export const createPoll = asyncHandler(async (req, res) => {
  const { question, options = [], expiresAt = null } = req.body;
  const poll = await prisma.poll.create({
    data: {
      question,
      createdById: req.user.id,
      expiresAt: expiresAt ? new Date(expiresAt) : null,
      options: { create: options.map(text => ({ text })) }
    },
    include: { options: true }
  });
  res.status(201).json(poll);
});

export const votePoll = asyncHandler(async (req, res) => {
  const pollId = req.params.id;
  const { optionId } = req.body;
  // replace vote if exists
  const existing = await prisma.pollVote.findUnique({ where: { pollId_userId: { pollId, userId: req.user.id } }});
  if (existing) {
    const v = await prisma.pollVote.update({
      where: { pollId_userId: { pollId, userId: req.user.id } },
      data: { optionId }
    });
    return res.json(v);
  }
  const vote = await prisma.pollVote.create({ data: { pollId, optionId, userId: req.user.id }});
  res.json(vote);
});
