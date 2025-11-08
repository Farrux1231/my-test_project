import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GetCodeModule } from './get-code/get-code.module';

@Module({
  imports: [GetCodeModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
