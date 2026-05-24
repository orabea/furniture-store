import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,         // إزالة الحقول الزيادة تلقائياً
      forbidNonWhitelisted: true, // رفض الطلبات اللي فيها حقول غير معروفة
      transform: true,         // تحويل الأنواع تلقائياً (string → number)
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // CORS - للـ frontend
  app.enableCors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
  });

  // Global prefix
  app.setGlobalPrefix('api/v1');

  const port = process.env.PORT || 3000;
  await app.listen(port);

  console.log(`🚀 Server running on: http://localhost:${port}/furniture-store`);
}

bootstrap();