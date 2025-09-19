# NewsBot Frontend

This is the frontend for **NewsBot**, a React-based chatbot that fetches top-k news articles based on user queries and displays them in a conversational UI. It integrates with a backend (hosted on Vercel) for session management, embeddings, and article retrieval.

---

## Tech Stack

* **React.js** – Frontend library for building the UI.
* **Vite** – Build tool and development server.
* **Axios** – HTTP client for API requests.
* **SCSS / CSS** – Styling and theming.
* **UUID** – Generating unique session IDs for chats.

---

## Folder Structure

```
newsbot-frontend/
├── src/
│   ├── App.jsx            # Root React component
│   ├── Chat.jsx           # Chat UI and logic
│   ├── main.jsx           # Entry point
│   ├── index.css          # Global CSS / variables
│   └── styles.scss        # Component styles
├── index.html             # HTML template
├── package.json
├── vite.config.js
└── eslint.config.js
```

---

## Features

1. **Interactive Chat UI**

   * Users can type messages and get responses from NewsBot.
   * Supports multi-line messages and hitting "Enter" to send.
   * Displays typing indicator while fetching responses.

2. **Top-K News Articles**

   * Fetches top relevant news articles from the backend.
   * Shows clickable links in the chatbot response.

3. **Session Management**

   * Creates a new session on load.
   * Maintains chat history in session.
   * Supports resetting the session.

4. **Responsive Design**

   * Modern chat layout.
   * User and bot messages styled differently.
   * Works well on both desktop and mobile.

---

## Environment Variables

* `API_BASE` – URL of the backend API (default in `Chat.jsx`):

```javascript
const API_BASE = 'https://newsbot-backend.vercel.app';
```

* Ensure this points to your deployed backend.

---

## Running Locally

1. Clone the repo:

```bash
git clone <frontend-repo-url>
cd newsbot-frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open the app in the browser (default: `http://localhost:5173`).

---

## Deployment

* Can be deployed using **Vercel** or **Netlify**.
* Make sure the frontend points to the deployed backend API (`API_BASE`).

---

## Component Overview

### `Chat.jsx`

* Handles the main chat interface.
* Sends user messages to the backend and receives responses.
* Scrolls to the latest message.
* Splits messages by line breaks and makes URLs clickable.

### `App.jsx`

* Root component, renders `<Chat />`.

### `styles.scss` & `index.css`

* Defines theming, colors, and layout.
* Includes chat container, messages, typing animation, and input area styles.

---

## Notes

* Clicking **Reset Session** clears current messages and starts a new session.
* Bot responses support clickable links and line breaks.
* Uses CSS custom properties (`--primary`, `--chat-bg`, etc.) for easy theming.

---

## Future Improvements

* Add **dark/light mode toggle**.
* Implement **search history saving** in database for returning users.
* Enhance **accessibility** for screen readers.

---

## Demo

1. Type a message in the input box.
2. NewsBot fetches top-k news articles relevant to your query.
3. Articles with clickable links appear in the chat bubble.
4. Press **Reset Session** to clear the conversation and start fresh.

---

## Deployed Link: https://newsbot-frontend.netlify.app/