/*
  Warnings:

  - You are about to drop the column `createdBy` on the `Update` table. All the data in the column will be lost.
  - Added the required column `authorId` to the `Update` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Update" DROP CONSTRAINT "Update_createdBy_fkey";

-- AlterTable
ALTER TABLE "Update" DROP COLUMN "createdBy",
ADD COLUMN     "authorId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "Update" ADD CONSTRAINT "Update_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
