import { Controller, Get, Post, Body, Put, Param, Delete, ParseIntPipe, UseGuards, Req, HttpStatus, Res } from '@nestjs/common';
import type { Response } from 'express';
import { EventsService } from './events.service';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @UseGuards(JwtAuthGuard)
  @Post('')
  async create(@Body() createEventDto: CreateEventDto, @Res() res: Response, @Req() req: any) {
    const organizerId = req.user.sub;
    const event = await this.eventsService.create(createEventDto, organizerId);
    
    return res.status(HttpStatus.CREATED).json(event);
  }

  @Get('')
  async findAll(@Res() res: Response) {
    const events = await this.eventsService.findAll();
    
    return res.status(HttpStatus.OK).json(events);
  }

  @Get('/:id')
  async findOne(@Param('id', ParseIntPipe) id: number, @Res() res: Response) {
    const event = await this.eventsService.findOne(id);
    return res.status(HttpStatus.OK).json(event);
  }

  @UseGuards(JwtAuthGuard)
  @Put('/:id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() updateEventDto: UpdateEventDto, @Res() res: Response) {
    const event = await this.eventsService.update(id, updateEventDto);
    return res.status(HttpStatus.OK).json(event);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('/:id')
  async remove(@Param('id', ParseIntPipe) id: number, @Res() res: Response) {
    await this.eventsService.remove(id);
    return res.status(HttpStatus.NO_CONTENT).send();
  }
}