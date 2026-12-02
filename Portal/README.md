# HouseAndHome Portal

React 19 + Vite frontend using Material UI.

## Setup

1. Install packages: `npm install`
2. Copy `.env.example` to `.env`.
3. Set `VITE_API_BASE_URL` to the Express API URL (default local URL: `http://localhost:4000/api`).
4. Start development server: `npm run dev`.
5. Create a production build: `npm run build`.

The admin dashboard and Reports page use authenticated API endpoints. Client and admin profile pages use the authenticated password-change endpoint. Clients can download completed house plans from the My House Plan page.

See the repository root `README.md` for full-stack setup instructions.
