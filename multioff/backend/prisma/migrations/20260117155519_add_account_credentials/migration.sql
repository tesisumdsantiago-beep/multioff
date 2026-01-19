-- CreateEnum
CREATE TYPE "LoginType" AS ENUM ('EMAIL', 'PHONE');

-- CreateTable
CREATE TABLE "AccountCredentials" (
    "id" SERIAL NOT NULL,
    "accountId" INTEGER NOT NULL,
    "encryptedLogin" TEXT NOT NULL,
    "encryptedPassword" TEXT NOT NULL,
    "loginType" "LoginType" NOT NULL,
    "iv" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AccountCredentials_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "AccountCredentials_accountId_key" ON "AccountCredentials"("accountId");

-- AddForeignKey
ALTER TABLE "AccountCredentials" ADD CONSTRAINT "AccountCredentials_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES "Account"("id") ON DELETE CASCADE ON UPDATE CASCADE;
