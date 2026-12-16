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
