IP Address Tracker

A responsive web application built with React, Vite, and Leaflet that tracks any public IPv4/IPv6 address or domain name, displays its geographic details (IP Address, Location, UTC Timezone, and ISP), and plots the coordinates on an interactive map.
Based on the Frontend Mentor IP Address Tracker Challenge, extended with multi-IP DNS resolution, automatic IPv6 (AAAA) fallback, and in-memory result caching.

Table of Contents

• Features
• Tech Stack & APIs
• Project Structure
• Getting Started
• How It Works (Architecture & Data Flow)
	• 1. Service Layer (ipService.js)
	• 2. State Management & Caching (App.jsx)
	• 3. Controlled Search Form (Header.jsx)
	• 4. Dynamic Info Card & IP Selector (InfoCard.jsx)
	• 5. Interactive Map & Custom Marker (MapDisplay.jsx)
	• 6. Responsive & Overlapping Layout (App.css)
• Testing Guide
• Known Behaviors & Rate Limits

Features

• Automatic Current IP Detection: Automatically detects and displays the user's current public IP address, location, timezone, ISP, and map location on initial page load.
• IPv4 & IPv6 Lookup: Supports searching any public IPv4 (e.g., 8.8.8.8) or IPv6 (e.g., 2001:4860:4860::8844) address directly.
• Domain Name Resolution with Fallback: Resolves domain names (and full URLs like https://github.com/explore) into IP addresses via Google Public DNS (A records first, falling back to AAAA records if no IPv4 record exists).
• Multi-IP Dropdown Switcher: When a domain resolves to multiple load-balanced IP addresses, displays a dropdown inside the IP Address card to inspect each IP individually.
• Zero-Refetch In-Memory Caching: Fetches and caches all resolved IP details during the initial domain search so switching between IPs in the dropdown happens instantaneously without extra API calls.
• Interactive Leaflet Map: Smoothly re-centers and drops a custom SVG location marker (icon-location.svg) onto the target coordinates.
• Mobile-First Responsive Design: Adapts cleanly from a stacked mobile card layout to a 4-column desktop grid overlapping the header banner and map.

Tech Stack & APIs


Frontend

• React 18 / 19 (useState, useEffect)
• Vite (Build tool & dev server)
• Leaflet & React-Leaflet (MapContainer, TileLayer, Marker, useMap)
• Vanilla CSS3 (CSS Custom Properties, Flexbox, CSS Grid, Media Queries)

External Services & APIs

1. Google Public DNS JSON API (https://dns.google/resolve): Converts domain names into IPv4 (type=A, numeric 1) and IPv6 (type=AAAA, numeric 28) records.
2. ipwho.is Geolocation API (https://ipwho.is/): Converts IP addresses into city, region, postal code, UTC timezone offset, ISP/organization, latitude, and longitude.
3. OpenStreetMap Tile Server (https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png): Provides map tiles rendered by Leaflet.

Project Structure

Show Code
Download diagram SVG

Getting Started


Prerequisites

• Node.js (v18 or higher recommended)
• npm or yarn

Installation & Running Locally

1. Clone or open the project folder:bash
cd ip-address-tracker
Use code with caution.
2. Install dependencies:bash
npm install
npm install leaflet react-leaflet
Use code with caution.
3. Verify static assets:
Ensure the starter images (icon-arrow.svg, icon-location.svg, pattern-bg-desktop.png, pattern-bg-mobile.png, favicon-32x32.png) are placed inside public/images/.
4. Start the development server:bash
npm run dev
Use code with caution.
5. Open in browser:
Visit http://localhost:5173.

How It Works (Architecture & Data Flow)

The application follows unidirectional (top-down) data flow: App.jsx acts as the single source of truth, passing data down via props and receiving user actions via callback functions.

1. Service Layer (src/services/ipService.js)

Isolating API logic inside getIpLocation(query = '') keeps UI components clean and decoupled from network details:
• Input Classification: Uses /[a-zA-Z]/.test(target) && !target.includes(':') to distinguish domain names (containing letters, no colons) from IPv4 and IPv6 addresses.
• URL Sanitization: Strips protocols (http://, https://) and trailing paths (.replace(/^https?:\/\//, '').split('/')[0]) so pasted URLs resolve cleanly.
• DNS Resolution & Fallback: Queries https://dns.google/resolve for A (type === 1) records, filters out CNAME aliases (type === 5), and falls back to AAAA (type === 28) if no IPv4 records exist.
• Batch Geolocation & Formatting: Loops through resolved IPs, fetches https://ipwho.is/<ip> (or https://ipwho.is/ when empty), validates data.success, and returns { cache, initialData }.

2. State Management & Caching (src/App.jsx)

App.jsx manages three pieces of state with useState:
• ipData: Holds the active display object (ip, location, timezone, isp, lat, lng, resolvedIps). Coordinates start as null until valid numbers arrive.
• cache: Stores a dictionary mapping each resolved IP string to its formatted detail object ({ "8.8.8.8": { ... } }). When handleSelectIp(selectedIp) runs on dropdown change, it performs an instant memory lookup (cache[selectedIp]) and updates ipData using a functional state updater (prev => ({ ...saved, resolvedIps: prev.resolvedIps })) so the dropdown list stays intact without triggering any new API calls.
• error: Stores error messages passed to Header.jsx.
• useEffect(() => { handleSearch(); }, []): Runs once on initial mount to load the user's current IP details.

3. Controlled Search Form (src/components/Header.jsx)

• Binds the <input> to local inputValue state (value + onChange).
• Intercepts form submission with e.preventDefault() to prevent page reloads and forwards inputValue to App.jsx via onSearch(inputValue).

4. Dynamic Info Card & IP Selector (src/components/InfoCard.jsx)

• Displays IP Address, Location, Timezone, and ISP.
• Checks ipData.resolvedIps?.length > 1 to conditionally render either a <select> dropdown (allowing users to switch between all resolved IPs of a domain) or a static <p> element.

5. Interactive Map & Custom Marker (src/components/MapDisplay.jsx)

• Render Guard: Returns null until lat and lng are valid numbers.
• Camera Synchronization (ChangeView): Because react-leaflet's <MapContainer> only reads its center prop on initial mount, a child helper uses the useMap() hook inside useEffect to call map.setView(center, 13) whenever coordinates change, plus map.invalidateSize() to prevent blank tiles inside flex containers.
• Custom Pin: Replaces Leaflet's default marker with /images/icon-location.svg using L.Icon with iconAnchor aligned to the bottom-center tip of the pin.

6. Responsive & Overlapping Layout (src/App.css)

• Mobile-First: Stacks the 4 info blocks vertically by default (flex-direction: column) and switches to a 4-column CSS Grid (grid-template-columns: repeat(4, 1fr)) with vertical borders at @media (min-width: 768px).
• Overlapping Card: Uses negative top margins (margin: -135px auto 0 on mobile, -80px on desktop) paired with position: relative; z-index: 1000 so the card floats cleanly over Leaflet's map layers.

Testing Guide


Test Case	Example Input	Expected Result
Own Public IP
	(Leave empty & submit)	Displays your current public IP, city, timezone, ISP, and map location.
Public IPv4
	8.8.8.8 or 1.1.1.1	Updates card and moves map pin to Google DNS / Cloudflare location.
Public IPv6
	2001:4860:4860::8844	Skips DNS lookup and fetches geolocation directly from ipwho.is.
Multi-IP Domain
	north-america.pool.ntp.org	Populates a dropdown of resolved IPs; switching options updates location, timezone, and map with 0 extra network requests.
Full URL Cleanup
	https://github.com/explore	Strips protocol/path and resolves github.com.
Invalid Input
	github or 999.999.999.999	Displays a clear error message below the search bar without crashing.


Known Behaviors & Rate Limits