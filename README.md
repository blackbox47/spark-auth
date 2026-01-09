# Spark Auth - Authentication Microservice

A robust, production-ready authentication microservice built with **NestJS**, **Prisma**, and **PostgreSQL**.

## 🚀 Features

- ✅ User Registration with email & password
- ✅ Password hashing with bcrypt
- ✅ Role-based access control (OWNER, STAFF)
- ✅ Input validation with class-validator
- ✅ PostgreSQL database with Prisma ORM
- ✅ Type-safe API with TypeScript
- ✅ RESTful API architecture
- 🔜 JWT authentication (Phase 2)
- 🔜 Login endpoint (Phase 2)
- 🔜 Protected routes (Phase 2)

## 📁 Project Structure

```
src/
├── auth/                    # Authentication module
│   ├── dto/                 # Data Transfer Objects
│   ├── strategies/          # Passport strategies (JWT, Local)
│   ├── guards/              # Auth guards
│   └── decorators/          # Custom decorators
├── users/                   # User management module
│   └── dto/                 # User DTOs
├── prisma/                  # Database module
├── common/                  # Shared utilities
│   ├── filters/             # Exception filters
│   ├── interceptors/        # Response interceptors
│   ├── pipes/               # Custom pipes
│   └── constants/           # App constants
└── config/                  # Configuration module
```

## 🛠️ Tech Stack

- **Framework:** NestJS 11.x
- **Language:** TypeScript 5.7
- **Database:** PostgreSQL
- **ORM:** Prisma 5.x
- **Validation:** class-validator & class-transformer
- **Password Hashing:** bcrypt
- **Authentication:** Passport.js + JWT (coming in Phase 2)

## 📋 Prerequisites

- Node.js 20.x or higher
- PostgreSQL 12 or higher
- Yarn package manager

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd spark-auth
```

### 2. Install dependencies

```bash
yarn install
```

### 3. Set up environment variables

Copy `.env.example` to `.env` and update the values:

```bash
cp .env.example .env
```

Edit `.env`:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/spark_auth?schema=public"
PORT=3000
NODE_ENV=development
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=1d
```

### 4. Run database migrations

```bash
yarn prisma migrate dev
```

### 5. Generate Prisma Client

```bash
yarn prisma generate
```

## 🚀 Running the Application

### Development mode

```bash
yarn start:dev
```

The API will be available at `http://localhost:3000`

### Production mode

```bash
yarn build
yarn start:prod
```

## 📡 API Endpoints

### Health Check

```http
GET /health
```

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2026-01-09T15:30:00.000Z",
  "service": "spark-auth",
  "uptime": 123.456,
  "environment": "development"
}
```

### User Registration

```http
POST /auth/register
Content-Type: application/json
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123!",
  "role": "STAFF"
}
```

**Response (201 Created):**
```json
{
  "id": "uuid",
  "email": "user@example.com",
  "role": "STAFF",
  "createdAt": "2026-01-09T15:30:00.000Z",
  "updatedAt": "2026-01-09T15:30:00.000Z"
}
```

**Validation Rules:**
- Email must be valid
- Password minimum 8 characters
- Role must be either `OWNER` or `STAFF`

## 🧪 Testing

### Run unit tests

```bash
yarn test
```

### Run e2e tests

```bash
yarn test:e2e
```

### Test coverage

```bash
yarn test:cov
```

## 🗄️ Database Management

### View database in Prisma Studio

```bash
yarn prisma studio
```

### Create a new migration

```bash
yarn prisma migrate dev --name migration_name
```

### Reset database

```bash
yarn prisma migrate reset
```

## 📦 API Testing

### Using Postman

1. Import `Spark-Auth.postman_collection.json` into Postman
2. The collection includes all available endpoints
3. Base URL is set to `http://localhost:3000`

### Using REST Client (VS Code)

Open `api.http` and use the REST Client extension to test endpoints.

## 🔐 Security Features

- ✅ Password hashing with bcrypt (10 salt rounds)
- ✅ Input validation on all endpoints
- ✅ SQL injection prevention via Prisma
- ✅ Duplicate email prevention
- ✅ Password never returned in responses
- 🔜 JWT token authentication (Phase 2)
- 🔜 Rate limiting (Future)
- 🔜 CORS configuration (Future)

## 📝 Development Roadmap

### ✅ Phase 1: User Registration (Completed)
- User registration endpoint
- Password hashing
- Input validation
- Database integration

### 🔄 Phase 2: Login & JWT (In Progress)
- Login endpoint
- JWT token generation
- Passport strategies
- Protected routes
- Auth guards

### 🔜 Phase 3: Social Authentication
- Google OAuth
- GitHub OAuth
- Social login integration

### 🔜 Phase 4: Advanced Features
- Email verification
- Password reset
- Refresh tokens
- Role-based access control
- API documentation (Swagger)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## 📄 License

This project is [UNLICENSED](LICENSE).

## 👨‍💻 Author

**Your Name**

- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

## 🙏 Acknowledgments

- [NestJS](https://nestjs.com/) - Progressive Node.js framework
- [Prisma](https://www.prisma.io/) - Next-generation ORM
- [PostgreSQL](https://www.postgresql.org/) - Powerful, open source database

---

**Made with ❤️ using NestJS**

# e2e tests
$ yarn run test:e2e

# test coverage
$ yarn run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ yarn install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
