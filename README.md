# HaNas

HaNas is a multilingual, browser-based personal file manager built with React and Vite.

**Languages:** [한국어](README.ko.md) | [日本語](README.ja.md)

## Features

- Login and account registration
- Folder navigation and breadcrumb-style location display
- File and folder uploads, including drag-and-drop directory uploads
- Copy, cut, paste, rename, delete, and multi-item selection
- Trash with restore and permanent-delete actions
- Share-link creation and removal
- In-browser image, PDF, video, and audio previews
- File downloads and node metadata
- English, Korean, and Japanese interface support
- Automatic language detection with language preference saved locally
- Responsive desktop and mobile interface

## Requirements

- Node.js 18 or later
- npm
- A compatible HaNas backend API

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The application is available at `http://localhost:3000`.

Development mode sends `/api` requests through the Vite proxy to `http://localhost:8080`. To use a different backend, update `BACKEND_URL` in `vite.config.js`.

## Production Configuration

Set the backend URL in `public/config.js`:

```js
window.APP_CONFIG = {
  BACKEND_URL: 'http://127.0.0.1:80'
}
```

Build the production bundle:

```bash
npm run build
```

Preview the built output:

```bash
npm run preview
```

## Project Structure

```text
public/
  config.js              Production backend configuration
  icon.ico
  apple-touch-icon.png
src/
  App.jsx                Routes and application providers
  components/            Login, file management, preview, and account UI
  context/               Authentication and internationalization state
  locales/               English, Korean, and Japanese translations
  utils/api.js           Backend API client
vite.config.js           Development server and API proxy
```

## Backend API

The frontend uses session-cookie authentication and the following API areas:

- Authentication: `/login`, `/register`, `/logout`, `/me`, `/delete-account`
- Files and folders: `/node/:id`, `/upload`, `/rename`, `/move`, `/copy`
- Previews and downloads: `/file/:id`, `/thumbnail/:id`
- Trash: `/trash`, `/trash/in`, `/trash/restore/:id`, `/trash/info/:id`, `/delete`
- Sharing: `/share/create`, `/share/delete`

The API and frontend should use compatible origins or configure CORS and cookies appropriately.
