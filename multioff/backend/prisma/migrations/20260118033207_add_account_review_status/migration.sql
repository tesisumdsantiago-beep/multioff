-- CreateEnum
CREATE TYPE "AccountReviewStatus" AS ENUM ('NORMAL', 'IN_REVIEW');

-- AlterTable
ALTER TABLE "Account" ADD COLUMN     "reviewStatus" "AccountReviewStatus" NOT NULL DEFAULT 'NORMAL';
