import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
    abortOnError: false,
    // Better Auth reads the raw body. AuthModule adds JSON parsing back for other routes.
    bodyParser: false,
  });
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
