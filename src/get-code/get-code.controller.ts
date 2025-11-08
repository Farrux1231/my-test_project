import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { GetCodeService } from './get-code.service';
import { CreateGetCodeDto } from './dto/create-get-code.dto';
import { UpdateGetCodeDto } from './dto/update-get-code.dto';

@Controller('get-code')
export class GetCodeController {
  constructor(private readonly getCodeService: GetCodeService) {}

  @Post()
  create(@Body() createGetCodeDto: CreateGetCodeDto) {
    return this.getCodeService.create(createGetCodeDto);
  }

  @Get("get-part2")
  findAll() {
    return this.getCodeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.getCodeService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateGetCodeDto: UpdateGetCodeDto) {
    return this.getCodeService.update(+id, updateGetCodeDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.getCodeService.remove(+id);
  }
}
