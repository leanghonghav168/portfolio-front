import { describe, it, expect, beforeEach, vi } from 'vitest';
import { SeoController } from './seo.controller.js';
import { SeoService } from './seo.service.js';
import { SeoEntity } from '../entities/seo.entity.js';

describe('SeoController', () => {
  let controller: SeoController;
  let service: Partial<Record<keyof SeoService, any>>;

  const mockSeo: SeoEntity = {
    id: 1,
    page: 'home',
    title: 'Home Title',
    robots: 'index, follow',
    ogType: 'website',
    twitterCard: 'summary_large_image',
    metaTags: [],
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(() => {
    service = {
      findAll: vi.fn().mockResolvedValue([mockSeo]),
      findById: vi.fn().mockResolvedValue(mockSeo),
      findByPage: vi.fn().mockResolvedValue(mockSeo),
      getSeoBundle: vi.fn().mockResolvedValue({ home: mockSeo }),
      create: vi.fn().mockResolvedValue(mockSeo),
      update: vi.fn().mockResolvedValue(mockSeo),
      upsertByPage: vi.fn().mockResolvedValue(mockSeo),
      remove: vi.fn().mockResolvedValue({ success: true, message: 'Deleted' }),
    };

    controller = new SeoController(service as SeoService);
  });

  it('findAll should return all SEO entries', async () => {
    const result = await controller.findAll('true', 'home');
    expect(result).toEqual([mockSeo]);
    expect(service.findAll).toHaveBeenCalledWith({
      activeOnly: true,
      search: 'home',
    });
  });

  it('getBundle should return map of SEO entries', async () => {
    const result = await controller.getBundle();
    expect(result).toEqual({ home: mockSeo });
    expect(service.getSeoBundle).toHaveBeenCalled();
  });

  it('findByPage should return item by page', async () => {
    const result = await controller.findByPage('home', 'true');
    expect(result).toEqual(mockSeo);
    expect(service.findByPage).toHaveBeenCalledWith('home', true);
  });

  it('findById should return item by id', async () => {
    const result = await controller.findById(1);
    expect(result).toEqual(mockSeo);
    expect(service.findById).toHaveBeenCalledWith(1);
  });

  it('create should create and return item', async () => {
    const dto = { page: 'home', title: 'Home Title' };
    const result = await controller.create(dto);
    expect(result).toEqual(mockSeo);
    expect(service.create).toHaveBeenCalledWith(dto);
  });

  it('update should update and return item', async () => {
    const dto = { title: 'New Title' };
    const result = await controller.update(1, dto);
    expect(result).toEqual(mockSeo);
    expect(service.update).toHaveBeenCalledWith(1, dto);
  });

  it('patch should partially update item', async () => {
    const dto = { isActive: false };
    const result = await controller.patch(1, dto);
    expect(result).toEqual(mockSeo);
    expect(service.update).toHaveBeenCalledWith(1, dto);
  });

  it('upsertByPage should upsert by page slug', async () => {
    const dto = { title: 'Upserted Title' };
    const result = await controller.upsertByPage('about', dto);
    expect(result).toEqual(mockSeo);
    expect(service.upsertByPage).toHaveBeenCalledWith('about', dto);
  });

  it('remove should delete item and return confirmation', async () => {
    const result = await controller.remove(1);
    expect(result).toEqual({ success: true, message: 'Deleted' });
    expect(service.remove).toHaveBeenCalledWith(1);
  });
});
