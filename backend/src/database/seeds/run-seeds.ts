import { DataSource } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { seedData } from './seed-data';

async function runSeeds() {
  const configService = new ConfigService();
  const dataSource = new DataSource({
    type: 'postgres',
    host: configService.get('DB_HOST', 'localhost'),
    port: configService.get<number>('DB_PORT', 5432),
    username: configService.get('DB_USERNAME', 'postgres'),
    password: configService.get('DB_PASSWORD', 'postgres'),
    database: configService.get('DB_DATABASE', 'lms_db'),
    entities: [__dirname + '/../../**/*.entity{.ts,.js}'],
    synchronize: false,
  });

  try {
    await dataSource.initialize();
    console.log('Database connected');

    await seedData(dataSource);
    console.log('✅ Seed data created successfully');

    await dataSource.destroy();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

runSeeds();

