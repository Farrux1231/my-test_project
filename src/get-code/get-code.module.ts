import { Module } from '@nestjs/common';
import { GetCodeService } from './get-code.service';
import { GetCodeController } from './get-code.controller';

@Module({
  controllers: [GetCodeController],
  providers: [GetCodeService],
})
export class GetCodeModule {}
