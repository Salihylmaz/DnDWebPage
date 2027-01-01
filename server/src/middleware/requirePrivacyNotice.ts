import { Request, Response, NextFunction } from 'express';
import prisma from '../lib/prisma';
import { PRIVACY_NOTICE_VERSION } from '../lib/privacy';

// Service use resumes after the notice has been presented and acknowledged.
export async function requirePrivacyNotice(req: Request, res: Response, next: NextFunction) {
  const user = await prisma.user.findUnique({
    where: { id: req.userId },
    select: { privacyNoticeVersion: true, deletionRequestedAt: true },
  });
  if (!user || user.deletionRequestedAt || user.privacyNoticeVersion !== PRIVACY_NOTICE_VERSION) {
    res.status(409).json({ error: 'Devam etmek için gizlilik işlemini tamamlayın.', code: 'PRIVACY_NOTICE_REQUIRED' });
    return;
  }
  next();
}
