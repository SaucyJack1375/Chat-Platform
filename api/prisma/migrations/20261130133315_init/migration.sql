-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('client', 'admin');

-- CreateTable
CREATE TABLE "users" (
    "id" SERIAL NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "role" "UserRole" NOT NULL,
    "chatEnabled" BOOLEAN NOT NULL DEFAULT false,
    "chatwootUserId" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "file_moves" (
    "id" SERIAL NOT NULL,
    "attachmentId" INTEGER NOT NULL,
    "conversationId" INTEGER NOT NULL,
    "contactIdentifier" TEXT NOT NULL,
    "destination" TEXT NOT NULL,
    "movedByAdminId" INTEGER NOT NULL,
    "movedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "file_moves_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "file_moves_attachmentId_destination_key" ON "file_moves"("attachmentId", "destination");

-- AddForeignKey
ALTER TABLE "file_moves" ADD CONSTRAINT "file_moves_movedByAdminId_fkey" FOREIGN KEY ("movedByAdminId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
