import {
  BadRequestException, Body, Controller, Delete, Get, HttpCode,
  Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { EquipmentsService } from './equipments.service.js';
import { CreateEquipmentDto } from './dto/create-equipment.dto.js';
import { UpdateEquipmentDto } from './dto/update-equipment.dto.js';

const MAX_LIMIT = 50;
const TYPES = ['camera', 'laptop', 'sensor', 'projector'];
const STATUSES = ['available', 'borrowed', 'repair'];

@Controller({ path: 'equipments', version: '1' })
export class EquipmentsController {
  constructor(private readonly equipmentsService: EquipmentsService) {}

  @Get()
  findAll(
    @Query('type') type?: string,
    @Query('status') status?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    if (type !== undefined && !TYPES.includes(type)) {
      throw new BadRequestException(`type ต้องเป็นหนึ่งใน ${TYPES.join(', ')}`);
    }
    if (status !== undefined && !STATUSES.includes(status)) {
      throw new BadRequestException(`status ต้องเป็นหนึ่งใน ${STATUSES.join(', ')}`);
    }
    const pageNumber = Number(page);
    const limitNumber = Number(limit);
    if (!Number.isInteger(pageNumber) || pageNumber < 1) {
      throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
    }
    if (!Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > MAX_LIMIT) {
      throw new BadRequestException(`limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`);
    }
    return this.equipmentsService.findAll(type, status, pageNumber, limitNumber);
  }

  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.equipmentsService.search(q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentsService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateEquipmentDto) {
    return this.equipmentsService.create(this.checkBody(dto, true));
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateEquipmentDto,
  ) {
    return this.equipmentsService.update(id, this.checkBody(dto, false));
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.equipmentsService.remove(id);
  }

  private checkBody(body: any, requireAll: boolean): any {
    const input = body ?? {};
    const result: any = {};

    if (input.name !== undefined || requireAll) {
      if (
        typeof input.name !== 'string' ||
        input.name.trim().length < 1 ||
        input.name.trim().length > 120
      ) {
        throw new BadRequestException('name ต้องเป็นข้อความยาว 1 ถึง 120 อักขระ');
      }
      result.name = input.name.trim();
    }

    if (input.type !== undefined || requireAll) {
      if (!TYPES.includes(input.type)) {
        throw new BadRequestException(`type ต้องเป็นหนึ่งใน ${TYPES.join(', ')}`);
      }
      result.type = input.type;
    }

    if (input.status !== undefined || requireAll) {
      if (!STATUSES.includes(input.status)) {
        throw new BadRequestException(`status ต้องเป็นหนึ่งใน ${STATUSES.join(', ')}`);
      }
      result.status = input.status;
    }

    if (input.pricePerDay !== undefined || requireAll) {
      if (
        !Number.isInteger(input.pricePerDay) ||
        input.pricePerDay < 0 ||
        input.pricePerDay > 5000
      ) {
        throw new BadRequestException('pricePerDay ต้องเป็นจำนวนเต็มระหว่าง 0 ถึง 5000');
      }
      result.pricePerDay = input.pricePerDay;
    }

    if (input.year !== undefined || requireAll) {
      if (!Number.isInteger(input.year) || input.year < 2550 || input.year > 2569) {
        throw new BadRequestException('year ต้องเป็นจำนวนเต็มระหว่าง 2550 ถึง 2569');
      }
      result.year = input.year;
    }

    if (Object.keys(result).length === 0) {
      throw new BadRequestException('ต้องส่งอย่างน้อยหนึ่งเขตข้อมูลที่ต้องการแก้');
    }
    return result;
  }
}