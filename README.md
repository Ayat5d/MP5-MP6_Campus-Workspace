# Campus Workspace – Student Notes Management System

A responsive React single-page application for institutional students to manage private study notes.

## Features

- Home, Login, Register, Dashboard, My Notes and Not Found routes
- React Router navigation and protected pages
- Firebase email/password authentication
- Institutional email restriction: `@ac.bd` and subdomains such as `@iiuc.ac.bd`
- Email verification before private workspace access
- Persistent Firebase authentication
- Firestore note create, read, update and delete (CRUD)
- User-specific note ownership
- Responsive light interface
- Reusable UI primitives styled in the ShadCN/ui approach

## Requirements

- Node.js LTS
- npm
- A Firebase project
- A code editor such as Visual Studio Code

## 1. Install the project

Open this folder in VS Code. Open Terminal > New Terminal and run:

```bash
npm install
```

## 2. Configure Firebase

1. Open https://console.firebase.google.com/
2. Create a Firebase project.
3. In Project settings > General, create/register a Web app.
4. Copy the Firebase web configuration values.
5. In Authentication > Sign-in method, enable Email/Password.
6. In Authentication > Settings > Authorized domains, make sure your local and deployed domains are authorized.
7. Open Firestore Database and create a database.
8. In the project root, copy `.env.example` and name the copy `.env`.
9. Replace the placeholder values with your Firebase web app configuration.

Example `.env`:

```env
VITE_FIREBASE_API_KEY=your_actual_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_actual_sender_id
VITE_FIREBASE_APP_ID=your_actual_app_id
```

Do not add quotation marks unless needed. Restart the Vite server after changing `.env`.

> Firebase web configuration identifies your Firebase project and is used by the browser SDK. The real `.env` file must still be excluded from GitHub as required by the assignment. Never put service-account private keys in this frontend project.

## 3. Publish Firestore Security Rules

In Firebase Console > Firestore Database > Rules, replace the rules with the contents of `firestore.rules`, then click Publish.

The rules allow access only when:
- The user is authenticated.
- The email is verified.
- The email is `@ac.bd` or an institutional subdomain such as `@iiuc.ac.bd`.
- The note's `userId` matches the signed-in user's UID.

Only one collection is used: `notes`.

Each note document contains:
- `title` (string)
- `content` (string)
- `userId` (string)
- `createdAt` (timestamp)

## 4. Run locally

```bash
npm run dev
```

Open the Local URL printed by Vite, normally `http://localhost:5173`.

## 5. Test the application

1. Register using an institutional email address you control.
2. Open the verification email and click the link.
3. Return to the app and sign in.
4. Refresh `/dashboard`; the session should remain active.
5. Open My Notes and create a note.
6. Edit the note and then delete it.
7. Sign out and confirm `/dashboard` redirects to `/login`.
8. Try a non-institutional email; registration should be rejected.
9. Test on a mobile-sized screen.
10. Test a second account and confirm it cannot read the first account's notes.

Firestore may request a composite index for the notes query (`userId` + `createdAt`). If Firebase shows a link to create the index, open that link and create the suggested index.

## 6. Build for production

```bash
npm run build
```

Vite creates the production website in `dist/`.

## 7. Deploy to Vercel

1. Push the project to GitHub (do not commit `.env`).
2. Import the repository in https://vercel.com/
3. Add all six `VITE_FIREBASE_...` environment variables in Vercel Project Settings > Environment Variables.
4. Deploy.
5. In Firebase Authentication > Settings > Authorized domains, add your Vercel domain.
6. Test registration, verification, sign-in, refresh, CRUD and sign-out on the live URL.

For React Router history fallback, Vercel supports SPA routing; if direct route refresh does not work, add a `vercel.json` rewrite.

## Submission package

Submit:
- GitHub repository URL
- Live deployed application URL
- ZIP of source code (exclude `node_modules`, `dist` if not required, and real `.env`)
- This README
- Your AI-assisted development log

## AI-assisted development log template

Complete this honestly with what you actually did:

- Task understanding:
- AI assistance used:
- Implementation decisions:
- Tests performed:
- One error investigated and fixed:
- Personal reflection:

## Important notes

- This project is a starting implementation. Configure your own Firebase project and test every requirement before submission.
- The application must be understood and explained by the student.
- Never commit `.env`, service-account credentials, passwords or tokens.
