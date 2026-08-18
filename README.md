# Paló Santo

Juego educativo de simulación y gestión empresarial para Android, iOS y navegador.

**Tu historia, tu empresa.**

> Estado actual: **FASE 2 — UI base** completada. Dominio y motor de simulación se implementan en fases posteriores.

## Stack

| Capa | Tecnología |
|------|------------|
| Frontend | Angular, TypeScript, Ionic, SCSS |
| Móvil | Capacitor (Android / iOS) |
| Persistencia (MVP) | Local en dispositivo (abstracción lista para API) |
| Backend futuro | ASP.NET Core / C# / SQL Server (no implementado) |

## Requisitos

- Node.js 20+ (probado con 22)
- npm 10+
- Para Android: Android Studio, JDK 17+, `ANDROID_HOME`
- Para iOS: macOS con Xcode (no disponible en este entorno Windows)

## Instalación

```bash
cd palo-santo
npm install
```

## Desarrollo (navegador)

```bash
npm start
```

Abrí `http://localhost:4200`.

## Build

```bash
npm run build
```

La salida web queda en `www/` (directorio configurado para Capacitor).

## GitHub Pages

La app se publica automáticamente en GitHub Pages al hacer push a `main` o `master`.

- Workflow: `.github/workflows/deploy-github-pages.yml`
- Build: `npm run build:gh-pages` (usa `baseHref` `/palo-santo/`)
- URL pública: `https://<tu-usuario>.github.io/palo-santo/`

Para habilitar Pages en el repo: **Settings → Pages → Build and deployment → GitHub Actions**.

## Testing

```bash
# Watch mode (requires Chrome or set CHROME_BIN)
npm test

# CI / headless (uses EdgeHeadlessCI; set CHROME_BIN if needed)
# PowerShell example when Chrome is missing but Edge is installed:
# $env:CHROME_BIN = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
npm run test:ci
```

```bash
npm run lint
```

## Capacitor / Android

```bash
npm run build
npx cap sync android
npx cap open android
```

El proyecto nativo Android se genera con `npx cap add android` (ya ejecutado en FASE 1 si el entorno lo permitió).

## iOS

En macOS:

```bash
npm install @capacitor/ios --save-exact
npx cap add ios
npm run build
npx cap sync ios
npx cap open ios
```

## Arquitectura

Separación estricta de responsabilidades:

```
src/app/
  core/             # constantes, guards, utilidades transversales
  domain/           # modelos y reglas del juego (sin UI ni I/O)
  application/      # casos de uso y servicios de aplicación
  infrastructure/   # persistencia local / futuros repositorios HTTP
  features/         # pantallas Ionic (presentation)
  shared/           # componentes, pipes y directivas reutilizables
```

Principio clave: la UI no contiene reglas de negocio; la persistencia está desacoplada detrás de repositorios para poder reemplazar almacenamiento local por una API .NET sin tocar pantallas ni el motor de simulación.

Detalle: [docs/architecture.md](docs/architecture.md)

## Estructura del proyecto

```
src/
  app/
    core/constants/
    domain/{game,simulation,economy,decisions,events,businesses,achievements}/
    application/{services,use-cases}/
    infrastructure/{persistence,local-storage,repositories}/
    features/{home,new-game,business-selection,game,...}/
    shared/{components,directives,pipes}/
  assets/images/{businesses,backgrounds,events,achievements,ui}/
  theme/variables.scss
docs/
```

## Cómo agregar contenido (fases posteriores)

Las guías detalladas se completarán cuando exista el dominio:

- [docs/adding-business.md](docs/adding-business.md)
- [docs/adding-events.md](docs/adding-events.md)
- [docs/game-rules.md](docs/game-rules.md)
- [docs/persistence.md](docs/persistence.md)

## Idioma

- Código, tipos y nombres de archivos: **inglés**
- Textos visibles al usuario: **español** (argentino/neutro)

## Datos económicos

Todos los valores de simulación serán **ficticios y configurables** (datos de demostración). No se usan APIs externas ni datos reales de mercado en el MVP.

## Fases

1. Setup
2. UI base ← actual
3. Domain
4. Simulation engine
5. Persistence
6. Game UI
7. Gamification
8. Visual polish
9. Mobile packaging
10. Testing final
