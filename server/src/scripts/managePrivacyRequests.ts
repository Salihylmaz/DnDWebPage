import 'dotenv/config';
import prisma from '../lib/prisma';

async function main() {
  const [command, id, ...args] = process.argv.slice(2);
  if (command === 'list') {
    const requests = await prisma.privacyRequest.findMany({
      where: { status: { in: ['PENDING', 'PROCESSED'] } },
      orderBy: { dueAt: 'asc' },
      select: {
        id: true, userId: true, requestedAt: true, dueAt: true, status: true,
        user: { select: { email: true } },
      },
    });
    console.log(JSON.stringify(requests.map((r) => ({
      ...r, overdue: r.dueAt.getTime() < Date.now(),
    })), null, 2));
    return;
  }
  if (!id) throw new Error('Başvuru kimliği gerekli.');
  if (command === 'refuse') {
    const reason = args.join(' ').trim();
    if (!reason || reason.length > 500) throw new Error('En fazla 500 karakterlik gerekçe gerekli.');
    await prisma.$transaction(async (tx) => {
      const request = await tx.privacyRequest.findUniqueOrThrow({ where: { id } });
      if (request.status !== 'PENDING' || !request.userId) throw new Error('Bekleyen başvuru bulunamadı.');
      await tx.privacyRequest.update({
        where: { id }, data: { status: 'PROCESSED', processedAt: new Date(), outcome: `refused: ${reason}` },
      });
      await tx.user.update({ where: { id: request.userId }, data: { deletionRequestedAt: null } });
    });
    console.log('Karar kaydedildi. Gerekçeyi ilgili kişiye bildirin.');
    return;
  }
  if (command === 'responded' && args.includes('--sent')) {
    const updated = await prisma.privacyRequest.updateMany({
      where: { id, status: 'PROCESSED' },
      data: { status: 'RESPONDED', respondedAt: new Date() },
    });
    if (!updated.count) throw new Error('Sonuçlandırılmış başvuru bulunamadı.');
    console.log('Yanıt bildirimi kaydedildi.');
    return;
  }
  throw new Error('Kullanım: list | refuse <id> <gerekçe> | responded <id> --sent');
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : 'İşlem başarısız.');
  process.exitCode = 1;
}).finally(() => prisma.$disconnect());
