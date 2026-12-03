# Webtexno Mini CRM

Korxona xodimlari, mijozlari va topshiriqlarini yagona yopiq veb-platformada boshqarish tizimi. Webtexno X/K amaliy sinov loyihasi (TZ v2).

- **Backend:** NestJS (modulli monolit) + Prisma + PostgreSQL
- **Frontend:** React + Vite (modulli arxitektura), alohida SPA
- **Ishga tushirish:** `cp .env.example .env && docker compose up --build`

## Mundarija

- [1. Imkoniyatlar](#1-imkoniyatlar)
- [2. Texnologiyalar steki](#2-texnologiyalar-steki)
- [3. Arxitektura](#3-arxitektura)
- [4. Ishga tushirish](#4-ishga-tushirish)
- [5. Ma'lumotlar bazasi va Prisma](#5-malumotlar-bazasi-va-prisma)
- [6. API](#6-api)
- [7. Rollar va biznes qoidalar](#7-rollar-va-biznes-qoidalar)
- [8. Testlar](#8-testlar)
- [9. Kod sifati](#9-kod-sifati)
- [10. Git jarayoni](#10-git-jarayoni)
- [11. Qabul qilingan qarorlar](#11-qabul-qilingan-qarorlar)
- [12. Muammolarni hal qilish](#12-muammolarni-hal-qilish)

## 1. Imkoniyatlar

- **Foydalanuvchilar** (faqat Admin): yaratish, tahrirlash, rol berish, faolsizlantirish, vaqtinchalik parolni tiklash.
- **Mijozlar:** yaratish, tahrirlash, qidiruv (ism, telefon, email, kompaniya), saralash, pagination, soft delete va tiklash.
- **Topshiriqlar:** jadval va Kanban ko'rinishi, holat o'zgartirish (ruxsat etilgan o'tishlar bo'yicha), xodimga biriktirish, filtr va qidiruv, muddati o'tganlar (Overdue) belgisi, holat tarixi.
- **Izohlar:** topshiriq panelida yaratish, tahrirlash, o'chirish.
- **Dashboard:** rolga mos ko'rsatkichlar, holat diagrammasi, oxirgi va muddati o'tgan topshiriqlar.
- **Rollar:** `ADMIN`, `MANAGER`, `EMPLOYEE`. Ruxsatlar backendda tekshiriladi, frontend faqat mos interfeysni ko'rsatadi.
- Ochiq ro'yxatdan o'tish **yo'q**: foydalanuvchilarni faqat Admin yaratadi.

## 2. Texnologiyalar steki

### Backend

| Qatlam | Texnologiya |
| --- | --- |
| Runtime va til | Node.js 22 LTS, TypeScript (ESM) |
| Framework | NestJS (modulli monolit) |
| ORM | Prisma |
| Ma'lumotlar bazasi | PostgreSQL 16 |
| Autentifikatsiya | JWT (access + refresh), `@nestjs/jwt`, Passport |
| Parollar | argon2 (hash) |
| Validatsiya | `class-validator`, `class-transformer` (`ValidationPipe`: `whitelist`, `forbidNonWhitelisted`, `transform`) |
| Xavfsizlik | helmet, CORS, `@nestjs/throttler` (rate limit) |
| API hujjati | `@nestjs/swagger` (`/api/docs`) |
| Testlar | Vitest (unit va e2e), supertest |
| Kod sifati | oxlint, Prettier |
| Paket menejeri | pnpm |

### Frontend

| Qatlam | Texnologiya |
| --- | --- |
| Framework | React 18, TypeScript, Vite |
| Routing | React Router 7 |
| Server holati | TanStack Query, Axios |
| URL holati | nuqs (filtr, qidiruv, pagination URL da saqlanadi) |
| Jadval | TanStack Table |
| Formalar | React Hook Form, Zod (`@hookform/resolvers`) |
| UI | Tailwind CSS, shadcn/ui (Radix UI), lucide-react |
| Diagrammalar | Recharts |
| Kanban (drag and drop) | `@dnd-kit/core` |
| Testlar | Vitest, Testing Library |
| Kod sifati | ESLint, Prettier, Husky, lint-staged, commitlint |
| Paket menejeri | pnpm |

### Infratuzilma

| | |
| --- | --- |
| Konteynerlar | Docker, Docker Compose |
| Frontend serveri | nginx (statik fayllar + `/api/` ni backendga proxy qiladi) |
| Versiya nazorati | Git, GitLab (Merge Request orqali) |

## 3. Arxitektura

### Umumiy sxema

```mermaid
flowchart LR
  Browser["Brauzer"] -->|":3000"| Nginx["frontend (nginx)<br/>React SPA"]
  Nginx -->|"/api/* proxy"| API["backend (NestJS)<br/>:8000"]
  Browser -.->|"Swagger: :8000/api/docs"| API
  API -->|"Prisma"| DB[("PostgreSQL 16<br/>:5432")]
```

Brauzer frontendga va API ga bitta origin (`:3000`) orqali murojaat qiladi, shuning uchun productionga yaqin muhitda CORS muammosi bo'lmaydi.

### Repozitoriy tuzilmasi

```
crm/
├─ backend/                  # NestJS API
├─ frontend/                 # React SPA
├─ docker-compose.yml        # postgres + backend + frontend
├─ .env.example              # docker compose uchun muhit o'zgaruvchilari
├─ .gitignore
└─ README.md
```

Bitta Git repozitoriy (monorepo), `.git` faqat ildizda.

### Backend: modulli monolit

Bitta deploy qilinadigan ilova, ichida mustaqil biznes modullari. Har modul o'z controller, service va DTO larini o'zi boshqaradi.

```
backend/
├─ prisma/
│  ├─ schema.prisma          # ma'lumotlar modeli
│  ├─ migrations/            # migratsiyalar (Git ga yuklanadi)
│  └─ seed.ts                # birinchi Admin
├─ prisma.config.ts
├─ src/
│  ├─ main.ts                # ValidationPipe, CORS, helmet, Swagger, port
│  ├─ app.module.ts
│  ├─ common/                # umumiy guards, decorators
│  │  ├─ guards/             # jwt-auth.guard, roles.guard
│  │  └─ decorators/         # @Roles(...)
│  ├─ database/              # PrismaService
│  ├─ generated/prisma/      # Prisma Client (prisma generate yaratadi)
│  └─ modules/
│     ├─ auth/               # login, refresh, logout, me, change-password
│     ├─ users/              # foydalanuvchilar (Admin)
│     ├─ clients/            # mijozlar
│     ├─ tasks/              # topshiriqlar, holat, biriktirish, tarix
│     ├─ comments/           # topshiriq izohlari
│     └─ dashboard/          # rolga mos statistika
├─ test/                     # e2e testlar
├─ Dockerfile
└─ package.json
```

Har modul ichida:

```
modules/clients/
├─ clients.module.ts
├─ clients.controller.ts     # HTTP: route, guard, DTO
├─ clients.service.ts        # biznes qoidalar va Prisma so'rovlari
├─ dto/                      # create / update / query DTO (class-validator)
└─ entities/                 # modulga xos turlar
```

Qoidalar:

- **Controller** faqat HTTP bilan ishlaydi (route, guard, DTO, javob). Biznes qoidasi **service** da.
- **Ruxsat ikki bosqichli:** `JwtAuthGuard` + `RolesGuard` (rol) va service darajasida egalik filtri (`where` sharti). Resurs boshqaga tegishli bo'lsa `404` qaytadi (mavjudligi oshkor bo'lmaydi), rol yetarli bo'lmasa `403`.
- **Soft delete:** mijozlar, topshiriqlar va izohlar `deletedAt` bilan "o'chiriladi", barcha oddiy so'rovlar `deletedAt: null` bilan filtrlanadi. Foydalanuvchi o'chirilmaydi, faqat `isActive = false` qilinadi.
- **Tranzaksiya:** bir nechta jadvalga yoziladigan amallar (masalan, topshiriq holati va `task_activity`) `prisma.$transaction` ichida bajariladi.
- Umumiy kod `common/` da, modullar bir-birining ichki fayllarini import qilmaydi.

### Frontend: modulli arxitektura

Kod biznes modullari bo'yicha guruhlangan. Har modul o'z sahifalari, komponentlari, hooklari va turlariga ega.

```
frontend/
├─ src/
│  ├─ app/
│  │  ├─ providers/          # QueryProvider, NuqsProvider, TooltipProvider
│  │  └─ router/             # marshrutlar, ProtectedRoute
│  ├─ modules/
│  │  ├─ auth/ users/ clients/ tasks/ comments/ dashboard/
│  │  │   ├─ components/     # modulga xos komponentlar
│  │  │   ├─ hooks/          # TanStack Query hooklari (useGet..., useCreate...)
│  │  │   ├─ pages/          # marshrut sahifalari
│  │  │   ├─ types/dto/      # backend DTO turlari
│  │  │   ├─ schemas/        # Zod sxemalari (formalar)
│  │  │   ├─ utils/          # mapper va yordamchilar
│  │  │   ├─ constants/
│  │  │   └─ index.ts        # modulning ochiq API si (barrel)
│  ├─ shared/
│  │  ├─ components/
│  │  │  ├─ ui/              # shadcn/ui komponentlari
│  │  │  └─ custom/          # Table, Pagination, Dropdown, ConfirmDialog, ...
│  │  ├─ layouts/            # MainLayout, PagesLayout, DetailLayout
│  │  ├─ lib/api/            # Axios klient, useGet / useCreate / useUpdatePatch / useDelete
│  │  ├─ constants/          # URLS, QUERY_KEYS, ROUTES
│  │  ├─ hooks/  utils/  types/
│  ├─ index.css
│  └─ main.tsx
├─ Dockerfile                # build + nginx
├─ nginx.conf
├─ components.json           # shadcn sozlamalari
└─ package.json
```

Qoidalar:

- **Yo'nalish:** `pages → components → hooks → API klient`. Komponent `axios` ni to'g'ridan-to'g'ri chaqirmaydi.
- **Modul chegarasi:** boshqa modul faqat `index.ts` orqali import qiladi (`@/modules/clients`), ichki yo'l orqali emas.
- **`shared` modullarni bilmaydi:** `shared/` hech qachon `modules/` dan import qilmaydi.
- **Server holati TanStack Query da.** Mutatsiyadan keyin tegishli kesh `invalidateQueries` bilan yangilanadi.
- **URL = filtr holati:** qidiruv, saralash, pagination va ko'rinish (`view=kanban`) `nuqs` orqali URL da turadi, shuning uchun sahifani yangilash yoki havolani ulashish holatni saqlaydi.
- **Sahifa yupqa:** jadval ustunlari, forma va dialoglar alohida komponentlarda (`ClientsTable`, `ClientModal`, ...). Sahifa ularni `PagesLayout` ichida yig'adi.
- **Dizayn tokenlari:** Tailwind sinflari komponent yonidagi `*.tokens.ts` fayllarida saqlanadi.
- **Interfeys tili:** o'zbek (lotin), sana va vaqt `Asia/Tashkent` bo'yicha.

## 4. Ishga tushirish

### Talablar

- [Docker](https://www.docker.com/) va Docker Compose
- [Node.js](https://nodejs.org/) 22 LTS (lokal ishlash uchun)
- pnpm: `corepack enable` (Node bilan birga keladi)
- Git

### Portlar

| Xizmat | Port | Manzil |
| --- | --- | --- |
| frontend (nginx) | 3000 | http://localhost:3000 |
| backend (NestJS) | 8000 | http://localhost:8000/api/v1 |
| Swagger | 8000 | http://localhost:8000/api/docs (http://localhost:3000/api/docs ham ishlaydi) |
| PostgreSQL | 5432 | `localhost:5432` |

### 4.1. Hammasi Docker da (tavsiya etiladi)

```bash
cp .env.example .env
docker compose up --build
```

Backend konteyneri ishga tushganda migratsiyalarni qo'llaydi (`prisma migrate deploy`). Birinchi Admin foydalanuvchini bir marta yarating:

```bash
docker compose exec backend pnpm prisma db seed
```

Admin `.env` dagi `ADMIN_EMAIL` va `ADMIN_PASSWORD` bilan yaratiladi. Shundan keyin http://localhost:3000 da shu hisob bilan kiring va parolni almashtiring.

Foydali buyruqlar:

```bash
docker compose up -d                      # fonda ishga tushirish
docker compose logs -f backend            # loglarni kuzatish
docker compose ps                         # holat va healthcheck
docker compose up --build backend         # faqat backendni qayta yig'ish
docker compose down                       # to'xtatish (baza saqlanadi)
docker compose down -v                    # to'xtatish va bazani TO'LIQ o'chirish
```

### 4.2. Faqat baza Docker da, ilovalar lokalda (ishlab chiqish uchun)

Eng qulay rejim: kod o'zgarganda backend va frontend avtomatik qayta yuklanadi.

**1) Bazani ishga tushirish** (ildizdan):

```bash
cp .env.example .env
docker compose up -d postgres
```

**2) Backend** (alohida terminal):

```bash
cd backend
cp .env.example .env            # DATABASE_URL da host: localhost
pnpm install
pnpm prisma generate            # Prisma Client yaratish
pnpm prisma migrate dev         # migratsiyalarni qo'llash
pnpm prisma db seed             # birinchi Admin
pnpm start:dev                  # http://localhost:8000
```

**3) Frontend** (alohida terminal):

```bash
cd frontend
cp .env.example .env
pnpm install
pnpm dev                        # Vite dev server (odatda http://localhost:5173)
```

Dev rejimida frontend `/api` so'rovlarini backendga Vite proxy orqali yuboradi (`vite.config.ts`):

```ts
server: {
  proxy: { "/api": { target: "http://localhost:8000", changeOrigin: true } },
},
```

### 4.3. Har bir xizmatni alohida Docker da

```bash
# faqat baza
docker compose up -d postgres

# baza + backend
docker compose up --build postgres backend

# frontend alohida (backend bo'lmasa API so'rovlari 502 qaytaradi: bu normal)
docker build -t crm-frontend ./frontend
docker run --rm -p 3000:80 crm-frontend

# backend alohida image
docker build -t crm-backend ./backend
```

### Muhit o'zgaruvchilari

Uchta alohida `.env` fayli bor. Hammasi `.env.example` dan nusxalanadi va **Git ga yuklanmaydi**.

| Fayl | Kim o'qiydi | Vazifa |
| --- | --- | --- |
| `./.env` | `docker compose` | Docker muhiti: baza, JWT, Admin, frontend manzili |
| `backend/.env` | `pnpm start:dev` (Docker'siz) | Lokal backend (`DATABASE_URL` da `localhost`) |
| `frontend/.env` | `pnpm dev` (Docker'siz) | Lokal frontend |

**`./.env`** (Docker):

```env
POSTGRES_USER=crm_user
POSTGRES_PASSWORD=change_me
POSTGRES_DB=crm_db
FRONTEND_URL=http://localhost:3000
VITE_API_URL=/api/v1
JWT_ACCESS_SECRET=change_me_access_secret
JWT_REFRESH_SECRET=change_me_refresh_secret
JWT_ACCESS_TTL=15m
JWT_REFRESH_TTL=7d
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=change_me_strong
```

**`backend/.env`** (lokal):

```env
PORT=8000
DATABASE_URL="postgresql://crm_user:change_me@localhost:5432/crm_db?schema=public"
FRONTEND_URL=http://localhost:5173
JWT_ACCESS_SECRET=change_me_access_secret
JWT_REFRESH_SECRET=change_me_refresh_secret
JWT_ACCESS_TTL=15m
JWT_REFRESH_TTL=7d
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=change_me_strong
```

**`frontend/.env`** (lokal):

```env
VITE_API_URL=/api/v1
```

Muhim:

- Docker ichida baza hosti `postgres`, lokalda `localhost`. Shuning uchun `DATABASE_URL` ikki joyda har xil. Docker uchun uni `docker-compose.yml` o'zi `POSTGRES_*` dan yig'adi.
- `backend/.env` dagi `DATABASE_URL` ning login, parol va baza nomi ildizdagi `./.env` bilan bir xil bo'lishi shart.
- JWT secretlarini productionda uzun tasodifiy qiymatlarga almashtiring.
- `VITE_*` qiymatlari build vaqtida kodga joylanadi: ularni o'zgartirgach frontendni qayta yig'ing (`docker compose up --build frontend`).

## 5. Ma'lumotlar bazasi va Prisma

Sxema: [`backend/prisma/schema.prisma`](backend/prisma/schema.prisma). Barcha jadvallarda `id` UUID, vaqtlar UTC (`timestamptz`), `due_date` esa sana (`@db.Date`, hisob-kitob `Asia/Tashkent` bo'yicha). Maydon nomlari Prisma da camelCase, bazada `@map` orqali snake_case.

**Modellar:**

| Model | Asosiy maydonlar |
| --- | --- |
| `User` | email (unique), passwordHash, firstName, lastName, phone, role, isActive, mustChangePassword, tokenVersion |
| `Client` | fullName, companyName, phone, email, address, description, **ownerId**, createdById, deletedAt |
| `Task` | title, description, clientId, assignedToId, createdById, status, priority, dueDate, completedAt, deletedAt |
| `TaskActivity` | taskId, actorId, fromStatus, toStatus (holat tarixi) |
| Izohlar | taskId, userId, content, deletedAt |
| Refresh tokenlar | userId, tokenHash, expiresAt, revokedAt |

**Enumlar:** `Role` (`ADMIN`, `MANAGER`, `EMPLOYEE`), `TaskStatus` (`NEW`, `IN_PROGRESS`, `COMPLETED`, `CANCELLED`), `TaskPriority` (`LOW`, `MEDIUM`, `HIGH`, `URGENT`).

**Egalik:** mijozning egasi `Client.ownerId`. Manager faqat o'z mijozlarini va ularning topshiriqlarini ko'radi. Admin mijozni boshqa menejerga ko'chirsa (`ownerId` o'zgaradi), topshiriqlar ham u bilan birga o'tadi.

### Prisma buyruqlari

Hammasi `backend/` papkasidan ishga tushiriladi:

| Buyruq | Vazifa |
| --- | --- |
| `pnpm prisma generate` | Prisma Client ni yaratish (`src/generated/prisma`). `pnpm install` dan keyin va sxema o'zgarganda |
| `pnpm prisma migrate dev --name <nom>` | Sxema o'zgarishidan yangi migratsiya yaratish va qo'llash (faqat ishlab chiqishda) |
| `pnpm prisma migrate deploy` | Mavjud migratsiyalarni qo'llash (Docker va production) |
| `pnpm prisma migrate reset` | Bazani tozalab, migratsiyalar va seed ni qayta qo'llash (**barcha ma'lumot o'chadi**) |
| `pnpm prisma db seed` | Birinchi Admin ni yaratish (`ADMIN_EMAIL`, `ADMIN_PASSWORD`) |
| `pnpm prisma studio` | Bazani brauzerda ko'rish (http://localhost:5555) |

Migratsiya fayllari (`prisma/migrations`) Git ga yuklanadi, `src/generated` esa generatsiya qilinadigan papka bo'lgani uchun yuklanmaydi.

### Bazani tozalab qayta boshlash

Docker bazasi:

```bash
docker compose down -v          # volume ni o'chiradi
docker compose up -d postgres
cd backend && pnpm prisma migrate deploy && pnpm prisma db seed
```

## 6. API

- Asosiy yo'l: `/api/v1`
- Swagger (interaktiv hujjat): `/api/docs`. Har endpoint, so'rov va javob sxemasi shu yerda, **API ning asosiy manbasi Swagger**.
- Autentifikatsiya: `Authorization: Bearer <accessToken>`.
- Ro'yxat endpointlari pagination bilan:

```json
{ "items": [], "total": 0, "limit": 20, "offset": 0, "totalPages": 0 }
```

`limit` (1–100, default 20) va `offset` (default 0) query parametrlari bilan boshqariladi.

- Xatolar NestJS standart formatida: `{ "statusCode": 400, "message": "...", "error": "Bad Request" }` (validatsiya xatolarida `message` massiv).

| Bo'lim | Endpointlar |
| --- | --- |
| **Auth** | `POST /auth/login`, `POST /auth/refresh`, `POST /auth/logout`, `GET /auth/me`, `POST /auth/change-password` |
| **Users** (Admin) | `GET /users`, `POST /users`, `GET\|PATCH /users/:id`, `PATCH /users/:id/activate`, `PATCH /users/:id/deactivate`, `POST /users/:id/reset-password`, `GET /users/assignable` (Admin, Manager) |
| **Clients** | `GET\|POST /clients`, `GET\|PATCH\|DELETE /clients/:id`, `POST /clients/:id/restore` (Admin) |
| **Tasks** | `GET\|POST /tasks`, `GET\|PATCH\|DELETE /tasks/:id`, `PATCH /tasks/:id/status`, `PATCH /tasks/:id/assign`, `GET /tasks/:id/activity` |
| **Comments** | `GET\|POST /tasks/:id/comments`, `PATCH\|DELETE /comments/:id` (tanasi: `{ "content": "..." }`) |
| **Dashboard** | `GET /dashboard/summary`, `GET /dashboard/tasks?type=recent\|overdue` |

Qidiruv, filtr va saralash: `q`, `sort`, `order`; topshiriqlarda qo'shimcha `status`, `priority`, `assignedToId`, `clientId`, `dueDateFrom`, `dueDateTo`, `overdue`.

## 7. Rollar va biznes qoidalar

### Ruxsatlar

| Amal | Admin | Manager | Employee |
| --- | --- | --- | --- |
| Foydalanuvchilarni boshqarish | Ha | Yo'q | Yo'q |
| Biriktirish uchun xodimlar ro'yxati | Ha | Ha | Yo'q |
| Mijozlar | Hammasi | Faqat o'zining (`ownerId`) | Yo'q (topshiriqda faqat ism, kompaniya, telefon) |
| Topshiriqni ko'rish | Hammasi | O'z mijozlariniki | Faqat o'ziga biriktirilgan |
| Topshiriq yaratish, tahrirlash, o'chirish, biriktirish | Ha | O'z mijozlari doirasida | Yo'q |
| Holat o'zgartirish | Ha | O'z doirasida | Faqat o'ziga biriktirilgan, cheklangan o'tishlar |
| Izoh yozish | Ha | O'z doirasidagi topshiriqlarda | Biriktirilgan topshiriqlarda |
| Izohni tahrirlash | Faqat muallif | Faqat muallif | Faqat muallif |
| Izohni o'chirish | Har qanday izoh (moderatsiya) | Faqat muallif | Faqat muallif |
| Dashboard | Umumiy | O'z statistikasi | O'z topshiriqlari |

Admin o'zini faolsizlantira olmaydi va o'z rolini o'zgartira olmaydi.

### Holat o'tishlari

Ruxsat etilmagan o'tishga `409 Conflict`, rol uchun cheklangan o'tishga `403` qaytadi.

| Joriy holat | Mumkin bo'lgan keyingi holat | Employee |
| --- | --- | --- |
| `NEW` | `IN_PROGRESS`, `CANCELLED` | faqat `IN_PROGRESS` |
| `IN_PROGRESS` | `COMPLETED`, `NEW`, `CANCELLED` | faqat `COMPLETED` |
| `COMPLETED` | `IN_PROGRESS` (qayta ochish) | yo'q |
| `CANCELLED` | `NEW` (qayta tiklash) | yo'q |

Har o'zgarish `task_activity` ga yoziladi. `COMPLETED` ga o'tganda `completedAt` to'ldiriladi, qaytarilsa tozalanadi.

### Boshqa qoidalar

- **Overdue:** `dueDate` bugundan (`Asia/Tashkent`) oldin va holat `NEW` yoki `IN_PROGRESS` bo'lsa. `COMPLETED` va `CANCELLED` hech qachon overdue emas. Bu alohida status emas, hisoblanadigan `isOverdue` belgisi.
- **Mijoz o'chirilganda** (`deletedAt`) mavjud topshiriqlari saqlanadi, lekin unga yangi topshiriq biriktirib bo'lmaydi. Admin mijozni tiklay oladi.
- **Ijrochi** faqat faol `EMPLOYEE` bo'lishi mumkin. Faolsizlantirilgan xodimning topshiriqlari unga biriktirilgan holda qoladi va "Ijrochi faolsiz" belgisi bilan ko'rsatiladi.
- **Muddat** o'tmishdagi sana bo'lishi mumkin emas (yaratishda); muddat ixtiyoriy.
- **Topshiriq o'chirilsa**, uning izohlari ham ko'rinmaydigan bo'ladi.

### Xavfsizlik

- Parollar argon2 bilan hashlanadi, javob va logda qaytarilmaydi.
- Admin yaratgan foydalanuvchi vaqtinchalik parol bilan kiradi va parolni almashtirishi shart (`mustChangePassword`).
- Faolsizlantirilgan foydalanuvchi kira olmaydi; roli yoki paroli o'zgargan foydalanuvchining eski tokenlari `tokenVersion` orqali bekor bo'ladi.
- `ValidationPipe` (`whitelist` + `forbidNonWhitelisted`) DTO da yo'q maydonlarni rad etadi (mass-assignment himoyasi).
- Login va token yangilash endpointlari rate limit bilan cheklangan.
- `.env` Git ga yuklanmaydi, sirlar kodda saqlanmaydi.

## 8. Testlar

Backend (Vitest, alohida test bazasida):

```bash
cd backend
pnpm test            # unit testlar
pnpm test:e2e        # e2e testlar (supertest)
```

Frontend (Vitest + Testing Library):

```bash
cd frontend
pnpm test
```

Asosiy sinov senariylari:

- **Auth:** muvaffaqiyatli login, noto'g'ri parol, faolsiz foydalanuvchi kira olmasligi, refresh tokenlar, ro'yxatdan o'tish endpointi mavjud emasligi.
- **Rollar:** Employee `/users` va `/clients` ga kira olmasligi (`403`); Manager boshqa menejerning mijozi va topshirig'ini ko'ra olmasligi (`404`); Employee faqat o'z topshirig'ini ko'rishi.
- **CRUD:** mijoz va topshiriq yaratish, o'qish, tahrirlash, soft delete.
- **Biznes:** o'chirilgan mijozga topshiriq biriktirib bo'lmasligi; ruxsat etilmagan holat o'tishi `409`; overdue hisoblash.
- **Izohlar:** faqat muallif tahrirlaydi, Admin istalgan izohni o'chira oladi.

## 9. Kod sifati

| Papka | Linter | Formatter | Tur tekshiruvi |
| --- | --- | --- | --- |
| `backend/` | oxlint | Prettier | `tsc` (`pnpm build`) |
| `frontend/` | ESLint (`typescript-eslint`, `react-hooks`, `import`) | Prettier | `pnpm typecheck` |

Frontend skriptlari:

```bash
pnpm lint            # ESLint
pnpm lint:fix        # avtomatik tuzatish
pnpm format          # Prettier bilan formatlash
pnpm format:check    # faqat tekshirish
pnpm typecheck       # tsc --noEmit
pnpm build           # production build
```

Backend skriptlari:

```bash
pnpm lint
pnpm format
pnpm build
pnpm start:dev       # kuzatuv rejimi
pnpm start:prod      # build qilingan ilovani ishga tushirish
```

Umumiy format qoidalari (ikkala papkada bir xil `.prettierrc`): 2 bo'shliq, nuqtali vergul, qo'sh tirnoq, `trailingComma: "all"`, `printWidth: 80`, `LF`.

## 10. Git jarayoni

### Branchlar

| Branch | Vazifa |
| --- | --- |
| `main` | Barqaror, ishlaydigan versiya. Release `v1.0.0` tegi bilan belgilanadi |
| `develop` | Integratsiya branchi: tayyor feature'lar shu yerga birlashadi |
| `feature/*` | Yangi imkoniyat, har modul uchun alohida |
| `fix/*` | Xatoni tuzatish |
| `chore/*`, `docs/*` | Sozlamalar, hujjatlar |

Nomlash: `<tur>/<qisqa-tavsif>` (kichik harf, defis bilan):

```
feature/auth
feature/clients
feature/tasks-kanban
fix/comment-payload
chore/docker-setup
docs/readme
```

Ish tartibi:

1. `develop` dan yangi branch oching: `git switch develop && git switch -c feature/clients`
2. Kichik, mazmunli commitlar bilan ishlang.
3. GitLab da `feature/*` → `develop` ga **Merge Request** oching.
4. Barqaror holatga kelganda `develop` → `main` MR, keyin `git tag v1.0.0`.

`main` ga to'g'ridan-to'g'ri push qilinmaydi.

### Commit xabarlari

[Conventional Commits](https://www.conventionalcommits.org/) formatida, `commitlint` tekshiradi:

```
<tur>(<scope>): <qisqa tavsif>
```

- **tur:** `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`
- **scope** ixtiyoriy, kichik harf (kebab-case): modul yoki qism nomi (`auth`, `clients`, `tasks`, `kanban`, `docker`, ...)
- **tavsif:** buyruq ohangida, kichik harf bilan boshlanadi, oxirida nuqta yo'q
- sarlavha 72 belgidan oshmaydi

Misollar:

```
feat(auth): add refresh token rotation
fix(tasks): return 409 for forbidden status transition
test(clients): cover manager access to foreign client
docs: describe local setup in readme
chore(docker): add frontend healthcheck
```

### Git hooklari (Husky)

Hooklar `frontend/.husky` da, `pnpm install` paytida (`prepare` skripti) ildizdagi repozitoriyga ulanadi.

| Hook | Nima qiladi |
| --- | --- |
| `pre-commit` | `lint-staged`: o'zgargan frontend fayllarini ESLint va Prettier bilan tekshiradi |
| `commit-msg` | `commitlint`: commit xabarini tekshiradi |

Commit rad etilsa, xato xabari sababini ko'rsatadi. Hooklarni o'tkazib yuborish (`--no-verify`) tavsiya etilmaydi.

## 11. Qabul qilingan qarorlar

| Qaror | Sabab |
| --- | --- |
| Backend: NestJS + Prisma + PostgreSQL | Ish beruvchi backend stekini erkin qoldirgan |
| Frontend: React + Vite SPA, Next.js emas | Yopiq ichki tizim: SEO va SSR kerak emas, oddiyroq va yengilroq |
| Ro'yxatdan o'tish (register) yo'q | Foydalanuvchilarni Admin boshqaradi; ochiq ro'yxatdan o'tish xavfli. Birinchi Admin seed orqali |
| Majburiy parol almashtirish | Admin bergan vaqtinchalik parol doimiy bo'lib qolmasligi uchun |
| Manager doirasi `client.ownerId` bo'yicha | Mijoz boshqa menejerga ko'chirilsa, topshiriqlari ham o'tadi |
| Boshqa menejerning resursiga `404` | Resurs mavjudligi oshkor bo'lmasligi uchun |
| Employee mijozning faqat ism, kompaniya, telefonini ko'radi | Qolgan ma'lumotlar (email, manzil, izoh) unga ochiq emas |
| Overdue hisoblanadi, status emas | `CANCELLED` va `COMPLETED` kechikkan hisoblanmaydi |
| Soft delete (`deletedAt`) mijoz, topshiriq, izohda | Tiklash va tarixni saqlash. Foydalanuvchi uchun `isActive` |
| `limit/offset` pagination | Jadval va "yana yuklash" uchun qulay |
| Izoh maydoni API da `content` | Backend DTO shu nom bilan yozilgan |
| `due_date` sana (vaqtsiz), `Asia/Tashkent` | Muddat kun darajasida; vaqt zonasi chalkashligi yo'q |
| Kanban: `@dnd-kit/core`, har ustun alohida so'rov (50 tadan) | Ichma-ich scroll konteynerlarda ishlaydi; telefonda 200ms bosib turib suriladi |
| nginx `/api/` ni backendga proxy qiladi | Bitta origin: CORS va cookie muammolari yo'q |
| Holat o'tishlari frontendda ham ko'rsatiladi | Faqat qulaylik uchun; haqiqiy tekshiruv doim backendda |

## 12. Muammolarni hal qilish

| Belgi | Sabab | Yechim |
| --- | --- | --- |
| `docker compose` da `variable is not set` ogohlantirishi | Ildizda `.env` yo'q (compose faqat o'sha fayldan o'qiydi) | `cp .env.example .env` |
| Backend: `P1010 User was denied access` | Baza volume si eski login bilan yaratilgan yoki `.env` bo'sh | `docker compose down -v`, keyin qayta ishga tushiring |
| `port is already allocated` (5432) | Kompyuterda boshqa PostgreSQL ishlayapti | `docker-compose.yml` da `"5433:5432"` qiling va lokal `DATABASE_URL` ni yangilang |
| Backend: `Cannot find module .../generated/prisma` | Prisma Client yaratilmagan | `pnpm prisma generate` |
| Frontend: API `502` | Backend ko'tarilmagan yoki yiqilgan | `docker compose logs backend` |
| Frontend: API `404` | `baseURL` `/api/v1` emas yoki nginx `/api/` bloki yo'q | `VITE_API_URL` va `frontend/nginx.conf` ni tekshiring |
| Sahifani yangilaganda `404` | nginx SPA fallback yo'q | `try_files $uri $uri/ /index.html` borligini tekshiring |
| Frontend `build` da `ERR_PNPM_OUTDATED_LOCKFILE` | `pnpm-lock.yaml` `package.json` bilan mos emas | lokalda `pnpm install` qilib, lockfile ni commit qiling |
| `VITE_API_URL` o'zgartirildi, lekin ta'sir qilmadi | Vite qiymatlarni build vaqtida joylaydi | `docker compose up --build frontend` |
| Commit rad etildi | Xabar formati noto'g'ri | [Commit xabarlari](#commit-xabarlari) bo'limiga qarang |

---

Webtexno X/K amaliy sinov topshirig'i (TZ v2).
