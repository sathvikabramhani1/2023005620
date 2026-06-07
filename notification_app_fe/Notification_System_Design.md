# Stage 1

## Priority Logic

Priority Order:
1. Placement
2. Event
3. Result

Notifications are sorted first by priority and then by timestamp (latest first).

## Approach

- Fetch notifications from API.
- Assign weights:
  - Placement = 3
  - Event = 2
  - Result = 1
- Sort notifications by weight and recency.
- Display top 10 notifications.

# Stage 2

## Frontend Architecture

Components:
- Dashboard
- NotificationCard
- FilterBar
- Pagination

## API Integration

Used Axios with Bearer Token authentication.

Endpoint:

GET /evaluation-service/notifications

## Features

- Notification listing
- Filter by notification type
- Pagination
- Responsive UI
- Error handling

## Tech Stack

- React
- TypeScript
- Vite
- Axios

## Logging Middleware

Integrated the provided logging middleware as required by the assessment.