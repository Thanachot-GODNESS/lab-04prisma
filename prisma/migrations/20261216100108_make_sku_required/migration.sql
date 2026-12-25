-- เติมรหัส sku ที่ไม่ซ้ำกันให้ทุกแถวเดิมก่อน (M-001, M-002, ...) แล้วจึงบังคับ NOT NULL
UPDATE `menus` SET `sku` = CONCAT('M-', LPAD(`id`, 3, '0')) WHERE `sku` IS NULL;

-- AlterTable
ALTER TABLE `menus` MODIFY `sku` VARCHAR(20) NOT NULL;