ALTER TABLE "User"
ADD COLUMN "privacyNoticeVersion" TEXT,
ADD COLUMN "privacyNoticeSeenAt" TIMESTAMP(3),
ADD COLUMN "deletionRequestedAt" TIMESTAMP(3);

CREATE TABLE "PrivacyErasureRecord" (
  "id" TEXT NOT NULL,
  "completedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "operation" TEXT NOT NULL,
  CONSTRAINT "PrivacyErasureRecord_pkey" PRIMARY KEY ("id")
);
