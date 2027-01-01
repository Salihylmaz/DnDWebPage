import { Router } from 'express';
import type { Server } from 'socket.io';
import { authenticate } from '../middleware/authenticate';
import prisma from '../lib/prisma';
import { PRIVACY_NOTICE_VERSION } from '../lib/privacy';

const router = Router();
router.use(authenticate);

const privacySelect = {
  privacyNoticeVersion: true,
  privacyNoticeSeenAt: true,
  deletionRequestedAt: true,
} as const;

router.get('/', async (req, res) => {
  const user = await prisma.user.findUniqueOrThrow({
    where: { id: req.userId }, select: privacySelect,
  });
  res.json({ data: { ...user, currentVersion: PRIVACY_NOTICE_VERSION } });
});

// Records delivery of the notice. This is not consent to data processing.
router.post('/acknowledge', async (req, res) => {
  if (req.body?.version !== PRIVACY_NOTICE_VERSION) {
    res.status(409).json({ error: 'Aydınlatma metni değişti. Sayfayı yenileyin.' });
    return;
  }
  const user = await prisma.user.update({
    where: { id: req.userId },
    data: { privacyNoticeVersion: PRIVACY_NOTICE_VERSION, privacyNoticeSeenAt: new Date() },
    select: privacySelect,
  });
  res.json({ data: { ...user, currentVersion: PRIVACY_NOTICE_VERSION } });
});

router.post('/deletion-request', async (req, res) => {
  const updated = await prisma.$transaction(async (tx) => {
    const now = new Date();
    const changed = await tx.user.updateMany({
      where: { id: req.userId, deletionRequestedAt: null },
      data: { deletionRequestedAt: now },
    });
    if (changed.count) {
      await tx.privacyRequest.create({
        data: { userId: req.userId, requestedAt: now, dueAt: new Date(now.getTime() + 30 * 86400000) },
      });
    }
    return tx.user.findUniqueOrThrow({ where: { id: req.userId }, select: privacySelect });
  });
  const io = req.app.locals.io as Server | undefined;
  io?.in(`privacy-user:${req.userId}`).disconnectSockets(true);
  res.json({ data: { ...updated, currentVersion: PRIVACY_NOTICE_VERSION } });
});

router.delete('/deletion-request', async (req, res) => {
  const user = await prisma.$transaction(async (tx) => {
    await tx.privacyRequest.updateMany({
      where: { userId: req.userId, status: 'PENDING' },
      data: { status: 'CANCELLED', processedAt: new Date(), outcome: 'withdrawn' },
    });
    return tx.user.update({
      where: { id: req.userId }, data: { deletionRequestedAt: null }, select: privacySelect,
    });
  });
  res.json({ data: { ...user, currentVersion: PRIVACY_NOTICE_VERSION } });
});

export default router;
