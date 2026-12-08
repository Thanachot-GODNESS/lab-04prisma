import {
  BadRequestException, Body, Controller, Delete, Get, HttpCode,
  Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { MenusService } from './menus.service.js';
import { CreateMenuDto } from './dto/create-menu.dto.js';
import { UpdateMenuDto } from './dto/update-menu.dto.js';

const MAX_LIMIT = 50;
const CATEGORIES = ['rice', 'noodle', 'drink', 'dessert'];

@Controller({ path: 'menus', version: '1' })
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  @Get()
  findAll(
    @Query('shop') shop?: string,
    @Query('maxPrice') maxPrice?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    let max: number | undefined;
    if (maxPrice !== undefined) {
      if (!/^\d+$/.test(maxPrice)) {
        throw new BadRequestException('maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
      }
      max = Number(maxPrice);
    }
    const pageNumber = Number(page);
    const limitNumber = Number(limit);
    if (!Number.isInteger(pageNumber) || pageNumber < 1) {
      throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
    }
    if (!Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > MAX_LIMIT) {
      throw new BadRequestException(`limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`);
    }
    return this.menusService.findAll(shop, max, pageNumber, limitNumber);
  }

  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.menusService.search(q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.menusService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateMenuDto) {
    return this.menusService.create(this.checkBody(dto, true));
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateMenuDto,
  ) {
    return this.menusService.update(id, this.checkBody(dto, false));
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.menusService.remove(id);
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

    if (input.shop !== undefined || requireAll) {
      if (
        typeof input.shop !== 'string' ||
        input.shop.trim().length < 1 ||
        input.shop.trim().length > 60
      ) {
        throw new BadRequestException('shop ต้องเป็นข้อความยาว 1 ถึง 60 อักขระ');
      }
      result.shop = input.shop.trim();
    }

    if (input.category !== undefined || requireAll) {
      if (!CATEGORIES.includes(input.category)) {
        throw new BadRequestException(`category ต้องเป็นหนึ่งใน ${CATEGORIES.join(', ')}`);
      }
      result.category = input.category;
    }

    if (input.price !== undefined || requireAll) {
      if (!Number.isInteger(input.price) || input.price < 10 || input.price > 500) {
        throw new BadRequestException('price ต้องเป็นจำนวนเต็มระหว่าง 10 ถึง 500');
      }
      result.price = input.price;
    }

    if (input.spicyLevel !== undefined || requireAll) {
      if (!Number.isInteger(input.spicyLevel) || input.spicyLevel < 0 || input.spicyLevel > 5) {
        throw new BadRequestException('spicyLevel ต้องเป็นจำนวนเต็มระหว่าง 0 ถึง 5');
      }
      result.spicyLevel = input.spicyLevel;
    }

    if (Object.keys(result).length === 0) {
      throw new BadRequestException('ต้องส่งอย่างน้อยหนึ่งเขตข้อมูลที่ต้องการแก้');
    }
    return result;
  }
}