//ya finalizando el trabajo, me doy cuenta que mis imports no se ven del todo limpios, aunque quizas es idea mia.
//lo escribo porque capaz me olvido de consultar despues.

import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AppModule } from '../src/app.module';
import { Notebook } from '../src/notebooks/entities/notebook.entity';

describe('NotebooksController (e2e)', () => {
  let app: INestApplication;
  let repository: Repository<Notebook>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(getRepositoryToken(Notebook))
      .useValue({
        find: jest.fn().mockResolvedValue([
          { id: 1, title: 'Test Notebook', content: 'Test Content' }
        ]),
        create: jest.fn().mockReturnValue({ title: 'Nuevo', content: 'Contenido' }),
        save: jest.fn().mockResolvedValue({ id: 1, title: 'Nuevo', content: 'Contenido' }),
      })
      .compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/notebooks (GET) - debería devolver todos los notebooks', () => {
    return request(app.getHttpServer())
      .get('/notebooks')
      .expect(200)
      .expect([{ id: 1, title: 'Test Notebook', content: 'Test Content' }]);
  });

  it('/notebooks (POST) - debería crear un notebook', () => {
    return request(app.getHttpServer())
      .post('/notebooks')
      .send({ title: 'Nuevo', content: 'Contenido' })
      .expect(201)
      .expect({ id: 1, title: 'Nuevo', content: 'Contenido' });
  });

  afterAll(async () => {
    await app.close();
  });
});