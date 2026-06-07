# Campus Notifications Dashboard

## Overview

This project is a React + TypeScript application developed as part of the AffordMed Campus Hiring Evaluation.

The application fetches notifications from the provided Notification API and displays them in a responsive dashboard with filtering and pagination support.

---

## Features

- Fetch notifications from secured API
- Bearer Token Authentication
- Display notifications in card format
- Filter notifications by:
  - Event
  - Result
  - Placement
- Pagination (10 notifications per page)
- Responsive design
- Error handling
- Logging middleware integration

---

## Tech Stack

- React
- TypeScript
- Vite
- Axios
- CSS

---

## Project Structure

```text
src/
├── api/
│   └── notificationApi.ts
│
├── components/
│   ├── NotificationCard.tsx
│   ├── FilterBar.tsx
│   └── Pagination.tsx
│
├── pages/
│   └── Dashboard.tsx
│
├── types/
│   └── Notification.ts
│
├── utils/
│   └── logger.ts
│
├── App.tsx
├── main.tsx
└── App.css
```

---

## API Endpoint

```http
GET http://4.224.186.213/evaluation-service/notifications
```

Authentication:

```http
Authorization: Bearer <access_token>
```

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Move into project:

```bash
cd notification_app_fe
```

Install dependencies:

```bash
npm install
```

Run application:

```bash
npm run dev
```

Application runs at:

```text
http://localhost:5173
```

or

```text
http://localhost:5174
```

---

## Filtering

Users can filter notifications by:

- All
- Event
- Result
- Placement

---

## Pagination

- 10 notifications displayed per page
- Previous and Next navigation supported

---

## Screenshots

Screenshots are available in the `screenshots/` folder.

- dashboard.png
- filter-event.png
- filter-placement.png
- pagination.png
- mobile-view.png

---

## Author

**Swayampakam Sathvika Bramhani**

Roll No: 2023005620

GITAM University
