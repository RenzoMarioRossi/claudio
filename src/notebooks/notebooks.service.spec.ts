/* original
import { Test, TestingModule } from '@nestjs/testing';
import { NotebooksService } from './notebooks.service';

describe('NotebooksService', () => {
  let service: NotebooksService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [NotebooksService],
    }).compile();

    service = module.get<NotebooksService>(NotebooksService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
*/

//mocking mio

import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NotebooksService } from './notebooks.service';
import { Notebook } from './entities/notebook.entity';
import { CreateNotebookDto } from './dto/create-notebook.dto';

describe('NotebooksService', () => {
  let service: NotebooksService;
  let repository: Repository<Notebook>;

  // repo mockeado
  const mockRepository = {
    find: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        NotebooksService,
        {
          provide: getRepositoryToken(Notebook),
          useValue: mockRepository, 
          // reemplazo del repo real por el mock 
        },
      ],
    }).compile();

    service = module.get<NotebooksService>(NotebooksService);
    repository = module.get<Repository<Notebook>>(getRepositoryToken(Notebook));
  });

  // limpieza
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  
  //test unitario (buscando el 100% de coverage)

  describe('findAll', () => {
  it('debería devolver un arreglo de notebooks', async () => {
    const mockNotebooks = [
      { id: 1, title: 'Notebook de prueba 1', content: 'Contenido 1' },
      { id: 2, title: 'Notebook de prueba 2', content: 'Contenido 2' },
    ];
    
    mockRepository.find.mockResolvedValue(mockNotebooks);
    
    const result = await service.findAll();
    
    expect(mockRepository.find).toHaveBeenCalledTimes(1);
    expect(result).toEqual(mockNotebooks);
  });
});

describe('create', () => {
  it('debería crear y devolver un notebook', async () => {
    const createDto = { title: 'Nuevo Notebook', content: 'Nuevo Contenido' };
    const mockNotebook = { id: 1, ...createDto };
    
    mockRepository.create.mockReturnValue(mockNotebook);
    mockRepository.save.mockResolvedValue(mockNotebook);
    
    const result = await service.create(createDto);
    
    expect(mockRepository.create).toHaveBeenCalledWith(createDto);
    expect(mockRepository.save).toHaveBeenCalledWith(mockNotebook);
    expect(result).toEqual(mockNotebook);
  });
});

});