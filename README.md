# Popcorn React TS App

A movie browsing application built with **React + TypeScript** using the OMDb API. The project focuses on clean architecture, reusable logic via custom hooks, and production-ready React patterns.

## Features

- Search movies via OMDb API
- Movie details view
- Rate movies and add them to a watched list
- Reusable StarRating component
- Summary with average IMDb rating, user rating, and runtime
- Persist watched movies in localStorage
- Type-safe data normalization
- Loading & error handling
- Keyboard shortcuts (ESC / Enter)
- Custom Hooks:
  useFetch<T> – generic data-fetching hook with AbortController
  useMovies – movie search logic built on top of useFetch
  useMovieDetails – fetch & normalize single movie details
  useLocalStorage<T> – type-safe localStorage state persistence
  useKey – reusable keyboard event handling

## Tech Stack

- React
- TypeScript
- Vite
- OMDb API

## What I practiced

- Data fetching with useEffect
- Custom hooks & reusable components
- Type-safe API handling
- Practice TypeScript-first React development
- Learn state normalization & data flow
- Component composition
- State synchronization patterns

## Next Steps

Introduce useReducer for more complex state management

## Notes

This is a learning-focused project with an emphasis on clarity, maintainability, and best practices.

## Getting Started

```bash
npm install
npm run dev

```
