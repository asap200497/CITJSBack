-- AlterTable
ALTER TABLE "components" ADD COLUMN     "decrypt" BOOLEAN,
ADD COLUMN     "derive" BOOLEAN,
ADD COLUMN     "encrypt" BOOLEAN,
ADD COLUMN     "sign" BOOLEAN,
ADD COLUMN     "signdata" BOOLEAN,
ADD COLUMN     "unwrap" BOOLEAN,
ADD COLUMN     "wrap" BOOLEAN;
