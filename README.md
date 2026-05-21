# Bank POC

This is a Proof of Concept (POC) for a banking application, structured as a monorepo with separate backend, BFF (Backend For Frontend), and frontend applications.

## Project Structure

```
apps/
  backend/      # Node.js/Express backend API
  bff/          # Node.js/Express BFF layer
  frontend/     # React + Vite frontend
```

## Getting Started

### Prerequisites
- Node.js (v16+ recommended)
- npm or yarn

### Install Dependencies

From the root directory, run:

```
npm install
```

### Running the Apps

#### Backend
```
cd apps/backend
npm start
```

#### BFF
```
cd apps/bff
npm start
```

#### Frontend
```
cd apps/frontend
npm run dev
```

## Folder Overview

- **backend**: Handles core banking APIs and authentication middleware.
- **bff**: Serves as an API gateway, handling authentication and proxying requests to the backend.
- **frontend**: React app for user interaction, using Vite for development and build.

## Development
- Update or add routes in the respective `routes/` folders.
- Add middleware in the `middleware/` folders.
- Frontend components and pages are in `src/components/` and `src/pages/`.

## License

This project is for demonstration purposes only.
