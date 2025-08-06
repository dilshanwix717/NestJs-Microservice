import { forwardRef, Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '../config/config.module';
@Module({
  imports: [
    MongooseModule.forRootAsync({
      // eslint-disable-next-line @typescript-eslint/no-unsafe-return
      imports: [forwardRef(() => ConfigModule)],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get('MONGO_URI'),
      }),
      inject: [ConfigService],
    }),
  ],
})
export class DatabaseModule {}
