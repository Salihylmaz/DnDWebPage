import 'dotenv/config';
import { readFile } from 'node:fs/promises';
import { Prisma } from '@prisma/client';
import prisma from '../lib/prisma';
import { z } from 'zod';

const planSchema = z.object({
  userId: z.string().uuid(),
  transferSessions: z.record(z.string().uuid(), z.string().uuid()),
  deleteSessions: z.array(z.string().uuid()),
  sharedContentReviewed: z.literal(true),
});

async function main() {
  const planPath = process.argv[2];
  if (!planPath || planPath.startsWith('--')) throw new Error('Plan dosyası gerekli.');
  const plan = planSchema.parse(JSON.parse(await readFile(planPath, 'utf8')));
  const apply = process.argv.includes('--apply');
  await prisma.$transaction(async (tx) => {
    const user = await tx.user.findUnique({
      where: { id: plan.userId },
      select: { deletionRequestedAt: true, dmSessions: { select: { id: true } } },
    });
    if (!user?.deletionRequestedAt) throw new Error('Aktif silme başvurusu bulunamadı.');
    const request = await tx.privacyRequest.findFirst({
      where: { userId: plan.userId, status: 'PENDING' }, orderBy: { requestedAt: 'desc' },
    });
    if (!request) throw new Error('Bekleyen başvuru kaydı bulunamadı.');
    const owned = new Set(user.dmSessions.map((s) => s.id));
    const planned = [...Object.keys(plan.transferSessions), ...plan.deleteSessions];
    if (new Set(planned).size !== planned.length || planned.length !== owned.size ||
        planned.some((id) => !owned.has(id))) {
      throw new Error('Sahip olunan her oturum için tek bir aktarım veya silme kararı gerekli.');
    }
    for (const [sessionId, newOwnerId] of Object.entries(plan.transferSessions)) {
      if (newOwnerId === plan.userId || !await tx.sessionMember.findUnique({
        where: { sessionId_userId: { sessionId, userId: newOwnerId } },
      })) throw new Error('Yeni yönetici mevcut bir oturum üyesi olmalı.');
    }
    const characters = await tx.character.count({ where: { ownerId: plan.userId } });
    console.log(JSON.stringify({
      apply, transferSessions: Object.keys(plan.transferSessions).length,
      deleteSessions: plan.deleteSessions.length, ownedCharacters: characters,
    }));
    if (!apply) return;
    for (const [sessionId, newOwnerId] of Object.entries(plan.transferSessions)) {
      await tx.session.update({ where: { id: sessionId }, data: { dmId: newOwnerId } });
      await tx.sessionMember.update({
        where: { sessionId_userId: { sessionId, userId: newOwnerId } },
        data: { role: 'DM' },
      });
    }
    await tx.session.deleteMany({ where: { id: { in: plan.deleteSessions }, dmId: plan.userId } });
    await tx.character.deleteMany({ where: { ownerId: plan.userId } });
    await tx.privacyRequest.update({
      where: { id: request.id }, data: { status: 'PROCESSED', processedAt: new Date(), outcome: 'erased' },
    });
    await tx.user.delete({ where: { id: plan.userId } });
    await tx.privacyErasureRecord.create({ data: { operation: 'account_erasure' } });
  }, { isolationLevel: Prisma.TransactionIsolationLevel.Serializable });
  console.log(process.argv.includes('--apply') ? 'İşlem tamamlandı.' : 'Ön izleme tamamlandı. Değişiklik yapılmadı.');
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : 'İşlem başarısız.');
  process.exitCode = 1;
}).finally(() => prisma.$disconnect());
