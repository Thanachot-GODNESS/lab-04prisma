import { z } from 'zod';

export const MenuCategorySchema = z.enum(['rice', 'noodle', 'drink', 'dessert']);

// Schema พื้นฐาน (ยังไม่มี .refine) เพราะ .partial() ใช้กับ Schema ที่มี .refine ไม่ได้
const MenuBaseSchema = z.object({
  name: z.string().trim()
    .min(1, 'ต้องระบุชื่อเมนู')
    .max(120, 'ชื่อเมนูยาวเกิน 120 อักขระ'),
  shop: z.string().trim()
    .min(1, 'ต้องระบุชื่อร้าน')
    .max(60, 'ชื่อร้านยาวเกิน 60 อักขระ'),
  sku: z.string().trim()
    .min(1, 'sku ต้องไม่เป็นข้อความว่าง')
    .max(20, 'sku ต้องยาวไม่เกิน 20 อักขระ'),
  category: MenuCategorySchema,
  price: z.number().int('ราคาต้องเป็นจำนวนเต็ม')
    .min(10, 'ราคาต้องตั้งแต่ 10 ขึ้นไป')
    .max(500, 'ราคาต้องไม่เกิน 500'),
  spicyLevel: z.number().int('ระดับความเผ็ดต้องเป็นจำนวนเต็ม')
    .min(0, 'ระดับความเผ็ดต้องตั้งแต่ 0 ขึ้นไป')
    .max(5, 'ระดับความเผ็ดต้องไม่เกิน 5'),
});

// กฎข้ามเขตข้อมูล: เครื่องดื่ม (drink) และของหวาน (dessert) ต้องมี spicyLevel เป็น 0
const sweetIsNotSpicy = (d: { category?: string; spicyLevel?: number }) =>
  !(
    (d.category === 'drink' || d.category === 'dessert') &&
    d.spicyLevel !== undefined &&
    d.spicyLevel !== 0
  );
const sweetIsNotSpicyError = {
  message: 'เมนูหมวด drink และ dessert ต้องมี spicyLevel เป็น 0 เท่านั้น',
  path: ['spicyLevel'],
};

export const CreateMenuSchema = MenuBaseSchema
  .refine(sweetIsNotSpicy, sweetIsNotSpicyError);

export const UpdateMenuSchema = MenuBaseSchema
  .partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  })
  .refine(sweetIsNotSpicy, sweetIsNotSpicyError);

export const QueryMenusSchema = z.object({
  shop: z.string().trim()
    .min(1, 'shop ต้องไม่ว่าง')
    .max(60, 'shop ยาวเกิน 60 อักขระ')
    .optional(),
  category: MenuCategorySchema.optional(),
  // maxPrice รับ 0 ได้ แต่ ?maxPrice= (ว่าง) ต้องไม่กลายเป็น 0 จึงตรวจรูปแบบก่อนแล้วค่อยแปลงเป็นตัวเลข
  maxPrice: z.string()
    .regex(/^\d+$/, 'maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป')
    .transform(Number)
    .optional(),
  page: z.coerce
    .number()
    .int('page ต้องเป็นจำนวนเต็ม')
    .min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .default(1),
  limit: z.coerce
    .number()
    .int('limit ต้องเป็นจำนวนเต็ม')
    .min(1, 'limit ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .max(50, 'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
    .default(10),
});

export const SearchMenusSchema = z.object({
  q: z.string({ error: 'ต้องระบุคำค้น q ใน Query String' })
    .trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export const MenuIdSchema = z.object({
  id: z.string()
    .regex(/^-?\d+$/, 'id ต้องเป็นจำนวนเต็ม')
    .transform(Number)
    .pipe(
      z.number().int()
        .min(-2_147_483_648, 'id อยู่นอกช่วงของชนิด INT')
        .max(2_147_483_647, 'id อยู่นอกช่วงของชนิด INT'),
    ),
});

export type MenuIdDto = z.infer<typeof MenuIdSchema>;
export type CreateMenuDto = z.infer<typeof CreateMenuSchema>;
export type UpdateMenuDto = z.infer<typeof UpdateMenuSchema>;
export type QueryMenusDto = z.infer<typeof QueryMenusSchema>;
export type SearchMenusDto = z.infer<typeof SearchMenusSchema>;