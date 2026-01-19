/*
  Warnings:

  - Made the column `consoleType` on table `Account` required. This step will fail if there are existing NULL values in that column.
  - Made the column `price` on table `Account` required. This step will fail if there are existing NULL values in that column.
  - Made the column `totalSlots` on table `Account` required. This step will fail if there are existing NULL values in that column.
  - Made the column `games` on table `Account` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Account" ALTER COLUMN "consoleType" SET NOT NULL,
ALTER COLUMN "price" SET NOT NULL,
ALTER COLUMN "totalSlots" SET NOT NULL,
ALTER COLUMN "games" SET NOT NULL;
