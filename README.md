<p align="center">
  <img src="assets/banner.svg" alt="WreckWise" width="100%">
</p>

# WreckWise

## Overview

WreckWise was built around a practical problem: a collision repair shop needs to know where each vehicle is, who is working on it, which jobs need attention, and how the team is using its time. The JAM Collision team used the system in day-to-day operations.

## Features

- Repair job records, department boards, task ordering, status tracking and archived jobs.
- Technician time entries, shifts, work sessions and kiosk access.
- Organization- and location-aware workflows, user roles and permissions.
- Operational dashboards, workload and time-based reporting.
- AI-generated management summaries and recommendations grounded in shop metrics, with caching and fallback behavior.

## Application screenshots

Captured from the original Next.js UI running locally with synthetic API responses and an offline font fallback. Employee names, repair orders, vehicle identifiers, schedules, work times and AI recommendations are example fixtures, not actual customer or operational data. The original database and real AI services were not used; write operations were blocked.

### Manager dashboard

![Manager dashboard](screenshots/01-manager-dashboard.png)

### Active jobs

![Active jobs](screenshots/02-active-jobs.png)

### Repair orders

![Repair orders](screenshots/03-repair-orders.png)

### AI recommendations

![AI recommendations](screenshots/04-ai-recommendations.png)

### New repair order — filled demonstration form

![New repair order](screenshots/05-new-repair-order.png)

### Department board

![Department board](screenshots/06-department-board.png)

### Work calendar

![Work calendar](screenshots/07-work-calendar.png)

### Operational analytics dashboard (offline demo)

![Operational analytics dashboard (offline demo)](screenshots/08-live-analytics.png)

### Department task workflow

![Department task workflow](screenshots/09-department-workflow.png)

### Employee task assignments

![Employee task assignments](screenshots/10-employee-workflow.png)

The analytics values and employee activity are synthetic examples. Live WebSocket updates were disconnected during this capture.

### Repair order details

![Repair order details](screenshots/11-repair-details.png)

### Employee time manager

![Employee time manager](screenshots/12-time-manager.png)

Synthetic repair record and clock-in controls; no time entries were created.

## System overview

```mermaid
flowchart LR
    A[Manager dashboard] --> B[Next.js application]
    K[Employee kiosk] --> B
    B --> C[NestJS API]
    C --> D[(PostgreSQL / Prisma)]
    C --> E[Analytics and time tracking]
    E --> F[AI recommendations]
    F --> A
    C --> G[WebSocket updates]
    G --> B
```

## Selected source examples

| File | Purpose |
| --- | --- |
| [work-session-overlap.ts](samples/work-session-overlap.ts) | Excerpt from the reporting helper: organization-scoped session queries and clipping session intervals to the selected reporting window. |
| [jobDisplay.ts](samples/jobDisplay.ts) | Frontend fallback logic for readable job labels. |

These examples retain original application logic and depend on types/services from the private project. They are not a standalone deployment.

## Stack

TypeScript · Next.js · React · NestJS · PostgreSQL · Prisma · WebSockets · OpenAI API

## Repository scope

This public portfolio documents the application and includes limited, reviewed source excerpts. The complete application, production credentials, customer and employee records, authentication configuration, uploads and deployment infrastructure are not included. No live service or commercial performance metrics are claimed here.
