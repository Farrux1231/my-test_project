import { Injectable } from '@nestjs/common';
import { CreateGetCodeDto } from './dto/create-get-code.dto';
import { UpdateGetCodeDto } from './dto/update-get-code.dto';


@Injectable()
export class GetCodeService {

  private code: CodeItem[] = [];

  create(createGetCodeDto: CreateGetCodeDto) {
  let newItem = {
    id: this.code.length > 0 ? this.code.at(-1)!.id + 1 : 0,
    part2:createGetCodeDto.part2
  }
  this.code.push(newItem)
  return newItem
  }

  findAll() {
    return this.code;
  }

  findOne(id: number) {
    return this.code.find(code => code.id === id);
  }

  update(id: number, updateGetCodeDto: UpdateGetCodeDto) {
    return `This action updates a #${id} getCode`;
  }

  remove(id: number) {
    return `This action removes a #${id} getCode`;
  }
}
