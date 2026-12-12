import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module.js';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });

  afterEach(async () => {
    await app.close();
  });
});

  it('/borrow-requests (POST) rejects unauthenticated requests', () => {
    return request(app.getHttpServer())
      .post('/borrow-requests')
      .send({ bookId: 1 })
      .expect(401);
  });

  it('/bookings (POST) rejects unauthenticated requests', () => {
    return request(app.getHttpServer())
      .post('/bookings')
      .send({ spaceId: 1, date: '2026-06-01', startTime: '10:00', endTime: '11:00' })
      .expect(401);
  });
