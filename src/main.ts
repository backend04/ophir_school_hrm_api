import { NestFactory } from '@nestjs/core';
import { AppModule,ObserveInstrument } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    //instrument: ObserveInstrument,
  });
  app.enableCors({
    origin: true, 
    credentials: true,
  });

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`Application is running on: http://localhost:${port}`);
}
bootstrap();


