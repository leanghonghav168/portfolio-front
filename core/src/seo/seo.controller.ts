import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { SeoService } from './seo.service.js';
import { CreateSeoDto, UpdateSeoDto } from './dto/index.js';

@Controller('seo')
export class SeoController {
  constructor(private readonly seoService: SeoService) {}

  /**
   * GET /api/seo
   * List all SEO metadata entries with optional filters
   */
  @Get()
  findAll(
    @Query('activeOnly') activeOnly?: string,
    @Query('search') search?: string,
  ) {
    const isActiveOnly = activeOnly === 'true' || activeOnly === '1';
    return this.seoService.findAll({ activeOnly: isActiveOnly, search });
  }

  /**
   * GET /api/seo/bundle
   * Retrieve all active SEO metadata keyed by page for fast frontend prefetch
   */
  @Get('bundle')
  getBundle() {
    return this.seoService.getSeoBundle();
  }

  /**
   * GET /api/seo/page/:page
   * Retrieve SEO metadata by page name/slug with optional fallback to 'home'/'default'
   */
  @Get('page/:page')
  findByPage(
    @Param('page') page: string,
    @Query('fallback') fallback?: string,
  ) {
    const shouldFallback = fallback === 'true' || fallback === '1';
    return this.seoService.findByPage(page, shouldFallback);
  }

  /**
   * GET /api/seo/:id
   * Retrieve single SEO metadata entry by numeric ID
   */
  @Get(':id')
  findById(@Param('id', ParseIntPipe) id: number) {
    return this.seoService.findById(id);
  }

  /**
   * POST /api/seo
   * Create a new SEO metadata entry
   */
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateSeoDto) {
    return this.seoService.create(dto);
  }

  /**
   * PUT /api/seo/page/:page
   * Upsert SEO metadata by page slug (create if not found, update if exists)
   */
  @Put('page/:page')
  upsertByPage(@Param('page') page: string, @Body() dto: UpdateSeoDto) {
    return this.seoService.upsertByPage(page, dto);
  }

  /**
   * PUT /api/seo/:id
   * Update an existing SEO metadata entry by ID
   */
  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateSeoDto) {
    return this.seoService.update(id, dto);
  }

  /**
   * PATCH /api/seo/:id
   * Partially update an existing SEO metadata entry by ID
   */
  @Patch(':id')
  patch(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateSeoDto) {
    return this.seoService.update(id, dto);
  }

  /**
   * DELETE /api/seo/:id
   * Delete an SEO metadata entry by ID
   */
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.seoService.remove(id);
  }
}
