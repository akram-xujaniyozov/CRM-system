- [Technologies Used](#technologies-used)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Local Setup](#local-setup)
- [Development Approach](#development-approach)
  - [Development Patterns](#development-patterns)
  - [Naming Conventions](#naming-conventions)
  - [Branch Naming Conventions](#branch-naming-conventions)
  - [Scripts](#scripts)
- [Git Hooks](#git-hooks)
  - [pre-commit](#pre-commit)
  - [pre-push](#pre-push)
  - [commit-msg](#commit-msg)
    - [Guidelines](#guidelines)
    - [Examples](#examples)
    - [Rules](#rules)
- [Copyright](#copyright)

## Technologies Used

- **[React](https://react.dev/)**: JavaScript library for building user interfaces
- **[TypeScript](https://www.typescriptlang.org/)**: Provides static typing for JavaScript to enhance development quality
- **[Vite](https://vitejs.dev/)**: Fast build tool and development server
- **[Tailwind CSS](https://tailwindcss.com/)**: Utility-first CSS framework for rapid UI development
- **[ShadCN](https://www.radix-ui.com/)**: Library for building accessible React components
- **[TanStack Query](https://tanstack.com/query)**: Powerful asynchronous state management for data fetching
- **[TanStack Table](https://tanstack.com/table)**: Headless table library for building complex data tables
- **[React Hook Form](https://react-hook-form.com/)**: Performant, flexible forms with easy validation
- **[Axios](https://axios-http.com/)**: Promise-based HTTP client for API requests
- **[Vitest](https://vitest.dev/)**: Fast unit testing framework powered by Vite

## Project Structure

The project's folder structure is organized as follows:

```sh
├── public                         # Public static assets
│
└── src                             # Application source code
    │
    ├── app                         # Application setup and configuration
    │   ├── router                  # Route definitions and navigation
    │   ├── providers               # Global providers (React Query, Theme, Auth, etc.)
    │   └── layouts                 # Application layouts
    │
    ├── modules                     # Business feature modules
    │   ├── auth                    # Authentication and authorization
    │   │   ├── api                 # Module API request functions
    │   │   │   ├── login.ts
    │   │   │   ├── logout.ts
    │   │   ├── components          # Module-specific components
    │   │   │   ├── LoginForm.tsx
    │   │   ├── hooks               # Module-specific hooks
    │   │   │   ├── useLogin.ts
    │   │   │   └── useLogout.ts
    │   │   ├── pages               # Route-level pages
    │   │   │   ├── LoginPage.tsx
    │   │   │   └── ForgotPasswordPage.tsx
    │   │   ├── types               # Module TypeScript types
    │   │   │   └── auth.ts
    │   │   ├── utils               # Module utility functions
    │   │   └── index.ts            # Module public API (barrel export)
    │   ├── users                   # User management
    │   ├── employees               # Employee management
    │   ├── production              # Production workflows
    │   ├── customers               # Customer management
    │   ├── orders                  # Order management
    │   ├── accounting              # Accounting operations
    │   ├── finance                 # Financial management
    │   ├── reports                 # Reporting and analytics
    │   └── settings                # Application settings
    │
    ├── shared                      # Shared application resources
    │   ├── components              # Reusable UI components
    │   │   └── ui                  # shadcn/ui components
    │   ├── hooks                   # Shared custom hooks
    │   ├── api                     # API client and configurations
    │   ├── lib                     # Third-party library configurations
    │   ├── utils                   # Utility functions
    │   ├── constants                # Global constants
    │   └── types                   # Shared TypeScript types
    │
    ├── assets                      # Images, fonts, and static resources
    ├── styles                      # Global styles and Tailwind configuration
    ├── tokens                      # Design system tokens
    ├── main.tsx                    # Application entry point
    └── vite.config.ts              # Vite configurations
```

## Prerequisites

- **[Node.js](https://nodejs.org/)**: v20.x (exactly, `>=20.18.0 <21`)
- **NPM**: v10.x (exactly, `>=10.8.2 <11`)

## Local Setup

1. **Clone the Repository**

   ```sh
   git clone https://github.com/Matbaa-Paper-2026/mp-erp-frontend.git
   cd mp-erp-frontend
   ```

2. **Install Dependencies**

   ```sh
   npm install
   ```

3. **Start Development Server**

   ```sh
   npm run dev
   ```

   This will start the Vite dev server at `http://localhost:5173`

4. **Run Tests**

   ```sh
   npm test
   ```

   This will run the test suite to verify that everything is working as expected.

5. (Optional) **Run Test Coverage**
   ```sh
   npm run test:coverage
   ```
   This will check the current test coverage.

You are all set! **Happy coding!**

## Development Approach

This project follows a **modular architecture**. The codebase is organized around business feature modules (`src/modules`), each owning its own pages, components, hooks, API functions, and types. Cross-cutting resources live in `src/shared`, and application-level setup (routing, providers, layouts) lives in `src/app`.

The UI is built with **shadcn/ui** components (backed by Radix UI and styled with **Tailwind CSS**). Data fetching is handled via **TanStack Query** over an **Axios** API client, and forms are managed with **React Hook Form** and **Zod** schema validation.

### Development Patterns

- **Feature Modules**: Each business domain (auth, orders, production, etc.) is a self-contained module under `src/modules`. A module encapsulates its `api`, `components`, `hooks`, `pages`, `types`, and `utils`, and exposes its public API through a barrel export (`index.ts`). Modules should not reach into each other's internals — import only from a module's public API.
- **Shared Layer**: Reusable, domain-agnostic code lives in `src/shared` — the shadcn/ui components (`shared/components/ui`), the configured Axios client (`shared/api`), common hooks, utilities, constants, and types. Shared code must never depend on feature modules.
- **Module API Layer**: Each module defines its API request functions in its own `api` folder, built on the shared Axios client. This keeps data-fetching logic typed, colocated with the feature, and separate from UI.
- **Server State with TanStack Query**: Fetching, caching, and mutations are managed with TanStack Query through module-level hooks (e.g., `useLogin`). Avoid duplicating server state in client stores.
- **Client State with Zustand**: App-wide client state (auth session, sidebar, etc.) is kept in lightweight Zustand stores. Global providers (React Query, Auth, Theme) are wired up in `src/app/providers`.
- **Forms & Validation**: Forms are built with React Hook Form and validated with Zod schemas via `@hookform/resolvers`.
- **UI Components**: Prefer composing existing shadcn/ui components from `shared/components/ui` before creating new ones. Module-specific components stay inside their module; promote a component to `shared` only when it is needed by more than one module.
- **Best Practices**: Follow clear separation of concerns, meaningful naming conventions, and Tailwind CSS utility classes for styling.

### Naming Conventions

- **Component Files**: Use PascalCase, e.g., `UserProfile.tsx`, `InvoiceTable.tsx`.
- **CSS Classes**: Use `kebab-case` for class names, e.g., `.button-primary`.
- **Props and Variables**: Use camelCase, e.g., `isLoading`, `selectedDate`.
- **API Files**: Use camelCase inside a module's `api` folder, named after the request, e.g., `login.ts`, `getUsers.ts`.
- **Hook Files**: Prefix with `use`, e.g., `useAuth.ts`, `useFilters.ts`.
- **Test Files**: Same name as the file under test with `.test.tsx` suffix, e.g., `LoginPage.test.tsx`.

### Branch Naming Conventions

Branch names should be descriptive and follow a consistent format:

```
<type>/<MP-ticket>_<description>
```

- **type**: The type of work the branch is intended for:
  - `feature` (e.g., `feature/MP-123_add-invoice-page`): New features.
  - `fix` (e.g., `fix/MP-456_correct-auth-redirect`): Bug fixes.
  - `chore` (e.g., `chore/MP-789_update-dependencies`): Maintenance tasks.
  - `hotfix` (e.g., `hotfix/MP-101_critical-fix`): Critical issues that need an immediate fix.
- **JIRA Ticket**: Always include the Task Manager ticket identifier.
- **Description**: Short, lowercase, hyphen-separated description of the branch purpose.

Examples:

- `feature/MP-110_add-login-page`
- `fix/MP-220_correct-header-redirect`
- `chore/MP-320_upgrade-react-query`

### Scripts

Commonly used scripts from `package.json`:

- **Development**:
  - `dev`: Starts the Vite development server.
  - `build`: Builds the application for production.
  - `preview`: Previews the production build locally.

- **Linting & Formatting**:
  - `prepare`: Prepares `husky` hooks.
  - `format`: Checks formatting of `TypeScript` files using `Prettier`.
  - `format:fix`: Automatically formats `TypeScript` files.
  - `lint`: Runs `ESLint` to find code issues.
  - `lint:fix`: Attempts to fix code issues automatically.
  - `typecheck`: Runs TypeScript compiler check without emitting files.

- **Testing**:
  - `test`: Runs unit tests using `Vitest`.
  - `test:watch`: Watches for changes and runs tests interactively.
  - `test:coverage`: Runs tests and provides coverage reports.

## Git Hooks

To maintain code quality and consistency across the development team, we use Git Hooks with [Husky](https://typicode.github.io/husky) to automate certain checks before committing code.

### [pre-commit](/.husky/pre-commit)

The `pre-commit` hook is set up to run the following commands in sequence:

```sh
npm run format     # Runs the code formatter to maintain code style guidelines
npm run lint       # Runs ESLint to identify any coding style issues
npm run typecheck  # Runs the TypeScript compiler check
npm run build      # Compiles and bundles the application
```

### [pre-push](/.husky/pre-push)

The `pre-push` hook protects the `main` branch by blocking direct pushes to it. If you attempt to push to `main`, the push is rejected with the following message:

```
❌ [Husky] Direct pushes to 'main' are disabled. Please use a Pull Request!
```

All changes must reach `main` through a Pull Request from a feature branch (see [Branch Naming Conventions](#branch-naming-conventions)). Pushes to any other branch are unaffected.

Check out **Husky** [docs](https://typicode.github.io/husky/how-to.html#adding-a-new-hook) for instructions on how to add new hooks.

### [commit-msg](./husky/commit-msg)

The `commit-msg` hook ensures that all commit messages follow the conventional commit style as enforced by [commitlint](https://github.com/conventional-changelog/commitlint).

#### Guidelines

According to the rules specified in `commitlint.config.ts`, commit messages should be structured in the following format:

```
<type>(scope): <subject>
```

- **type**: Specifies the purpose of the commit. Common types include:
  - `feat`: A new feature
  - `fix`: A bug fix
  - `chore`: Routine tasks, like maintenance
  - `docs`: Changes to documentation
  - `style`: Code style changes that do not affect the code's logic
  - `refactor`: A code change that neither fixes a bug nor adds a feature
  - `test`: Adding or modifying tests
  - `perf`: Changes that improve performance
  - `poc`: Reserved for POCs

- **scope**: Specifies the task number from Task Manager, e.g., `MP-123`

- **subject**: A brief description of the changes. It should be imperative and in lowercase.

#### Examples

- `feat(MP-123): add invoice list page`
- `fix(MP-456): correct auth token refresh logic`
- `chore(MP-789): update dependencies`

#### Rules

The rules from `commitlint.config.ts` include:

- **Header Length**: Commit message headers must not exceed 100 characters
- **Type and Scope**: Only the specified types are allowed, and scopes must start with `MP-`
- **Case Sensitivity**: The type and scope should always be lowercase

To learn more, refer to the **Commitlint** [docs](https://commitlint.js.org/#/).

## Copyright

This project is solely owned by (c) Matbaa Paper. All rights reserved.
