# Taxi Tracking System - Project Plan

## Overview
Converting the Addis Ababa bus tracking system to a taxi fleet management system with per-kilometer payment, route enforcement, and Shufer/Redat role support.

## Key Enhancements Over Bus System

### 1. **Role Hierarchy**
- **Super Admin** (Government) - Full system control
- **Route Admin** (Zone Controller) - Monitors specific routes/drivers
- **Shufer (Driver)** - Operates the taxi, GPS tracking, payment oversight
- **Redat (Conductor)** - Handles passenger collection, fare collection
- **Passenger** - Riders who pay per kilometer

### 2. **Payment System**
- **Per-kilometer pricing** - Track distance traveled
- **QR Code scanning** - Start/end journey points
- **Automatic fare calculation** - km × rate
- **Cash/mobile money** - Multiple payment options
- **Digital receipts** - Transaction records

### 3. **Route Enforcement**
- **Assigned routes only** - Each driver has specific routes
- **Station-based boarding/alighting** - Designated stations only
- **Route admin oversight** - Human monitoring and approval
- **Emergency override** - Allow deviations with justification
- **Performance tracking** - Route compliance metrics

### 4. **System Architecture**
```
Super Admin
    ↓
Route Admins (per zone/route)
    ↓
Shufer Drivers (operate taxis)
    ↓
Redat Conductors (handle payments)
    ↓
Passengers (ride taxis)
```

### 5. **Firebase Database Structure Updates**

```
users/
  └─ employees/
      └─ [uid]/          # All users (admin, driver, conductor, passenger)
          ├─ name
          ├─ phone
          ├─ role: "super_admin" | "route_admin" | "shufer" | "redat" | "passenger"
          ├─ assigned_routes: [...]
          ├─ status: "online" | "offline" | "on_break"
          ├─ total_earnings
          └─ trip_history: [...]

routes/
  └─ [route_id]/         # Defined routes with stations
      ├─ route_name
      ├─ route_admins: [...]
      ├─ stations: [
          │   └─ name
          │   ├─ lat, lng
          │   ├─ order: number
          │   └─ qr_code: string
          └─ fare_rate_per_km: number

trackers/
  └─ [tracker_id]/       # GPS tracker assignments
      ├─ plate_number
      ├─ driver_uid
      ├─ conductor_uid (redat)
      ├─ current_route: string
      ├─ status: "available" | "on_trip" | "on_break"
      ├─ total_km_today
      ├─ current_fare: number
      ├─ last_scan: timestamp
      └─ location: {lat, lng, timestamp}

trips/
  └─ [trip_id]/          # Individual trip records
      ├─ shufer_uid
      ├─ redat_uid
      ├─ start_station: string
      ├─ end_station: string
      ├─ start_km: number
      ├─ end_km: number
      ├─ distance_km: number
      ├─ fare_amount: number
      ├─ payment_status: "pending" | "paid" | "cancelled"
      ├─ start_time: timestamp
      └─ end_time: timestamp
```

### 6. **New Features vs Bus System**

**Added:**
- Per-kilometer fare calculation
- QR code system for journey start/end
- Shufer/Redat role separation
- Passenger app interface
- Trip/history tracking
- Route enforcement metrics
- Emergency protocol system

**Preserved:**
- Real-time GPS tracking every 2 seconds
- Firebase Realtime Database
- React + Vite frontend
- Leaflet map integration
- TailwindCSS styling
- Error boundaries and crash handling
- Toast notification system
- Mobile responsive design

### 7. **Implementation Phases**

**Phase 1: Core Infrastructure**
- Role-based authentication system
- User registration with role selection
- Route definition and station management
- GPS tracking integration (preserved from bus system)

**Phase 2: Payment System**
- QR code generation and scanning
- Distance tracking and fare calculation
- Payment collection interface for Redat
- Digital receipt generation

**Phase 3: Route Enforcement**
- Route assignment system
- Station-based boarding/alighting
- Route admin dashboard
- Deviation reporting and approval

**Phase 4: Government Integration**
- Tax reporting dashboard
- Revenue analytics
- Performance metrics
- Compliance reporting

### 8. **Security Considerations**

1. **Role-based access control** - Only authorized users can access features
2. **GPS data encryption** - Protect driver location privacy
3. **Payment security** - Secure transaction processing
4. **Data retention policies** - Manage trip history storage
5. **Admin audit logs** - Track all administrative actions

### 9. **Scalability Plan**

- **Initial deployment**: Addis Ababa city center
- **Expansion**: All 10 sub-cities
- **Peak capacity**: Handle 10,000+ concurrent taxis
- **Database optimization**: Indexed queries for real-time tracking
- **Backup systems**: Offline mode for connectivity issues

## Next Steps

1. Set up project structure with enhanced role system
2. Implement user registration with Shufer/Redat/Passenger roles
3. Design route and station management interface
4. Build QR code payment system
5. Create route admin dashboard
6. Test with pilot group of drivers/conductors

---
*Built upon the professional architecture of the Addis Ababa Bus Tracker system, enhanced for taxi operations with per-kilometer payment and Shufer/Redat role support.*
