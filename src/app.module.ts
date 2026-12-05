import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EmployeesModule } from './employees/employees.module';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'hr_management_api',
    }),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres', 
        host: config.get<string>('HR_DB_HOST', '127.0.0.1'),
        port: config.get<number>('HR_DB_PORT', 5432),
        username: config.get<string>('HR_DB_USERNAME'),
        password: config.get<string>('HR_DB_PASSWORD'),
        database: config.get<string>('HR_DB_DATABASE', 'hr'),
        autoLoadEntities: true,
        synchronize: false
      }),
    }),

    TypeOrmModule.forRootAsync({
      name: 'systemUsersConn',
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        name: 'systemUsersConn',
        type: 'postgres', 
        host: config.get<string>('SYSTEM_DB_HOST', 'localhost'),
        port: config.get<number>('SYSTEM_DB_PORT', 5432),
        username: config.get<string>('SYSTEM_DB_USERNAME'),
        password: config.get<string>('SYSTEM_DB_PASSWORD'),
        database: config.get<string>('SYSTEM_DB_DATABASE', 'system_users'),
        autoLoadEntities: true,
        synchronize: false
      }),
    }),

    EmployeesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
