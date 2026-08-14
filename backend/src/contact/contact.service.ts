import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { ContactDto } from './contact.dto';

@Injectable()
export class ContactService {
  constructor(private config: ConfigService) {}

  async send(dto: ContactDto): Promise<void> {
    const mailUser = this.config.get<string>('MAIL_USER');
    const mailPass = this.config.get<string>('MAIL_PASS');
    const mailTo = this.config.get<string>('MAIL_TO') || 'inge@vitaalbegin.be';
    const mailHost = this.config.get<string>('MAIL_HOST') || 'smtp.gmail.com';

    if (!mailUser || !mailPass) {
      throw new InternalServerErrorException(
        'E-mailconfiguratie ontbreekt op de server.',
      );
    }

    const transporter = nodemailer.createTransport({
      host: mailHost,
      port: 587,
      secure: false,
      auth: { user: mailUser, pass: mailPass },
    });

    await transporter.sendMail({
      from: `"Vitaal Begin Website" <${mailUser}>`,
      to: mailTo,
      replyTo: dto.email,
      subject: `Contactformulier – ${dto.naam}`,
      text: [
        `Naam: ${dto.naam}`,
        `E-mail: ${dto.email}`,
        `Telefoon: ${dto.telefoon || 'Niet opgegeven'}`,
        '',
        'Bericht:',
        dto.bericht,
      ].join('\n'),
      html: `
        <h2 style="color:#5C2B2B">Nieuw bericht via Vitaal Begin</h2>
        <table style="border-collapse:collapse">
          <tr><td style="padding:4px 12px 4px 0"><strong>Naam</strong></td><td>${dto.naam}</td></tr>
          <tr><td style="padding:4px 12px 4px 0"><strong>E-mail</strong></td><td><a href="mailto:${dto.email}">${dto.email}</a></td></tr>
          <tr><td style="padding:4px 12px 4px 0"><strong>Telefoon</strong></td><td>${dto.telefoon || 'Niet opgegeven'}</td></tr>
        </table>
        <h3 style="color:#5C2B2B;margin-top:1.5rem">Bericht</h3>
        <p style="white-space:pre-line">${dto.bericht}</p>
      `,
    });
  }
}
