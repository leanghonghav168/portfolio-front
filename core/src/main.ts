import { NestFactory } from '@nestjs/core';
import { Logger } from '@nestjs/common';
import type { NestExpressApplication } from '@nestjs/platform-express';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { AppModule, ObserveInstrument } from './app.module.js';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    instrument: ObserveInstrument,
  });

  // Increase payload limit to support base64 image uploads
  app.useBodyParser('json', { limit: '20mb' });
  app.useBodyParser('urlencoded', { limit: '20mb', extended: true });

  // Serve uploaded files statically at /uploads/...
  const uploadsDir =
    process.env.UPLOAD_DIR || path.resolve(process.cwd(), 'uploads');
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }
  app.useStaticAssets(uploadsDir, {
    prefix: '/uploads/',
  });

  // Enable CORS for frontend website
  app.enableCors({
    origin: true,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });

  // Set global API route prefix
  app.setGlobalPrefix('api');

  const port = process.env.PORT ?? 3001;
  await app.listen(port);
  logger.log(
    `🚀 Portfolio Core Backend running at: http://localhost:${port}/api`,
  );
  logger.log(
    `📌 Portfolio Data Endpoint: http://localhost:${port}/api/portfolio`,
  );
  logger.log(`📌 SEO Content Endpoint: http://localhost:${port}/api/seo`);
  logger.log(`📌 Auth Endpoint: http://localhost:${port}/api/auth/login`);
  logger.log(`📁 Uploads Static Assets: http://localhost:${port}/uploads/`);
}

await bootstrap();
