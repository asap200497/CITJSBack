/*
  Warnings:

  - You are about to drop the column `decrypt` on the `components` table. All the data in the column will be lost.
  - You are about to drop the column `derive` on the `components` table. All the data in the column will be lost.
  - You are about to drop the column `encrypt` on the `components` table. All the data in the column will be lost.
  - You are about to drop the column `sign` on the `components` table. All the data in the column will be lost.
  - You are about to drop the column `signdata` on the `components` table. All the data in the column will be lost.
  - You are about to drop the column `unwrap` on the `components` table. All the data in the column will be lost.
  - You are about to drop the column `wrap` on the `components` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "components" DROP COLUMN "decrypt",
DROP COLUMN "derive",
DROP COLUMN "encrypt",
DROP COLUMN "sign",
DROP COLUMN "signdata",
DROP COLUMN "unwrap",
DROP COLUMN "wrap";

-- AlterTable
ALTER TABLE "llavescifrado" ADD COLUMN     "decrypt" BOOLEAN,
ADD COLUMN     "derive" BOOLEAN,
ADD COLUMN     "encrypt" BOOLEAN,
ADD COLUMN     "sign" BOOLEAN,
ADD COLUMN     "signdata" BOOLEAN,
ADD COLUMN     "unwrap" BOOLEAN,
ADD COLUMN     "wrap" BOOLEAN;
