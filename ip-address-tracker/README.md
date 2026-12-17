# IP Address Tracker

A responsive web application built with **React**, **Vite**, and **Leaflet** that tracks any public IPv4/IPv6 address or domain name, displays its geographic details (IP Address, Location, UTC Timezone, and ISP), and plots the coordinates on an interactive map.

Based on the [Frontend Mentor IP Address Tracker Challenge](https://frontendmentor.io), extended with multi-IP DNS resolution, automatic IPv6 (`AAAA`) fallback, and in-memory result caching.

---

## Table of Contents

- [Features](#features)
- [Tech Stack & APIs](#tech-stack--apis)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [How It Works (Architecture & Data Flow)](#how-it-works-architecture--data-flow)
- [Testing Guide](#testing-guide)
- [Known Behaviors & Rate Limits](#known-behaviors--rate-limits)

---

## Features

- **Automatic Current IP Detection:** Automatically detects and displays the user's current public IP address, location, timezone, ISP, and map location on initial page load.
- **IPv4 & IPv6 Lookup:** Supports searching any public IPv4 (e.g., `8.8.8.8`) or IPv6 (e.g., `2001:4860:4860::8844`) address directly.
- **Domain Name Resolution with Fallback:** Resolves domain names and full URLs (such as `https://github.com`) into IP addresses via Google Public DNS (`A` records first, falling back to `AAAA` records if no IPv4 record exists).
- **Multi-IP Dropdown Switcher:** When a domain resolves to multiple load-balanced IP addresses, displays a dropdown inside the **IP Address** card to inspect each IP individually.
- **Zero-Refetch In-Memory Caching:** Fetches and caches all resolved IP details during the initial domain search so switching between IPs in the dropdown happens instantaneously without extra API calls.
- **Interactive Leaflet Map:** Smoothly re-centers and drops a custom SVG location marker (`icon-location.svg`) onto the target coordinates.
- **Mobile-First Responsive Design:** Adapts cleanly from a stacked mobile card layout to a 4-column desktop grid overlapping the header banner and map.

---

## Tech Stack & APIs

### Frontend
- **React 18 / 19** (`useState`, `useEffect`)
- **Vite** (Build tool & dev server)
- **Leaflet & React-Leaflet** (`MapContainer`, `TileLayer`, `Marker`, `useMap`)
- **Vanilla CSS3** (CSS Custom Properties, Flexbox, CSS Grid, Media Queries)

### External Services & APIs
- **Google Public DNS JSON API (`https://dns.google`):** Converts domain names into IPv4 (`type=A`, numeric `1`) and IPv6 (`type=AAAA`, numeric `28`) records.
- **`ipwho.is` Geolocation API (`https://ipwho.is`):** Converts IP addresses into city, region, postal code, UTC timezone offset, ISP/organization, latitude, and longitude.
- **OpenStreetMap Tile Server (`https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png`):** Provides map tiles rendered by Leaflet.

---

## Project Structure

```text
ip-address-tracker/
├── public/
│   └── images/                      # Static assets served directly from "/"
│       ├── favicon-32x32.png
│       ├── icon-arrow.svg
│       ├── icon-location.svg
│       ├── pattern-bg-desktop.png
│       └── pattern-bg-mobile.png
├── src/
│   ├── components/
│   │   ├── Header.jsx               # Top pattern banner, controlled search form & error banner
│   │   ├── InfoCard.jsx             # Overlapping 4-column card + multi-IP <select> dropdown
│   │   └── MapDisplay.jsx           # Leaflet map container, camera sync & custom pin
│   ├── services/
│   │   └── ipService.js             # DNS resolution, geolocation fetching & response formatting
│   ├── App.jsx                      # Central state, in-memory cache & child event handlers
│   ├── App.css                      # Global variables, mobile-first layout & desktop grid
│   └── main.jsx                     # React root entry point
├── index.html                       # Rubik Google Font (400, 500, 700) & page metadata
├── package.json
└── README.md
```

---

## Getting Started

### Prerequisites
- **Node.js** (v18 or higher recommended)
- **npm** or **yarn**

### Installation & Running Locally

1. **Navigate to the project folder:**
   ```bash
   cd ip-address-tracker
   ```

2. **Install dependencies:**
   ```bash
   npm install
   npm install leaflet react-leaflet
   ```

3. **Verify static assets:**
   Ensure the starter images (`icon-arrow.svg`, `icon-location.svg`, `pattern-bg-desktop.png`, `pattern-bg-mobile.png`, `favicon-32x32.png`) are placed inside `public/images/`.

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open in browser:**
   Visit `http://localhost:5173`.

---

## How It Works (Architecture & Data Flow)

The application follows **unidirectional (top-down) data flow**: `App.jsx` acts as the single source of truth, passing data down via props and receiving user actions via callback functions.

### 1. Service Layer (`src/services/ipService.js`)
- **Input Classification:** Uses `/[a-zA-Z]/.test(target) && !target.includes(':')` to distinguish domain names from IPv4 and IPv6 addresses.
- **URL Sanitization:** Strips protocols (`http://`, `https://`) and trailing paths so pasted URLs resolve cleanly.
- **DNS Resolution & Fallback:** Queries `https://dns.google` for `A` (`type === 1`) records, filters out `CNAME` aliases (`type === 5`), and falls back to `AAAA` (`type === 28`) if no IPv4 records exist.
- **Batch Geolocation & Formatting:** Loops through resolved IPs, fetches `https://ipwho.is<ip>` (or `https://ipwho.is` when empty), validates `data.success`, and returns `{ cache, initialData }`.

### 2. State Management & Caching (`src/App.jsx`)
- `ipData`: Holds the active display object (`ip`, `location`, `timezone`, `isp`, `lat`, `lng`, `resolvedIps`). Coordinates start as `null` until valid numbers arrive.
- `cache`: Stores a dictionary mapping each resolved IP string to its formatted detail object (`{ "8.8.8.8": { ... } }`). When `handleSelectIp(selectedIp)` runs on dropdown change, it performs an instant memory lookup (`cache[selectedIp]`) and updates `ipData` while preserving `resolvedIps` without triggering any new API calls.
- `useEffect(() => { handleSearch(); }, [])`: Runs once on initial mount to load the user's current IP details.

### 3. Controlled Search Form (`src/components/Header.jsx`)
- Binds the `<input>` to local `inputValue` state (`value` + `onChange`).
- Intercepts form submission with `e.preventDefault()` to prevent page reloads and forwards `inputValue` to `App.jsx` via `onSearch(inputValue)`.

### 4. Dynamic Info Card & IP Selector (`src/components/InfoCard.jsx`)
- Displays **IP Address**, **Location**, **Timezone**, and **ISP**.
- Checks `ipData.resolvedIps?.length > 1` to conditionally render either a `<select>` dropdown or a static `<p>` element.

### 5. Interactive Map & Custom Marker (`src/components/MapDisplay.jsx`)
- **Render Guard:** Returns `null` until `lat` and `lng` are valid numbers.
- **Camera Synchronization (`ChangeView`):** Uses the `useMap()` hook inside `useEffect` to call `map.setView(center, 13)` whenever coordinates change, plus `map.invalidateSize()` so tiles size cleanly inside flex containers.
- **Custom Pin:** Replaces Leaflet's default marker with `/images/icon-location.svg` using `L.Icon`.

### 6. Responsive & Overlapping Layout (`src/App.css`)
- **Mobile-First:** Stacks the 4 info blocks vertically by default (`flex-direction: column`) and switches to a 4-column CSS Grid (`grid-template-columns: repeat(4, 1fr)`) with vertical borders at `@media (min-width: 768px)`.
- **Overlapping Card:** Uses negative top margins (`margin: -135px auto 0` on mobile, `-80px` on desktop) paired with `position: relative; z-index: 1000` so the card floats cleanly over Leaflet's map layers.

---

## Testing Guide

| Test Case | Example Input | Expected Result |
| :--- | :--- | :--- |
| **Own Public IP** | *(Leave empty & submit)* | Displays your current public IP, city, timezone, ISP, and map location. |
| **Public IPv4** | `8.8.8.8` or `1.1.1.1` | Updates card and moves map pin to Google DNS / Cloudflare location. |
| **Public IPv6** | `2001:4860:4860::8844` | Skips DNS lookup and fetches geolocation directly from `ipwho.is`. |
| **Multi-IP Domain** | `north-america.pool.ntp.org` | Populates a dropdown of resolved IPs; switching options updates location, timezone, and map with **0** extra network requests. |
| **Full URL Cleanup** | `https://github.com` | Strips protocol/path and resolves `github.com`. |
| **Invalid Input** | `github` or `999.999.999.999` | Displays a clear error message below the search bar without crashing. |

---

## Known Behaviors & Rate Limits

- **`ipwho.is` Free Tier Limit:** Allows up to **10,000 requests/month**. In-memory caching ensures switching dropdown IPs consumes zero extra requests.
- **React `StrictMode` in Development:** During `npm run dev`, `<React.StrictMode>` mounts components twice to verify side-effect safety, causing the initial `useEffect` lookup to fire twice in DevTools Network. Production builds (`npm run build`) execute it once.
- **Anycast CDNs:** Domains backed by global anycast networks (such as Cloudflare) may return multiple IPs that resolve to the same corporate city and timezone in geolocation databases.
