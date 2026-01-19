/*
  Warnings:

  - Added the required column `games` to the `Account` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Account" ADD COLUMN     "games" JSONB NOT NULL;
