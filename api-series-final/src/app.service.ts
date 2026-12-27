import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): {message: string; URL: string} {
    return {
      message: 'La API está en la siguiente URL:',
      URL: 'http://localhost:3000/api/v1/series'
    };
  }
}
