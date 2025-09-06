// original
/*
import { Test, TestingModule } from '@nestjs/testing';
import { NotebooksController } from './notebooks.controller';
import { NotebooksService } from './notebooks.service';

describe('NotebooksController', () => {
  let controller: NotebooksController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NotebooksController],
      providers: [NotebooksService],
    }).compile();

    controller = module.get<NotebooksController>(NotebooksController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
*/

//mocking mio

import { Test, TestingModule } from '@nestjs/testing';
import { NotebooksController } from './notebooks.controller';
import { NotebooksService } from './notebooks.service';

describe('NotebooksController', () => {
  let controller: NotebooksController;
  let service: NotebooksService;

  // Mock total
  const mockNotebooksService = {
    findAll: jest.fn(),
    create: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NotebooksController],
      providers: [
        {
          provide: NotebooksService,
          // Reemplazo
          useValue: mockNotebooksService,
        },
      ],
    }).compile();

    controller = module.get<NotebooksController>(NotebooksController);
    service = module.get<NotebooksService>(NotebooksService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  // test unitario (buscando el 100% de coverage) findAll y create

  describe('findAll', () => {
  it('debería devolver todos los notebooks', async () => {
    const mockNotebooks = [
      { id: 1, title: 'Notebook 1', content: 'Contenido 1' },
      { id: 2, title: 'Notebook 2', content: 'Contenido 2' },
    ];
    
    mockNotebooksService.findAll.mockResolvedValue(mockNotebooks);
    
    const result = await controller.findAll();
    
    expect(service.findAll).toHaveBeenCalledTimes(1);
    expect(result).toEqual(mockNotebooks);
  });

  it('debería manejar errores y lanzar HttpException', async () => {
    mockNotebooksService.findAll.mockRejectedValue(new Error('Error de base de datos'));
    
    await expect(controller.findAll()).rejects.toThrow('Error retrieving notebooks');
  });
});

describe('create', () => {
  it('debería crear y devolver un notebook', async () => {
    const createDto = { title: 'Nuevo Notebook', content: 'Contenido nuevo' };
    const mockNotebook = { id: 1, ...createDto };
    
    mockNotebooksService.create.mockResolvedValue(mockNotebook);
    
    const result = await controller.create(createDto);
    
    expect(service.create).toHaveBeenCalledWith(createDto);
    expect(result).toEqual(mockNotebook);
  });

  it('debería manejar errores y lanzar HttpException', async () => {
    const createDto = { title: 'Test', content: 'Test' };
    
    mockNotebooksService.create.mockRejectedValue(new Error('Error de validación'));
    
    await expect(controller.create(createDto)).rejects.toThrow('Error creating notebook');
  });
});

});