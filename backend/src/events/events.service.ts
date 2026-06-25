import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { EventsRepository } from './events.repository';

@Injectable()
export class EventsService {
  constructor(private readonly eventsRepository: EventsRepository) {}

  async create(createEventDto: CreateEventDto, organizerId: number) {
    const { description, ...restData } = createEventDto;
    
    return this.eventsRepository.create({
      ...restData,
      description: description ?? '',
      organizer: { connect: { id: organizerId } },
    });
  }

  async findAll() {
    return this.eventsRepository.findAll();
  }

  async findOne(id: number) {
    const event = await this.eventsRepository.findById(id);
    if (!event) {
      throw new NotFoundException(`Evento com ID ${id} não encontrado`);
    }
    return event;
  }

  async update(id: number, updateEventDto: UpdateEventDto) {
    const event = await this.eventsRepository.findById(id);
    if (!event) {
      throw new NotFoundException(`Evento com ID ${id} não encontrado`);
    }
    return this.eventsRepository.update(id, updateEventDto);
  }

  async remove(id: number) {
    const event = await this.eventsRepository.findById(id);
    if (!event) {
      throw new NotFoundException(`Evento com ID ${id} não encontrado`);
    }
    
    await this.eventsRepository.remove(id);
  }
}