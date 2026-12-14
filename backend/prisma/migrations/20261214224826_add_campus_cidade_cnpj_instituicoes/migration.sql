/*
  Warnings:

  - A unique constraint covering the columns `[cnpj]` on the table `instituicoes` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE `instituicoes` ADD COLUMN `campus` VARCHAR(191) NULL,
    ADD COLUMN `cidade` VARCHAR(191) NULL,
    ADD COLUMN `cnpj` VARCHAR(191) NULL,
    MODIFY `sigla` VARCHAR(191) NULL;

-- CreateIndex
CREATE UNIQUE INDEX `instituicoes_cnpj_key` ON `instituicoes`(`cnpj`);
