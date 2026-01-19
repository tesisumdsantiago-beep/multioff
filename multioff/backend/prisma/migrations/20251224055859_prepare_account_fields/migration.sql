/*
  Warnings:

  - You are about to drop the column `isActive` on the `Account` table. All the data in the column will be lost.
  - You are about to drop the column `isPublished` on the `Account` table. All the data in the column will be lost.
  - The `games` column on the `Account` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "Account" DROP COLUMN "isActive",
DROP COLUMN "isPublished",
ADD COLUMN     "consoleType" TEXT,
ADD COLUMN     "price" DOUBLE PRECISION,
ADD COLUMN     "totalSlots" INTEGER,
DROP COLUMN "games",
ADD COLUMN     "games" JSONB;
