/*
  Warnings:

  - You are about to drop the column `class` on the `llavescifrado` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `llavescifrado` table. All the data in the column will be lost.
  - You are about to drop the column `owner` on the `llavescifrado` table. All the data in the column will be lost.
  - You are about to drop the column `version` on the `llavescifrado` table. All the data in the column will be lost.
  - Added the required column `label` to the `llavescifrado` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "llavescifrado" DROP COLUMN "class",
DROP COLUMN "name",
DROP COLUMN "owner",
DROP COLUMN "version",
ADD COLUMN     "label" TEXT NOT NULL;
