import { Controller, Get, Post, Body, Put, Param, Delete, HttpStatus, Res, ParseIntPipe } from '@nestjs/common';
import { UsersService } from './users.service';
import type { Response } from 'express';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('')
  async create(@Body() createUserDto: CreateUserDto, @Res() res: Response) {
    const user = await this.usersService.create(createUserDto);
    return res.status(HttpStatus.CREATED).json(user);
  }

  @Get('')
  async findAll(@Res() res: Response) {
    const users = await this.usersService.findAll();
    return res.status(HttpStatus.OK).json(users);
  }

  @Get('/:id')
  async findOne(@Param('id', ParseIntPipe) id: number, @Res() res: Response) {
    const user = await this.usersService.findOne(id);
    return res.status(HttpStatus.OK).json(user);
  }

  @Put('/:id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() updateUserDto: UpdateUserDto, @Res() res: Response) {
    const user = await this.usersService.update(id, updateUserDto);
    return res.status(HttpStatus.OK).json(user);
  }

  @Delete('/:id')
  async remove(@Param('id', ParseIntPipe) id: number, @Res() res: Response) {
    const user = await this.usersService.remove(id);
    return res.status(HttpStatus.NO_CONTENT).send();
  }
}
