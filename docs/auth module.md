## 1. Application startup

Before a request arrives, NestJS needs to construct the application and its dependencies.

### `main.ts`

This is the entry point, roughly comparable to starting Django’s ASGI/WSGI application.

It:

1. Creates the NestJS app using `AppModule`.
2. Installs `cookie-parser`, which makes incoming cookies available as `request.cookies`.
3. Reads `PORT` from configuration and starts listening.

### `app.module.ts`

This is the root module—similar to the central configuration that brings Django apps together.

It loads environment variables through `ConfigModule`, validates them with Joi, and imports `AuthModule`. For example, startup fails if `JWT_SECRET` is missing or shorter than 32 characters.

### `auth.module.ts`

This is the authentication module’s wiring. It tells NestJS:

- Which controller handles auth URLs.
- Which services and guards should be created.
- How to configure `JwtService`, including the secret and **eight-hour JWT expiry**.
- That request bodies should be validated using a global `ValidationPipe`.

NestJS uses **dependency injection**: for example, it creates `AuthService` and supplies it to `AuthController` through the controller’s constructor.

---

## 2. Login: request to response

With the current code, the payload needs a `trustPC` boolean:

```http
POST /auth/login
Content-Type: application/json

{
  "email": "client1@test.local",
  "password": "test1234",
  "trustPC": false
}
```

The pathway is:

```text
HTTP request
  → AuthController route
  → LoginDto validation
  → AuthService
  → PrismaService
  → PostgreSQL users table
  → bcrypt password comparison
  → signed JWT
  → HTTP response with session cookie
```

### Step A: Route and view

`auth.controller.ts` defines:

```typescript
@Controller('auth')
```

and a method decorated with:

```typescript
@Post('login')
```

Together, those map `POST /auth/login` to the controller’s `login()` method. Unlike Django, there isn’t a separate `urls.py`: the route is declared on the controller.

### Step B: Validate the payload

`login.dto.ts` is similar to a DRF serializer for the input.

It requires:

- `email`: a valid email string.
- `password`: a non-empty string.
- `trustPC`: a boolean.

The validation pipe uses these rules before the controller receives the data. Invalid input returns **400 Bad Request**. With `whitelist: true`, fields without validation decorators are stripped.

### Step C: Authenticate

The controller passes the validated data to `auth.service.ts`.

The service:

1. Looks up the user by email using Prisma.
2. Selects only their ID and password hash.
3. Uses `bcrypt.compare()` to compare the submitted password with the stored hash.
4. Returns **401 Unauthorized** if the email or password is wrong.
5. If valid, signs a JWT containing the user ID as `sub`.

The dummy hash is used when the email doesn’t exist, so the service still performs a bcrypt comparison instead of immediately returning. Both cases return the same error message.

### Step D: Read PostgreSQL

`prisma.service.ts` wraps the generated Prisma client. It plays a role similar to using Django’s ORM from your service or view.

The lookup is conceptually similar to:

```python
User.objects.filter(email=email).values("id", "password_hash").first()
```

The table and columns are defined in `schema.prisma`.

**Important: login does not change the database.** It reads the user record; it doesn’t update the password, create a session row, or write a login record.

### Step E: Return the cookie

The service returns the signed JWT to the controller. The controller places it in a cookie named `session` and returns:

```http
HTTP/1.1 200 OK
Set-Cookie: session=<signed-jwt>; HttpOnly; SameSite=Lax; ...
Content-Type: application/json

{"message":"Logged in"}
```

The JWT is **signed, not encrypted**. The browser stores it and sends it with subsequent requests. JavaScript cannot directly read an `HttpOnly` cookie.

`Secure` is enabled when `NODE_ENV=production`, meaning the browser sends the cookie only over HTTPS.

### Current `trustPC` caveat

The current controller sets the **cookie** lifetime to 30 days when `trustPC` is `true`. However, `auth.module.ts` still gives **every JWT an eight-hour expiry**. So the longer-lived cookie will contain an expired token after eight hours; it does not yet provide a 30-day login.

Also, `trustPC` is currently required by the DTO. The existing README examples and tests omit it and need updating to match the current code.

---

## 3. Subsequent authenticated requests

Suppose a future endpoint uses `@UseGuards(AuthGuard)`. The browser sends the cookie:

```text
GET /some-protected-route
Cookie: session=<signed-jwt>
```

### `auth.guard.ts`

This is comparable to an authentication/permission check before a Django view runs.

It:

1. Reads `request.cookies.session`.
2. Verifies the JWT signature and expiry.
3. Extracts the user ID from `sub`.
4. Queries the database for the current user’s `id` and `role`.
5. Attaches those values to `request.user`.

Missing, invalid or expired tokens—and deleted users—result in **401**. Database failures are allowed to surface as errors rather than being disguised as invalid credentials.

### `auth.types.ts`

This defines the TypeScript shape of that request user:

```typescript
{ id: number, role: UserRole }
```

It’s a type definition, not a database table or runtime authentication step.

### `admin.guard.ts`

This is comparable to an admin permission class. It first runs `AuthGuard`, then checks whether the **current database role** is `admin`.

- No valid login → **401**
- Logged in but not an admin → **403**
- Logged-in admin → the route may run

Checking the role in the database means a role change takes effect on the next guarded request; the role isn’t trusted solely from an old JWT.

---

## 4. Logout

```text
POST /auth/logout
  → AuthController.logout()
  → response expires the session cookie
  → HTTP 204
```

Logout does not change the database either. It tells the browser to remove the cookie.

Because the JWT is stateless, **a copied token is not revoked by logout**; it remains usable until it expires. Server-side revocation would require additional design and storage.

---

## 5. Where does a database *write* happen?

A real example already exists in `seed.ts`:

```text
npx prisma db seed
  → seed.ts builds test-user data
  → bcrypt hashes the password
  → prisma.user.upsert(...)
  → PostgreSQL inserts a user if the email does not exist
```

Its `update: {}` means existing users are left unchanged on reruns. This is separate from the login HTTP pathway.

## 6. Tests

- `auth.guard.spec.ts` tests authentication-guard edge cases.
- `admin.guard.spec.ts` tests admin permission checks.
- `auth.e2e-spec.ts` exercises HTTP routes and guards together using a **mocked Prisma service**, rather than writing to the real database.

The next planned step, `GET /me`, will be a good example of using `AuthGuard` on a real API route and returning the authenticated user’s profile.