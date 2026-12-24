-- AlterTable
ALTER TABLE "llavescifrado" ADD COLUMN     "extractable" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "private" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "sensitive" BOOLEAN NOT NULL DEFAULT false;
