# LilitMusic

Angular 22 app, built with the esbuild-based `@angular/build:application` builder. The full Angular CLI is not installed: the npm scripts call `architect` (from `@angular-devkit/architect`) directly, which keeps `npm ci` small.

## Development server

Run `npm start` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Build

Run `npm run build` to build for production. The build artifacts will be stored in `dist/lilit-music/`. `npm run watch` rebuilds the development configuration on every change.

## Code scaffolding

The CLI is fetched on demand: `npm run ng -- generate component component-name`.
