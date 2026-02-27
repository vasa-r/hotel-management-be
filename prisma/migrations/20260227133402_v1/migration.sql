/*
  Warnings:

  - You are about to alter the column `price_per_night` on the `Room` table. The data in that column could be lost. The data in that column will be cast from `DoublePrecision` to `Decimal(10,2)`.

*/
-- AlterTable
ALTER TABLE "Room" ALTER COLUMN "price_per_night" SET DATA TYPE DECIMAL(10,2);
