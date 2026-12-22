# BancoXYZ

Aplicación bancaria móvil desarrollada con React Native, Expo y TypeScript bajo Clean Architecture. Permite autenticación, consulta de saldo, realización y programación de transferencias, y consulta del historial de movimientos.

## Requisitos

- Node.js 20 o superior
- npm
- Expo Go o un emulador Android / simulador iOS

## Variables de entorno

Crear un archivo `.env` a partir de `.env.example`:

```bash
cp .env.example .env
```

| Variable                   | Descripción                                                                                 |
| -------------------------- | ------------------------------------------------------------------------------------------- |
| `EXPO_PUBLIC_API_URL`      | URL base de la API de BancoXYZ                                                              |
| `EXPO_PUBLIC_USE_MOCK_API` | `true` para usar la API simulada. Se activa también cuando `EXPO_PUBLIC_API_URL` está vacía |

## Instalación

```bash
npm install
```

## Ejecución

```bash
npm start
npm run android
npm run ios
```

## Calidad

```bash
npm test
npm run lint
npm run typecheck
```

## Estructura

```text
src/
├── app/            Rutas de Expo Router
├── core/           Constantes, configuración y utilidades compartidas
├── data/           Cliente HTTP, DTO, mappers e implementación de repositorios
├── di/             Composición de dependencias
├── domain/         Entidades, contratos de repositorios, casos de uso y errores
└── presentation/   Pantallas, componentes, hooks, providers y estado global
```

## Integración con la API

| Método | Endpoint        | Descripción                 |
| ------ | --------------- | --------------------------- |
| POST   | `/login`        | Autenticación               |
| GET    | `/balance`      | Saldo de la cuenta          |
| POST   | `/transfer`     | Registro de transferencias  |
| GET    | `/transferlist` | Historial de transferencias |

Los endpoints protegidos utilizan `Authorization: Bearer <token>`. El token se almacena con `expo-secure-store` y se inyecta mediante un interceptor de Axios. Las respuestas 401 cierran la sesión automáticamente.

## API simulada

La documentación de la prueba no incluye una URL base, por lo que la aplicación incluye una API simulada con `axios-mock-adapter` en `src/data/mocks/`. Se conecta a la misma instancia de Axios que usa la aplicación, de modo que las peticiones recorren DTO, mappers, repositorios e interceptores igual que con la API real.

Usuarios de prueba (contraseña `Banco123*`):

| Correo                  | Escenario                                           |
| ----------------------- | --------------------------------------------------- |
| `jesus@bancoxyz.com`    | Saldo disponible e historial con transferencias     |
| `arturo@bancoxyz.com`   | Saldo en cero y sin transferencias                  |
| `expirada@bancoxyz.com` | Token rechazado con 401 en los endpoints protegidos |

Reglas de la simulación:

- `POST /login` responde 401 ante credenciales inválidas.
- `GET /balance`, `POST /transfer` y `GET /transferlist` responden 401 sin un Bearer token válido.
- `POST /transfer` responde 400 con `{ "status": "error" }` si el valor no es positivo, la moneda no coincide con la de la cuenta, el documento no tiene entre 5 y 15 dígitos, la fecha no tiene formato `YYYY-MM-DD` o es anterior a hoy, o el saldo es insuficiente.
- Las transferencias con fecha de hoy descuentan el saldo; las de fecha futura quedan programadas y aparecen en el historial.
- Los datos viven en memoria y se reinician al recargar la aplicación.

## Stack

Expo Router, Axios, TanStack Query, Zustand, Jest y React Native Testing Library.
