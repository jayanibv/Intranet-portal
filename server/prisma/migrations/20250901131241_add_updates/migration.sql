/*
  Warnings:

  - You are about to drop the column `content` on the `Update` table. All the data in the column will be lost.
  - Added the required column `body` to the `Update` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Update" DROP CONSTRAINT "Update_authorId_fkey";

-- AlterTable
ALTER TABLE "Update" DROP COLUMN "content",
ADD COLUMN     "body" TEXT NOT NULL,
ADD COLUMN     "isImportant" BOOLEAN NOT NULL DEFAULT false;

-- CreateIndex
CREATE INDEX "Update_createdAt_isImportant_idx" ON "Update"("createdAt", "isImportant");

-- AddForeignKey
ALTER TABLE "Update" ADD CONSTRAINT "Update_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
