import { PartialType } from '@nestjs/mapped-types';
import { CreateGetCodeDto } from './create-get-code.dto';

export class UpdateGetCodeDto extends PartialType(CreateGetCodeDto) {}
