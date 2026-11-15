import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SeoEntity } from '../entities/index.js';
import { CreateSeoDto, UpdateSeoDto } from './dto/index.js';

@Injectable()
export class SeoService {
  constructor(
    @InjectRepository(SeoEntity)
    private readonly seoRepo: Repository<SeoEntity>,
  ) {}

  /**
   * Normalize page identifier: trim and lowercase
   */
  private normalizePage(page: string): string {
    if (!page || typeof page !== 'string') {
      throw new BadRequestException(
        'Page identifier must be a valid non-empty string',
      );
    }
    return page.trim().toLowerCase();
  }

  /**
   * Retrieve all SEO entries with optional filtering
   */
  async findAll(options?: {
    activeOnly?: boolean;
    search?: string;
  }): Promise<SeoEntity[]> {
    const qb = this.seoRepo.createQueryBuilder('seo');

    if (options?.activeOnly) {
      qb.andWhere('seo.isActive = :isActive', { isActive: true });
    }

    if (options?.search) {
      const search = `%${options.search.trim().toLowerCase()}%`;
      qb.andWhere(
        '(LOWER(seo.page) LIKE :search OR LOWER(seo.title) LIKE :search)',
        {
          search,
        },
      );
    }

    qb.orderBy('seo.id', 'ASC');
    return qb.getMany();
  }

  /**
   * Retrieve single SEO entry by ID
   */
  async findById(id: number): Promise<SeoEntity> {
    const seo = await this.seoRepo.findOne({ where: { id } });
    if (!seo) {
      throw new NotFoundException(`SEO content #${id} not found`);
    }
    return seo;
  }

  /**
   * Retrieve SEO entry by page identifier (e.g. 'home', 'about', 'projects')
   * Optional fallback to 'home' or 'default' if the specific page is not configured.
   */
  async findByPage(
    page: string,
    fallbackToDefault = false,
  ): Promise<SeoEntity> {
    const normalized = this.normalizePage(page);

    const seo = await this.seoRepo.findOne({
      where: { page: normalized },
    });

    if (seo) {
      return seo;
    }

    if (
      fallbackToDefault &&
      normalized !== 'home' &&
      normalized !== 'default'
    ) {
      const fallback =
        (await this.seoRepo.findOne({ where: { page: 'home' } })) ||
        (await this.seoRepo.findOne({ where: { page: 'default' } }));

      if (fallback) {
        return fallback;
      }
    }

    throw new NotFoundException(
      `SEO content for page "${normalized}" not found`,
    );
  }

  /**
   * Retrieve map of all active SEO records keyed by page slug for frontend prefetching
   */
  async getSeoBundle(): Promise<Record<string, SeoEntity>> {
    const list = await this.seoRepo.find({
      where: { isActive: true },
      order: { id: 'ASC' },
    });

    const bundle: Record<string, SeoEntity> = {};
    for (const item of list) {
      bundle[item.page] = item;
    }
    return bundle;
  }

  /**
   * Create a new SEO entry
   */
  async create(dto: CreateSeoDto): Promise<SeoEntity> {
    const normalizedPage = this.normalizePage(dto.page);

    const existing = await this.seoRepo.findOne({
      where: { page: normalizedPage },
    });

    if (existing) {
      throw new ConflictException(
        `SEO content for page "${normalizedPage}" already exists`,
      );
    }

    const newSeo = this.seoRepo.create(
      Object.assign({}, dto, {
        page: normalizedPage,
        metaTags: dto.metaTags ?? [],
        isActive: dto.isActive !== undefined ? dto.isActive : true,
      }),
    );

    return this.seoRepo.save(newSeo);
  }

  /**
   * Update an existing SEO entry by ID
   */
  async update(id: number, dto: UpdateSeoDto): Promise<SeoEntity> {
    const seo = await this.findById(id);

    if (dto.page) {
      const normalizedPage = this.normalizePage(dto.page);
      if (normalizedPage !== seo.page) {
        const existing = await this.seoRepo.findOne({
          where: { page: normalizedPage },
        });
        if (existing && existing.id !== id) {
          throw new ConflictException(
            `SEO content for page "${normalizedPage}" already exists`,
          );
        }
        seo.page = normalizedPage;
      }
    }

    Object.assign(seo, dto, {
      page: seo.page,
    });

    return this.seoRepo.save(seo);
  }

  /**
   * Upsert SEO entry by page slug (creates if not existing, updates if existing)
   */
  async upsertByPage(page: string, dto: UpdateSeoDto): Promise<SeoEntity> {
    const normalizedPage = this.normalizePage(page);

    let seo = await this.seoRepo.findOne({
      where: { page: normalizedPage },
    });

    if (!seo) {
      seo = this.seoRepo.create(
        Object.assign({}, dto, {
          page: normalizedPage,
          title:
            dto.title ??
            `${normalizedPage.charAt(0).toUpperCase() + normalizedPage.slice(1)} | Portfolio`,
          metaTags: dto.metaTags ?? [],
          isActive: dto.isActive !== undefined ? dto.isActive : true,
        }),
      );
    } else {
      Object.assign(seo, dto, { page: normalizedPage });
    }

    return this.seoRepo.save(seo);
  }

  /**
   * Delete an SEO entry by ID
   */
  async remove(id: number): Promise<{ success: boolean; message: string }> {
    const seo = await this.findById(id);
    const result = await this.seoRepo.delete(seo.id);
    return {
      success: (result.affected ?? 0) > 0,
      message: `SEO content #${id} (${seo.page}) deleted successfully`,
    };
  }
}
