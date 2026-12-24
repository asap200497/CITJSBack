/*
  Warnings:

  - You are about to drop the column `signdata` on the `llavescifrado` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "llavescifrado" DROP COLUMN "signdata",
ADD COLUMN     "verify" BOOLEAN NOT NULL DEFAULT false;
