# TP Entregable JEST - Unit Testing - Renzo Mario Rossi Brun

# Link GitHub:

https://github.com/RenzoMarioRossi/entregableJestRossi.git


- Tests unitarios del controlador (100% de cobertura)
- Tests de integración y e2e
- Tests unitarios del servicio
- Test de cobertura (100% del controlador)


## Tests Unitarios del Servicio (notebooks.service.spec.ts)

### Configuración del Mock
```typescript
const mockRepository = {
  find: jest.fn(),
  create: jest.fn(),
  save: jest.fn(),
};
```

### Tests Implementados
- **should be defined**: Verifica que el servicio se instancie correctamente
- **findAll - debería devolver un arreglo de notebooks**: Testea el método findAll()
- **create - debería crear y devolver un notebook**: Testea el método create()



## Tests Unitarios del Controlador (notebooks.controller.spec.ts)

### Configuración del Mock
```typescript
const mockNotebooksService = {
  findAll: jest.fn(),
  create: jest.fn(),
};
```

### Tests Implementados
- **should be defined**: Verifica que el controlador se instancie correctamente
- **findAll - debería devolver todos los notebooks**: Testea el endpoint GET /notebooks
- **findAll - debería manejar errores y lanzar HttpException**: Testea manejo de errores en GET
- **create - debería crear y devolver un notebook**: Testea el endpoint POST /notebooks
- **create - debería manejar errores y lanzar HttpException**: Testea manejo de errores en POST



## Tests de Integración (notebooks.e2e-spec.ts)

### Tests E2E Implementados
- **GET /notebooks - debería devolver todos los notebooks**: 
  - Hace request HTTP real al endpoint
  - Verifica status 200
  - Verifica respuesta JSON
  
- **POST /notebooks - debería crear un notebook**:
  - Envía JSON en el body
  - Verifica status 201
  - Verifica que se crea correctamente

### Configuración
- Usa `supertest` para requests HTTP reales
- Mockea solo el repositorio para evitar dependencia de base de datos
- Testea el flujo completo: HTTP → Controller → Service → Repository


## Resultados de Cobertura Final

```
--------------------------|---------|----------|---------|---------|-------------------
File                      | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s 
--------------------------|---------|----------|---------|---------|-------------------
notebooks.controller.ts   |     100 |      100 |     100 |     100 |                   
notebooks.service.ts      |     100 |      100 |     100 |     100 |                   
--------------------------|---------|----------|---------|---------|-------------------
```

### Tests Ejecutados
- **Tests Unitarios**: 9/9
- **Tests de Integración**: 3/3


## Comandos de Ejecución

### Tests Unitarios
```
npm run test
```

### Tests con Cobertura
```
npm run test:cov
```

### Tests de Integración
```
npm run test:e2e
```

### Tests en Modo Watch
```
npm run test:watch
```



Renzo Mario Rossi Brun