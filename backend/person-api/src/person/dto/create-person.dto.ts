import {
  IsString,
  IsDateString,
  IsEmail,
  IsNumberString,
  Matches,
  MaxLength,
} from 'class-validator';

export class CreatePersonDto {
  @IsString()
  @MaxLength(100)
  name: string;

  @IsEmail()
  email: string;

  @IsNumberString()
  age: string;

  @IsDateString()
  dateBirth: string;

  @Matches(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/, {
    message: 'CPF must be in format XXX.XXX.XXX-XX',
  })
  cpf: string;

  @IsString()
  city: string;

  @IsString()
  state: string;
}
