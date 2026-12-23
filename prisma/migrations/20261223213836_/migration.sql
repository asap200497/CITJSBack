/*
  Warnings:

  - Made the column `decrypt` on table `llavescifrado` required. This step will fail if there are existing NULL values in that column.
  - Made the column `derive` on table `llavescifrado` required. This step will fail if there are existing NULL values in that column.
  - Made the column `encrypt` on table `llavescifrado` required. This step will fail if there are existing NULL values in that column.
  - Made the column `sign` on table `llavescifrado` required. This step will fail if there are existing NULL values in that column.
  - Made the column `signdata` on table `llavescifrado` required. This step will fail if there are existing NULL values in that column.
  - Made the column `unwrap` on table `llavescifrado` required. This step will fail if there are existing NULL values in that column.
  - Made the column `wrap` on table `llavescifrado` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "llavescifrado" ALTER COLUMN "decrypt" SET NOT NULL,
ALTER COLUMN "decrypt" SET DEFAULT false,
ALTER COLUMN "derive" SET NOT NULL,
ALTER COLUMN "derive" SET DEFAULT true,
ALTER COLUMN "encrypt" SET NOT NULL,
ALTER COLUMN "encrypt" SET DEFAULT false,
ALTER COLUMN "sign" SET NOT NULL,
ALTER COLUMN "sign" SET DEFAULT false,
ALTER COLUMN "signdata" SET NOT NULL,
ALTER COLUMN "signdata" SET DEFAULT false,
ALTER COLUMN "unwrap" SET NOT NULL,
ALTER COLUMN "unwrap" SET DEFAULT false,
ALTER COLUMN "wrap" SET NOT NULL,
ALTER COLUMN "wrap" SET DEFAULT false;
