/*
  Warnings:

  - You are about to drop the column `shorten` on the `Link` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[shortenUrl]` on the table `Link` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `shortenUrl` to the `Link` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "public"."Link_shorten_key";

-- AlterTable
ALTER TABLE "public"."Link" DROP COLUMN "shorten",
ADD COLUMN     "shortenUrl" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Link_shortenUrl_key" ON "public"."Link"("shortenUrl");
