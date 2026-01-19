/*
  Warnings:

  - You are about to drop the column `consoleType` on the `Account` table. All the data in the column will be lost.
  - You are about to drop the column `email` on the `Account` table. All the data in the column will be lost.
  - You are about to drop the column `games` on the `Account` table. All the data in the column will be lost.
  - You are about to drop the column `isPublished` on the `Account` table. All the data in the column will be lost.
  - You are about to drop the column `password` on the `Account` table. All the data in the column will be lost.
  - You are about to drop the column `totalSlots` on the `Account` table. All the data in the column will be lost.
  - You are about to drop the column `username` on the `Account` table. All the data in the column will be lost.
  - You are about to drop the column `status` on the `Subscription` table. All the data in the column will be lost.
  - Added the required column `console` to the `Account` table without a default value. This is not possible if the table is not empty.
  - Added the required column `title` to the `Account` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "Subscription_userId_accountId_key";

-- AlterTable
ALTER TABLE "Account" DROP COLUMN "consoleType",
DROP COLUMN "email",
DROP COLUMN "games",
DROP COLUMN "isPublished",
DROP COLUMN "password",
DROP COLUMN "totalSlots",
DROP COLUMN "username",
ADD COLUMN     "console" TEXT NOT NULL,
ADD COLUMN     "isAvailable" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "title" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Subscription" DROP COLUMN "status",
ADD COLUMN     "active" BOOLEAN NOT NULL DEFAULT true,
ALTER COLUMN "startDate" DROP DEFAULT;

-- DropEnum
DROP TYPE "SubscriptionStatus";
