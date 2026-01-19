/*
  Warnings:

  - A unique constraint covering the columns `[credentialsHash]` on the table `AccountCredentials` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `credentialsHash` to the `AccountCredentials` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "AccountCredentials" ADD COLUMN     "credentialsHash" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "AccountCredentials_credentialsHash_key" ON "AccountCredentials"("credentialsHash");
