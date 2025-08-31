# Moolva LandingPage

This project is built with [Next.js](https://nextjs.org/), utilizing the app router for server-side rendering, dynamic routing, and improved development experience. The following file structure is designed for scalability and maintainability.

## Project Structure

```plaintext
- public
   - images
   - fonts
- src
   - app
      - component
         - common
         - features
         - ui
         - layouts
      - helpers
      - hooks
      - lib
      - providers
      - services
      - types
      - utils
      - store
```

#### `public`

- **`images/`**: Store static image assets.
- **`fonts/`**: Store custom fonts for the application.

#### `src/app/component`

- **`common/`**: Shared components used across the application (e.g., buttons, inputs, modals).
- **`features/`**: Feature-specific components grouped by functionality (e.g., user authentication, dashboard).
- **`ui/`**: Reusable UI components, such as icons, cards, and loaders.
- **`layouts/`**: Layout components to structure pages (e.g., header, footer, sidebar).

#### `src/app/helpers`

Utility functions and helpers for processing data or implementing small reusable logic.

#### `src/app/hooks`

Custom React hooks to encapsulate reusable logic (e.g., state management, fetching data).

#### `src/app/lib`

Libraries for common tasks like API calls, data fetching, or utility functions (e.g., date formatting, string manipulation)..

#### `src/app/providers`

React context providers or any global app-level state providers.

#### `src/app/services`

Service functions for API calls, external services, or business logic.

#### `src/app/types`

TypeScript types and interfaces for static type definitions.

#### `src/app/utils`

Utility functions or helper functions for specific tasks.

#### `src/app/store`

Store for managing global application state.

## Getting Started

### Prerequisites

- Node.js >= 16.8.0
- yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Snaarp/emailbuilder-microservice
   ```
2. Install

```bash
  yarn install --force
```

### Branching

Recommended branching strategy:

- Create a `dev` branch from the `main` or `master` branch to be used for development.
- Create a new branch (branch from dev) for each feature or bug fix.
- Name the branch descriptively
- Commit changes to the branch, push to the remote and sync with dev branch
