# NestJS Microservices — Riders

A work-in-progress backend built with NestJS to explore a modular microservices architecture. An HTTP gateway communicates with independent services over RabbitMQ, with MongoDB-backed user and product data.

The project has a working foundation for service communication, authentication, health checks, and product creation. Search and media are currently service scaffolds, and the system is not yet a complete or production-ready application.

## Architecture

```mermaid
flowchart LR
    Client --> Gateway["API Gateway (HTTP)"]
    Gateway --> Auth["Clerk authentication"]
    Gateway <--> Broker["RabbitMQ"]
    Broker <--> Catalog["Catalog service"]
    Broker <--> Search["Search service"]
    Broker <--> Media["Media service"]
    Gateway --> UsersDB[("MongoDB: users")]
    Catalog --> ProductsDB[("MongoDB: catalog")]
```

Each service runs as a separate NestJS application. The gateway exposes HTTP endpoints and uses RabbitMQ request-response messaging to reach the services.

## What is implemented

- **API gateway:** HTTP entry point, a public health endpoint, and a product-creation route.
- **Authentication:** Clerk token verification and a global authentication guard, with a current-user endpoint.
- **Catalog:** RabbitMQ handlers for creating, listing, and fetching products; product records are stored in MongoDB.
- **Service health checks:** The gateway pings catalog, search, and media and reports their status.
- **Shared RPC utilities:** Common microservice validation and exception-to-HTTP error mapping.
- **Search and media:** Separate RabbitMQ-connected services with basic ping handlers; their core features are not implemented yet.

## Technology

- TypeScript and NestJS
- RabbitMQ for inter-service messaging
- MongoDB and Mongoose for persistence
- Clerk for authentication
- pnpm for package management

## Requirements

- Node.js
- pnpm
- A running RabbitMQ instance
- MongoDB connection strings for the gateway's user database and the catalog database
- Clerk publishable and secret keys

## Getting started

Install dependencies and create a local environment file:

```bash
pnpm install
cp .env.example .env
```

Set the values in `.env`. In addition to the variables in `.env.example`, provide `MONGO_URI_CATALOG`, which the catalog service uses. The gateway uses `MONGO_URI_USERS`. Set the Clerk keys and make sure RabbitMQ is reachable at `RABBITMQ_URL`.

Start each application in a separate terminal:

```bash
pnpm gateway
pnpm catalog
pnpm search-service
pnpm media
```

These service scripts build the shared RPC library before starting the corresponding NestJS application in watch mode. By default, the gateway listens on port `4000`; RabbitMQ queue names and connection settings can be changed through the environment variables in `.env`.

## Available HTTP endpoints

| Method | Path | Description | Access |
| --- | --- | --- | --- |
| `GET` | `/` | Gateway welcome response | Authenticated |
| `GET` | `/health` | Gateway and microservice health status | Public |
| `GET` | `/auth/me` | Returns the authenticated user context | Authenticated |
| `POST` | `/products` | Creates a product through the catalog service | Authenticated |

Product creation accepts `name`, `description`, and `price`; `status` (`DRAFT` or `ACTIVE`) and `imageUrl` are optional. The authenticated Clerk user ID is associated with the created product. Product listing and lookup exist as catalog message handlers but are not yet exposed as gateway HTTP endpoints.

## Build and tests

```bash
pnpm build
pnpm test
pnpm test:e2e
pnpm lint
```

This project is actively being developed. Deployment hardening, complete search and media functionality, and broader API coverage remain future work.

## 👤 Author

[**Prigeesh**](https://github.com/Sai-guru)

Arch Linux | TypeScript | NestJS | PostgreSQL

Always feel free to discuss...

