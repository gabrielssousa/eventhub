import { IsEmail, IsString, IsNotEmpty, IsOptional, IsArray } from 'class-validator';

export class RegisterDTO {
  @IsString()
  @IsNotEmpty({ message: 'O nome é obrigatório' })
  name!: string;

  @IsEmail({}, { message: 'Forneça um email válido' })
  email!: string;

  @IsString()
  @IsNotEmpty({ message: 'A senha é obrigatória' })
  password!: string;

  @IsArray()
  @IsOptional()
  interests?: string[];
}