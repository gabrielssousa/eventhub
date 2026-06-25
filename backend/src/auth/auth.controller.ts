import { Controller, Post, Body, HttpCode, HttpStatus, Res, ConflictException } from '@nestjs/common';
import type { Response } from 'express';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDTO } from './dto/register.dto';

@Controller('')
export class AuthController {
  constructor(private authService: AuthService) {}

  @HttpCode(HttpStatus.CREATED)
  @Post('register')
  async register(@Body() registerDto: RegisterDTO, @Res() res: Response) {
    const result = await this.authService.register(registerDto);
    return res.status(HttpStatus.CREATED).json(result);
  }

  @HttpCode(HttpStatus.OK)
  @Post('login')
  async login(@Body() loginDto: LoginDto, @Res() res: Response) {
    const result = await this.authService.login(loginDto.email, loginDto.password);
    return res.status(HttpStatus.OK).json(result);
  }
}