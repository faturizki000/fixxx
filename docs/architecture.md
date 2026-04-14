# Karyo OS Architecture

## Overview

This repository is organized as a monorepo with a clean separation between frontend, backend, shared packages, and infrastructure.

- `apps/web` — React + Vite frontend using feature-based architecture
- `apps/api` — Express backend API with controller → service → repository layers
- `packages/types` — shared application types
- `packages/utils` — shared frontend/backend utilities
- `packages/ui` — reusable React UI components
- `infra/db` — SQL schema and migrations
- `infra/supabase` — RLS policy and Supabase configuration

## Security

- Frontend does not communicate with Supabase directly
- Authentication is backed by secure HTTP-only cookies
- Passwords are hashed on the backend
- Role-based access control is enforced in backend middleware
- RLS policies are defined for protected tables
- All client inputs are validated with Zod

## Backend modules

- `auth` — login/logout/session management
- `users` — user listing and scoped access
- `gate` — check-in/check-out workflows and audit logging
- `battalion` — battalion metadata and mapping
- `activity` — centralized audit logging

## Realtime

A centralized realtime manager emits gate log events through a single SSE endpoint, ensuring one subscription per feature.
