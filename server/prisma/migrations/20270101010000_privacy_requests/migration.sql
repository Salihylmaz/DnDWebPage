CREATE TYPE "PrivacyRequestStatus" AS ENUM ('PENDING', 'PROCESSED', 'RESPONDED', 'CANCELLED');
CREATE TABLE "PrivacyRequest" (
  "id" TEXT NOT NULL,
  "userId" TEXT,
  "requestedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "dueAt" TIMESTAMP(3) NOT NULL,
  "status" "PrivacyRequestStatus" NOT NULL DEFAULT 'PENDING',
  "processedAt" TIMESTAMP(3),
  "respondedAt" TIMESTAMP(3),
  "outcome" TEXT,
  CONSTRAINT "PrivacyRequest_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "PrivacyRequest_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE
);
CREATE INDEX "PrivacyRequest_status_dueAt_idx" ON "PrivacyRequest"("status", "dueAt");
CREATE INDEX "PrivacyRequest_userId_idx" ON "PrivacyRequest"("userId");
INSERT INTO "PrivacyRequest" ("id", "userId", "requestedAt", "dueAt")
SELECT gen_random_uuid()::text, "id", "deletionRequestedAt", "deletionRequestedAt" + INTERVAL '30 days'
FROM "User" WHERE "deletionRequestedAt" IS NOT NULL;
