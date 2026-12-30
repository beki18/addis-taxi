# Taxi Tracking System

## Build Commands
- `npm install`: Install dependencies
- `npm run dev`: Start development server
- `npm run build`: Build for production

## System Overview
A fleet management system for Addis Ababa taxis, focusing on:
- Real-time GPS tracking (2-second updates)
- Route enforcement (Assigned routes and stations)
- Per-kilometer fare calculation
- Multi-role support (Super Admin, Route Admin, Shufer, Redat, Passenger)
- Government compliance and tax reporting

## Project Structure
- `src/components/`: Core UI components
  - `route/`: Route Admin specific views
  - `driver/`: Shufer & Redat views
  - `passenger/`: Rider views
  - `mobile/`: Mobile-specific layouts
- `src/utils/`: Logic for geo-fencing, distance, status, and time
- `src/constants/`: Role definitions, system constants
- `src/modals/`: User interaction dialogs

## Implementation Status
- [x] Project Structure Initialization
- [x] Base Configuration (Vite, package.json)
- [x] Project Plan & Database Schema
- [x] Role Definitions
- [/] Main App Shell (In Progress - needs fixing)
- [ ] Firebase Configuration (Environment variables)
- [ ] Core Utilities (Geo, Distance, Time)
- [ ] Route Admin Dashboard
- [ ] Driver/Conductor Panels
- [ ] Payment Calculation Logic
- [ ] Government Reporting Tools
