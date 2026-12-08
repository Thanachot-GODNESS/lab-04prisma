export type Menu = {
  id: number;
  name: string;
  shop: string;
  category: string;
  price: number;
  spicyLevel: number;
};

export const menus: Menu[] = [
  { id: 1, name: 'ข้าวมันไก่', shop: 'ร้านป้าแดง', category: 'rice', price: 45, spicyLevel: 0 },
  { id: 2, name: 'ข้าวผัดกะเพราหมูกรอบ', shop: 'ร้านลุงชัย', category: 'rice', price: 60, spicyLevel: 4 },
  { id: 3, name: 'ก๋วยเตี๋ยวเรือ', shop: 'ร้านป้าแดง', category: 'noodle', price: 50, spicyLevel: 3 },
  { id: 4, name: 'ผัดไทยกุ้งสด', shop: 'ร้านครัวบ้านสวน', category: 'noodle', price: 80, spicyLevel: 1 },
  { id: 5, name: 'ชาไทยเย็น Thai Tea', shop: 'ร้านป้าแดง', category: 'drink', price: 25, spicyLevel: 0 },
  { id: 6, name: 'กาแฟโบราณ', shop: 'ร้านลุงชัย', category: 'drink', price: 20, spicyLevel: 0 },
  { id: 7, name: 'ต้มยำกุ้งน้ำข้น', shop: 'ร้านครัวบ้านสวน', category: 'rice', price: 150, spicyLevel: 5 },
  { id: 8, name: 'บัวลอยไข่หวาน', shop: 'ร้านป้าแดง', category: 'dessert', price: 35, spicyLevel: 0 },
  { id: 9, name: 'เค้กช็อกโกแลต Chocolate Cake', shop: 'ร้านครัวบ้านสวน', category: 'dessert', price: 90, spicyLevel: 0 },
  { id: 10, name: 'ข้าวหน้าเป็ดย่าง', shop: 'ร้านลุงชัย', category: 'rice', price: 70, spicyLevel: 2 },
];