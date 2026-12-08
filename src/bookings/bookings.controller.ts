import {
  BadRequestException, Body, Controller, Delete, Get, HttpCode,
  Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { BookingsService } from './bookings.service.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';

const MAX_LIMIT = 50;
const ROOMS = ['R301', 'R302', 'R401', 'R402'];

// ตรวจว่าเป็นข้อความรูปแบบ YYYY-MM-DD และเป็นวันที่ที่มีอยู่จริง
function isValidDate(value: unknown): boolean {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const d = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value;
}

@Controller({ path: 'bookings', version: '1' })
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Get()
  findAll(
    @Query('room') room?: string,
    @Query('date') date?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    if (room !== undefined && !ROOMS.includes(room)) {
      throw new BadRequestException(`room ต้องเป็นหนึ่งใน ${ROOMS.join(', ')}`);
    }
    if (date !== undefined && !isValidDate(date)) {
      throw new BadRequestException('date ต้องอยู่ในรูปแบบ YYYY-MM-DD และเป็นวันที่ที่มีอยู่จริง');
    }
    const pageNumber = Number(page);
    const limitNumber = Number(limit);
    if (!Number.isInteger(pageNumber) || pageNumber < 1) {
      throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
    }
    if (!Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > MAX_LIMIT) {
      throw new BadRequestException(`limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`);
    }
    return this.bookingsService.findAll(room, date, pageNumber, limitNumber);
  }

  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.bookingsService.search(q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bookingsService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateBookingDto) {
    return this.bookingsService.create(this.checkBody(dto, true));
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBookingDto,
  ) {
    return this.bookingsService.update(id, this.checkBody(dto, false));
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.bookingsService.remove(id);
  }

  private checkBody(body: any, requireAll: boolean): any {
    const input = body ?? {};
    const result: any = {};

    if (input.room !== undefined || requireAll) {
      if (!ROOMS.includes(input.room)) {
        throw new BadRequestException(`room ต้องเป็นหนึ่งใน ${ROOMS.join(', ')}`);
      }
      result.room = input.room;
    }

    if (input.bookedBy !== undefined || requireAll) {
      if (
        typeof input.bookedBy !== 'string' ||
        input.bookedBy.trim().length < 1 ||
        input.bookedBy.trim().length > 80
      ) {
        throw new BadRequestException('bookedBy ต้องเป็นข้อความยาว 1 ถึง 80 อักขระ');
      }
      result.bookedBy = input.bookedBy.trim();
    }

    if (input.date !== undefined || requireAll) {
      if (!isValidDate(input.date)) {
        throw new BadRequestException('date ต้องอยู่ในรูปแบบ YYYY-MM-DD และเป็นวันที่ที่มีอยู่จริง');
      }
      result.date = input.date;
    }

    if (input.startHour !== undefined || requireAll) {
      if (!Number.isInteger(input.startHour) || input.startHour < 8 || input.startHour > 18) {
        throw new BadRequestException('startHour ต้องเป็นจำนวนเต็มระหว่าง 8 ถึง 18');
      }
      result.startHour = input.startHour;
    }

    if (input.hours !== undefined || requireAll) {
      if (!Number.isInteger(input.hours) || input.hours < 1 || input.hours > 4) {
        throw new BadRequestException('hours ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 4');
      }
      result.hours = input.hours;
    }

    if (Object.keys(result).length === 0) {
      throw new BadRequestException('ต้องส่งอย่างน้อยหนึ่งเขตข้อมูลที่ต้องการแก้');
    }
    return result;
  }
}