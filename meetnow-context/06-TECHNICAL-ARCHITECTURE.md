# Technical Architecture

Version 1.0

This document defines the technical architecture for the MVP.

The MVP is not production software.

However, the code quality should be production-grade.

The objective is to build a maintainable prototype that can evolve into a real product.

---

# General Principles

Code should be:

Simple

Readable

Maintainable

Reusable

Scalable

Consistent

Avoid clever code.

Favor clarity over complexity.

---

# Technology Stack

Framework

Next.js 15 (App Router)

Language

TypeScript (Strict Mode)

Styling

Tailwind CSS v4

UI Components

shadcn/ui

Icons

Lucide Icons

Animations

Framer Motion

State Management

Zustand

Data Fetching

TanStack Query

Forms

React Hook Form

Validation

Zod

Date Handling

date-fns

Maps

Mapbox GL JS (mocked)

Charts

Recharts

Image Optimization

Next/Image

Linting

ESLint

Formatting

Prettier

---

# Backend

No backend exists.

Everything is mocked.

Never create Express.

Never create NestJS.

Never create ASP.NET.

Never create Firebase.

Never create Supabase.

No authentication provider.

No database.

---

# Data Layer

All information comes from local JSON files.

Example:

/mock/users.json

/mock/activities.json

/mock/moments.json

/mock/businesses.json

/mock/messages.json

/mock/notifications.json

---

# Mock API Layer

Never access JSON directly from components.

Always use service functions.

Example:

UserService

ActivityService

FeedService

ChatService

BusinessService

NotificationService

These services simulate REST APIs using async functions.

Example:

await UserService.getUsers()

Internally they return mocked JSON.

Future backend replacement should require minimal changes.

---

# Folder Structure

src/

app/

components/

features/

services/

hooks/

store/

lib/

types/

mock/

styles/

public/

docs/

Every feature owns its own components.

---

# Feature Structure

Example:

features/

discover/

components/

hooks/

services/

types/

utils/

pages/

Keep features isolated.

---

# Components

Components should be:

Small

Reusable

Independent

Composable

Prefer many small components instead of one giant component.

---

# Naming

PascalCase

Components

UserCard.tsx

MomentCard.tsx

BusinessCard.tsx

ActivityCard.tsx

camelCase

Variables

Functions

Hooks

Constants

UPPER_CASE

---

# Styling Rules

Tailwind only.

No CSS Modules.

No inline styles.

No Bootstrap.

No Material UI.

No Chakra.

No Ant Design.

---

# Layout

Responsive by default.

Desktop first-class citizen.

Mobile first implementation.

Tablet supported.

No horizontal scrolling.

---

# State Management

Global State

Only when necessary.

Examples:

Logged user

Theme

Navigation

Preferences

Everything else remains local.

---

# Fake Authentication

Application always starts logged in.

Mock user:

Martin Alvarez

Authentication screen is NOT implemented.

---

# Fake Network

Every service simulates latency.

Random delay:

200ms

400ms

600ms

This makes loading skeletons visible.

---

# Images

Images should come from:

Unsplash

Pexels

Placeholder services only if absolutely necessary.

Prefer realistic photography.

---

# Maps

Maps are mocked.

Display approximate locations.

Never expose exact addresses.

---

# Search

Entirely local.

Instant filtering.

No API calls.

---

# Forms

Forms never fail unexpectedly.

Validation should always feel friendly.

No technical errors.

---

# Notifications

Entirely mocked.

Stored locally.

Generated from JSON.

---

# Chat

Messages are local.

No sockets.

No realtime.

Typing indicators simulated.

Read receipts simulated.

---

# Performance

Even with mocked data:

Pages should feel instant.

Images lazy loaded.

Lists virtualized only if necessary.

Animations smooth.

---

# Accessibility

Semantic HTML.

Keyboard navigation.

Visible focus states.

Accessible labels.

Proper button elements.

---

# Theme

Light Mode

Dark Mode

Both mandatory.

Theme switcher available.

Preference stored locally.

---

# Error Handling

Never display stack traces.

Never expose technical details.

Friendly language only.

---

# Code Comments

Only comment when necessary.

Avoid obvious comments.

Write self-documenting code.

---

# Reusability

Before creating a component ask:

Can this be reused?

If yes, place it in shared components.

---

# Future Backend

The architecture should allow replacing JSON with REST APIs without changing UI components.

Components must never know where data comes from.

Only Services know.

---

# AI Usage

Claude should prioritize:

Readable architecture.

Consistent naming.

Reusable components.

Beautiful UI.

Maintainability.

Never sacrifice maintainability for speed.

---

# Final Principle

A developer joining this project six months from now should understand the codebase in less than one hour.

Architecture is part of the product quality.