## Getting started

### Prerequisites
- Node.js
- Docker Desktop

### 1. Start the database
```bash
docker compose up -d
```

### 2. Start the backend
```bash
cd backend
cp .env.example .env
npm install
npm run start:dev
```
The API runs on http://localhost:3000



# My Library

A web application to manage a personal book collection: add books, track your reading status, and see reading statistics.

![Book list](screenshots/screen1.png)

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | Angular (SPA), ag-grid, Highcharts |
| Front/back glue | OpenAPI (Swagger), generated TypeScript client |
| Backend | Node.js, NestJS |
| ORM | TypeORM |
| Database | PostgreSQL (Docker) |

## Documentation

- [Functional description](doc/01-functional-description.md)
- [Ubiquitous language](doc/02-ubiquitous-language.md)
- [Domain model (UML)](doc/03-domain-model.md)

## Project structure

```
my-library/
├── frontend/      Angular application
├── backend/       NestJS REST API
├── doc/           Design documents
└── screenshots/   Sketches and screenshots
```

## Getting started

_Coming soon._

## Demo

_Coming soon (3 min video)._

## References

- Gamma, Helm, Johnson, Vlissides — *Design Patterns: Elements of Reusable Object-Oriented Software*
- Eric Evans — *Domain-Driven Design: Tackling Complexity in the Heart of Software*