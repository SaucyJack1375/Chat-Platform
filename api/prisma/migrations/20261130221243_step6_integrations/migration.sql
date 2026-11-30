-- AlterTable
ALTER TABLE "file_moves" ADD COLUMN     "archivePath" TEXT,
ADD COLUMN     "copiedAt" TIMESTAMP(3),
ADD COLUMN     "noteAttemptedAt" TIMESTAMP(3),
ADD COLUMN     "notePostedAt" TIMESTAMP(3),
ADD COLUMN     "processingUntil" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "notification_windows" (
    "conversationId" INTEGER NOT NULL,
    "attemptedAt" TIMESTAMP(3) NOT NULL,
    "sentAt" TIMESTAMP(3),

    CONSTRAINT "notification_windows_pkey" PRIMARY KEY ("conversationId")
);
