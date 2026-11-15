import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { Repository } from 'typeorm';
import { SeoService } from './seo.service.js';
import { SeoEntity } from '../entities/seo.entity.js';

describe('SeoService', () => {
  let service: SeoService;
  let repo: Partial<Record<keyof Repository<SeoEntity>, any>>;

  const mockSeo: SeoEntity = {
    id: 1,
    page: 'home',
    title: 'Home Title',
    description: 'Home Description',
    keywords: 'home, portfolio',
    author: 'Author',
    robots: 'index, follow',
    canonicalUrl: 'https://example.com',
    ogTitle: 'OG Home',
    ogDescription: 'OG Desc',
    ogImage: '/img.png',
    ogType: 'website',
    twitterCard: 'summary_large_image',
    twitterTitle: 'Twitter Title',
    twitterDescription: 'Twitter Desc',
    twitterImage: '/img.png',
    themeColor: '#000000',
    structuredData: { '@type': 'WebSite' },
    metaTags: [{ name: 'custom', content: 'value' }],
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(() => {
    repo = {
      find: vi.fn(),
      findOne: vi.fn(),
      create: vi.fn((dto) => ({ ...dto }) as SeoEntity),
      save: vi.fn((entity) =>
        Promise.resolve({ id: entity.id ?? 1, ...entity }),
      ),
      delete: vi.fn(),
      createQueryBuilder: vi.fn(),
    };

    service = new SeoService(repo as Repository<SeoEntity>);
  });

  describe('findAll', () => {
    it('should return all SEO items', async () => {
      const qb = {
        andWhere: vi.fn().mockReturnThis(),
        orderBy: vi.fn().mockReturnThis(),
        getMany: vi.fn().mockResolvedValue([mockSeo]),
      };
      repo.createQueryBuilder = vi.fn().mockReturnValue(qb);

      const result = await service.findAll();
      expect(result).toEqual([mockSeo]);
      expect(qb.orderBy).toHaveBeenCalledWith('seo.id', 'ASC');
    });

    it('should filter by activeOnly and search query', async () => {
      const qb = {
        andWhere: vi.fn().mockReturnThis(),
        orderBy: vi.fn().mockReturnThis(),
        getMany: vi.fn().mockResolvedValue([mockSeo]),
      };
      repo.createQueryBuilder = vi.fn().mockReturnValue(qb);

      await service.findAll({ activeOnly: true, search: 'home' });
      expect(qb.andWhere).toHaveBeenCalledWith('seo.isActive = :isActive', {
        isActive: true,
      });
      expect(qb.andWhere).toHaveBeenCalledWith(
        '(LOWER(seo.page) LIKE :search OR LOWER(seo.title) LIKE :search)',
        { search: '%home%' },
      );
    });
  });

  describe('findById', () => {
    it('should return an SEO item by id', async () => {
      repo.findOne = vi.fn().mockResolvedValue(mockSeo);
      const result = await service.findById(1);
      expect(result).toEqual(mockSeo);
      expect(repo.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
    });

    it('should throw NotFoundException if not found', async () => {
      repo.findOne = vi.fn().mockResolvedValue(null);
      await expect(service.findById(999)).rejects.toThrow(NotFoundException);
    });
  });

  describe('findByPage', () => {
    it('should return SEO item by normalized page slug', async () => {
      repo.findOne = vi.fn().mockResolvedValue(mockSeo);
      const result = await service.findByPage('  HOME  ');
      expect(result).toEqual(mockSeo);
      expect(repo.findOne).toHaveBeenCalledWith({ where: { page: 'home' } });
    });

    it('should fallback to home when page is not found and fallbackToDefault is true', async () => {
      repo.findOne = vi.fn().mockImplementation(({ where }) => {
        if (where.page === 'about') return Promise.resolve(null);
        if (where.page === 'home') return Promise.resolve(mockSeo);
        return Promise.resolve(null);
      });

      const result = await service.findByPage('about', true);
      expect(result).toEqual(mockSeo);
    });

    it('should throw NotFoundException if page is not found and no fallback exists', async () => {
      repo.findOne = vi.fn().mockResolvedValue(null);
      await expect(service.findByPage('unknown', false)).rejects.toThrow(
        NotFoundException,
      );
    });

    it('should throw BadRequestException if page is invalid', async () => {
      await expect(service.findByPage('')).rejects.toThrow(BadRequestException);
    });
  });

  describe('getSeoBundle', () => {
    it('should return dictionary keyed by page', async () => {
      const items = [
        mockSeo,
        Object.assign({}, mockSeo, { id: 2, page: 'about', title: 'About' }),
      ];
      repo.find = vi.fn().mockResolvedValue(items);

      const bundle = await service.getSeoBundle();
      expect(bundle).toHaveProperty('home');
      expect(bundle).toHaveProperty('about');
      expect(bundle.home.title).toBe('Home Title');
      expect(bundle.about.title).toBe('About');
    });
  });

  describe('create', () => {
    it('should create and save a new SEO item', async () => {
      repo.findOne = vi.fn().mockResolvedValue(null);

      const dto = { page: 'projects', title: 'Projects' };
      const result = await service.create(dto);

      expect(repo.create).toHaveBeenCalledWith(
        Object.assign({}, dto, {
          page: 'projects',
          metaTags: [],
          isActive: true,
        }),
      );
      expect(result.page).toBe('projects');
    });

    it('should throw ConflictException if page already exists', async () => {
      repo.findOne = vi.fn().mockResolvedValue(mockSeo);

      await expect(
        service.create({ page: 'home', title: 'Another Home' }),
      ).rejects.toThrow(ConflictException);
    });
  });

  describe('update', () => {
    it('should update existing item', async () => {
      repo.findOne = vi.fn().mockResolvedValue(Object.assign({}, mockSeo));

      const result = await service.update(1, { title: 'Updated Title' });
      expect(result.title).toBe('Updated Title');
      expect(repo.save).toHaveBeenCalled();
    });

    it('should throw ConflictException if updated page slug belongs to another item', async () => {
      repo.findOne = vi.fn().mockImplementation(({ where }) => {
        if (where.id === 1)
          return Promise.resolve(
            Object.assign({}, mockSeo, { id: 1, page: 'home' }),
          );
        if (where.page === 'about')
          return Promise.resolve(
            Object.assign({}, mockSeo, { id: 2, page: 'about' }),
          );
        return Promise.resolve(null);
      });

      await expect(service.update(1, { page: 'about' })).rejects.toThrow(
        ConflictException,
      );
    });
  });

  describe('upsertByPage', () => {
    it('should create new entry if not existing', async () => {
      repo.findOne = vi.fn().mockResolvedValue(null);

      const result = await service.upsertByPage('contact', {
        title: 'Contact Us',
      });
      expect(repo.create).toHaveBeenCalled();
      expect(result.page).toBe('contact');
    });

    it('should update entry if already existing', async () => {
      repo.findOne = vi
        .fn()
        .mockResolvedValue(Object.assign({}, mockSeo, { page: 'contact' }));

      const result = await service.upsertByPage('contact', {
        title: 'New Contact Title',
      });
      expect(result.title).toBe('New Contact Title');
      expect(repo.save).toHaveBeenCalled();
    });
  });

  describe('remove', () => {
    it('should delete existing item and return success', async () => {
      repo.findOne = vi.fn().mockResolvedValue(mockSeo);
      repo.delete = vi.fn().mockResolvedValue({ affected: 1 });

      const result = await service.remove(1);
      expect(result.success).toBe(true);
      expect(repo.delete).toHaveBeenCalledWith(1);
    });

    it('should throw NotFoundException if item to delete does not exist', async () => {
      repo.findOne = vi.fn().mockResolvedValue(null);
      await expect(service.remove(999)).rejects.toThrow(NotFoundException);
    });
  });
});
