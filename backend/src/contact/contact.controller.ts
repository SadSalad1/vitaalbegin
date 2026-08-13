import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ContactService } from './contact.service';
import { ContactDto } from './contact.dto';

@Controller('contact')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Post()
  @HttpCode(HttpStatus.OK)
  async send(@Body() dto: ContactDto): Promise<{ message: string }> {
    await this.contactService.send(dto);
    return { message: 'Bericht succesvol verzonden.' };
  }
}
