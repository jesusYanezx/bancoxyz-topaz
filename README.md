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

| Variable | Descripción |
|---|---|
| `EXPO_PUBLIC_API_URL` | URL base de la API de BancoXYZ |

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

| Método | Endpoint | Descripción |
|---|---|---|
| POST | `/login` | Autenticación |
| GET | `/balance` | Saldo de la cuenta |
| POST | `/transfer` | Registro de transferencias |
| GET | `/transferlist` | Historial de transferencias |

Los endpoints protegidos utilizan `Authorization: Bearer <token>`. El token se almacena con `expo-secure-store` y se inyecta mediante un interceptor de Axios. Las respuestas 401 cierran la sesión automáticamente.

## Stack

Expo Router, Axios, TanStack Query, Zustand, Jest y React Native Testing Library.
