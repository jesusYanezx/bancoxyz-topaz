# BancoXYZ

Aplicación bancaria móvil desarrollada con React Native, Expo (SDK 58) y TypeScript bajo Clean Architecture. Permite iniciar sesión, consultar el saldo, realizar y programar transferencias en pesos colombianos (COP) y consultar el historial con filtros.

La aplicación funciona sin backend: en desarrollo usa una API simulada que responde igual que la API documentada, así que se puede probar completa en local sin configurar nada más.

---

## Requisitos

| Herramienta | Versión / detalle |
| --- | --- |
| Node.js | `22.13` o superior, o `24.3` o superior (requerido por Expo SDK 58) |
| npm | El que trae Node. El proyecto usa `package-lock.json` |
| Expo Go | Versión compatible con **SDK 58**, en un teléfono físico, en el simulador de iOS o en el emulador de Android |
| Xcode (opcional) | Solo para usar el simulador de iOS en macOS |
| Android Studio (opcional) | Solo para usar el emulador de Android |

No hace falta compilar código nativo: todas las librerías del proyecto están incluidas en Expo Go.

---

## Puesta en marcha

```bash
git clone <url-del-repositorio>
cd bancoxyz
npm install
cp .env.example .env
npm start
```

Con el servidor de Expo corriendo:

- **Teléfono físico:** abre Expo Go y escanea el código QR de la terminal (en iOS, con la cámara). El teléfono y el computador deben estar en la misma red.
- **Emulador de Android:** presiona `a` en la terminal (el emulador debe estar abierto).
- **Simulador de iOS:** presiona `i` en la terminal.

También puedes abrir directamente cada plataforma:

```bash
npm run android
```

```bash
npm run ios
```

> La versión web (`npm run web`) **no está soportada**: el token de sesión se guarda con `expo-secure-store`, que no existe en web, por lo que no es posible iniciar sesión.

---

## Variables de entorno

El archivo `.env.example` ya trae la configuración para trabajar con la API simulada. Basta con copiarlo:

```bash
cp .env.example .env
```

| Variable | Valor por defecto | Descripción |
| --- | --- | --- |
| `EXPO_PUBLIC_API_URL` | vacío | URL base de la API real de BancoXYZ |
| `EXPO_PUBLIC_USE_MOCK_API` | `true` | `true` para usar la API simulada |

La API simulada se activa cuando `EXPO_PUBLIC_USE_MOCK_API` es `true` **o** cuando `EXPO_PUBLIC_API_URL` está vacía, y **solo en desarrollo**: en una build de producción no se incluye, por lo que hace falta definir `EXPO_PUBLIC_API_URL` con la URL de la API real.

Después de cambiar el `.env`, reinicia el servidor limpiando la caché para que se apliquen los valores:

```bash
npx expo start -c
```

---

## Usuarios de prueba

Todos usan la contraseña **`Banco123*`**.

| Correo | Escenario |
| --- | --- |
| `jesus@bancoxyz.com` | Jesús Gómez. Saldo de $ 4.850.000 COP y 7 transferencias en el historial |
| `arturo@bancoxyz.com` | Arturo Pérez. Saldo en cero y sin transferencias (estados vacíos) |
| `expirada@bancoxyz.com` | El login funciona, pero el token es rechazado con 401 en las demás peticiones (sesión expirada) |

Cualquier otra combinación de correo y contraseña responde 401 ("Correo o contraseña incorrectos").

---

## API simulada

Ubicada en `src/data/mocks/` y construida con `axios-mock-adapter`. Se conecta a la misma instancia de Axios que usa la aplicación, por lo que cada petición pasa por los interceptores, DTO, mappers y repositorios igual que con la API real.

Reglas:

- `POST /login` responde 401 ante credenciales inválidas.
- `GET /balance`, `POST /transfer` y `GET /transferlist` responden 401 sin un Bearer token válido.
- `POST /transfer` responde 400 con `{ "status": "error" }` si el valor no es positivo, la moneda no es COP, el documento no tiene entre 6 y 10 dígitos, la fecha no tiene formato `YYYY-MM-DD` o es anterior a hoy, o el saldo es insuficiente.
- Las transferencias con fecha de hoy descuentan el saldo. Las de fecha futura quedan programadas y aparecen en el historial.
- Cada respuesta tarda 700 ms.
- Los datos viven en memoria: **al recargar la app vuelven a su estado inicial** (saldo y transferencias).

---

## Idiomas

La interfaz está traducida al **español** (idioma base) y al **inglés** con `i18next` y `expo-localization`. Los textos están en `src/core/i18n/locales/`.

- El idioma se toma de la configuración del dispositivo: si el primer idioma soportado es inglés, la app se muestra en inglés. Cualquier otro idioma usa español.
- Para probar el inglés, cambia el idioma del dispositivo o simulador y reabre la app.
- Las fechas siguen el idioma ("24 dic 2026" / "Dec 24, 2026"). Los montos siempre usan el formato colombiano ($ 50.000,00), porque todas las operaciones son en COP.
- Los nombres de los destinatarios vienen de la API y no se traducen.

---

## Calidad

```bash
npm test
```

```bash
npm run lint
```

```bash
npm run typecheck
```

Las pruebas usan Jest (`jest-expo`) y React Native Testing Library. `jest.setup.ts` fija el idioma en español para que los resultados no dependan del idioma del equipo.

---

## Arquitectura

El proyecto sigue Clean Architecture: la capa de dominio no depende de React, Axios ni Expo, y la de presentación solo conoce los casos de uso.

```text
src/
├── app/            Rutas de Expo Router (archivos delgados que reexportan pantallas)
├── core/           Configuración, constantes, tema, utilidades e i18n
├── data/           Cliente HTTP, DTO, mappers, repositorios y API simulada
├── di/             Composición de dependencias (container)
├── domain/         Entidades, contratos de repositorios, casos de uso, validadores y errores
└── presentation/   Pantallas, componentes, hooks, formateadores, navegación y estado global
```

- Los validadores del dominio devuelven códigos de error (por ejemplo `documentRequired`) y la capa de presentación los traduce.
- El estado del servidor se maneja con TanStack Query. Después de una transferencia se invalidan el saldo y el historial para que Inicio e Historial se actualicen.
- El estado del cliente (sesión y borrador de transferencia) vive en Zustand.
- Cada componente tiene su carpeta con `index.tsx`, `props.ts` y `style.ts`, y usa los tokens de diseño de `src/core/constants/theme/`.

---

## Stack

Expo SDK 58, Expo Router, React Native, TypeScript, React Compiler, Axios, TanStack Query, Zustand, i18next, expo-localization, expo-secure-store, Jest y React Native Testing Library.
