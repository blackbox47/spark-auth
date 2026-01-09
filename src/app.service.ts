import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  getHealthStatus() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      service: 'spark-auth',
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development',
    };
  }
}
