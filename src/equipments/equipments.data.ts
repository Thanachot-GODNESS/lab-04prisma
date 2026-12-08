export type Equipment = {
  id: number;
  name: string;
  type: string;
  status: string;
  pricePerDay: number;
  year: number;
};

export const equipments: Equipment[] = [
  { id: 1, name: 'กล้อง Canon EOS 90D', type: 'camera', status: 'available', pricePerDay: 300, year: 2565 },
  { id: 2, name: 'โน้ตบุ๊ก Dell XPS 13', type: 'laptop', status: 'borrowed', pricePerDay: 200, year: 2566 },
  { id: 3, name: 'เซนเซอร์วัดอุณหภูมิ DHT22', type: 'sensor', status: 'repair', pricePerDay: 50, year: 2564 },
  { id: 4, name: 'โปรเจกเตอร์ Epson EB-X06', type: 'projector', status: 'available', pricePerDay: 400, year: 2563 },
  { id: 5, name: 'กล้อง Sony A7 III', type: 'camera', status: 'borrowed', pricePerDay: 450, year: 2566 },
  { id: 6, name: 'โน้ตบุ๊ก MacBook Air', type: 'laptop', status: 'available', pricePerDay: 350, year: 2567 },
  { id: 7, name: 'เซนเซอร์วัดความชื้น', type: 'sensor', status: 'available', pricePerDay: 40, year: 2565 },
  { id: 8, name: 'โปรเจกเตอร์ BenQ MS550', type: 'projector', status: 'repair', pricePerDay: 300, year: 2561 },
  { id: 9, name: 'โน้ตบุ๊ก Lenovo ThinkPad', type: 'laptop', status: 'available', pricePerDay: 180, year: 2564 },
  { id: 10, name: 'เซนเซอร์ตรวจจับการเคลื่อนไหว PIR', type: 'sensor', status: 'borrowed', pricePerDay: 60, year: 2568 },
];