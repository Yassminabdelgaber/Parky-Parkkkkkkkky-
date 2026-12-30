# Parky Owner Frontend — Backend Integration Handoff

This document describes the frontend architecture, routes, form payloads, dashboard data contracts, environment variables, and integration points for the backend engineering team.

**Important scope boundary:**
No backend server, database, authentication scheme, or API endpoints are implemented or invented in this repository. Where backend endpoints are not yet configured via environment variables, forms perform full client-side validation and display an explicit **frontend preview** notice without claiming server delivery or account creation.

---

## 1. Frontend Routes (`src/App.jsx`)

| Route | Page Component | Purpose |
| --- | --- | --- |
| `/` | `src/pages/Home/Home.jsx` | Owner-facing landing page: Hero, About Parky, Smart Features (`#features`), Owner Dashboard Preview (`#dashboard`), How It Works (`#how`), Partner CTA (`#partner-cta`), Driver App Showcase (`#download`), and Footer (`#contact`). |
| `/partner` | `src/pages/Partner/PartnerPage.jsx` | Partner onboarding page: Hero banner, 4-step onboarding timeline, interactive FAQ (`#guide`), and Partnership Request form (`#join`). |
| `/guard-account-request` | `src/pages/GuardRequest/GuardRequestPage.jsx` | Secondary operations route for requesting gate guard access accounts. |
| `/privacy` | `src/pages/Legal/LegalPage.jsx` | Privacy Policy with sticky table of contents. |
| `/terms` | `src/pages/Legal/LegalPage.jsx` | Terms & Conditions with sticky table of contents. |
| `/cookies` | `src/pages/Legal/LegalPage.jsx` | Cookie Policy with sticky table of contents. |
| `*` | Redirect | Redirects unmatched paths to `/`. |

---

## 2. Environment Variables (`.env.example`)

Copy `.env.example` to `.env.local` once backend endpoints are ready:

```env
VITE_API_BASE_URL=
VITE_API_PARTNER_REQUEST_PATH=
VITE_API_GUARD_REQUEST_PATH=
```

- `VITE_API_BASE_URL`: Base origin/prefix of the backend API (trailing slashes are automatically stripped by `apiClient.js`).
- `VITE_API_PARTNER_REQUEST_PATH`: Relative endpoint path for submitting garage partnership requests.
- `VITE_API_GUARD_REQUEST_PATH`: Relative endpoint path for submitting guard account requests.

If `VITE_API_BASE_URL` or the corresponding endpoint path is empty, `isPartnerServiceConfigured()` and `isGuardServiceConfigured()` return `false`, keeping the UI safely in validated frontend-preview mode.

---

## 3. Existing Frontend Services

### `src/services/apiClient.js`
- **`isApiBaseConfigured()`**: Returns `true` when `VITE_API_BASE_URL` is non-empty.
- **`ApiError`**: Error subclass carrying `message`, `status` (HTTP status code, `0` for network/config errors), and `data` (parsed response body or underlying error).
- **`apiRequest(path, { method = "POST", body, headers = {}, signal } = {})`**:
  - Sends JSON requests with `Accept: application/json` and `Content-Type: application/json` (when `body` is provided).
  - Parses JSON or text responses.
  - Throws `ApiError` for non-2xx responses, extracting `data.message` or `data.error` if present.

### `src/services/partnerService.js`
- **`isPartnerServiceConfigured()`**: Checks `VITE_API_BASE_URL` and `VITE_API_PARTNER_REQUEST_PATH`.
- **`submitPartnerRequest(payload, options)`**: Calls `apiRequest(VITE_API_PARTNER_REQUEST_PATH, { method: "POST", body: payload, ...options })`.

### `src/services/guardService.js`
- **`isGuardServiceConfigured()`**: Checks `VITE_API_BASE_URL` and `VITE_API_GUARD_REQUEST_PATH`.
- **`submitGuardAccountRequest(payload, options)`**: Calls `apiRequest(VITE_API_GUARD_REQUEST_PATH, { method: "POST", body: payload, ...options })`.

---

## 4. Partner Registration Form & Location Data

**Component:** `src/components/JoinForm/JoinForm.jsx`  
**Validation:** `validatePartnerForm` in `src/utils/validation.js`

### Payload Structure Sent by Frontend
```json
{
  "name": "string (min 2 chars, trimmed)",
  "phone": "string (8-15 digits, valid phone chars, trimmed)",
  "email": "string (valid email format, trimmed)",
  "garageName": "string (required, trimmed)",
  "address": "string (required, reverse-geocoded or manually entered)",
  "latitude": 26.5594,
  "longitude": 31.6957,
  "spots": 40,
  "type": "covered | open"
}
```

### Garage Location Selection (`GarageMapPicker`)
- Powered by Leaflet (`1.9.4`, loaded dynamically from `unpkg.com`) and OpenStreetMap Nominatim (`search` + `reverse` geocoding).
- Users can search by area/street, click/drag the map pin, or use browser Geolocation (`navigator.geolocation`).
- Typing manually into the address input clears previously pinned `latitude`/`longitude`, requiring the user to confirm coordinates on the map before submitting.

### UI States Handled in `JoinForm.jsx`
- `idle`: Initial state, note explains backend integration status.
- `sending`: Disables submit button and displays localized loading text.
- `demo`: Shown when `isPartnerServiceConfigured()` is `false` after validation succeeds; explicitly states this is a frontend preview only.
- `sent`: Shown after a successful `2xx` response from `submitPartnerRequest(payload)`.
- `error`: Shown when `submitPartnerRequest` throws; displays `err.message` or localized fallback error.

---

## 5. Guard Account Request Form

**Page Component:** `src/pages/GuardRequest/GuardRequestPage.jsx`  
**Validation:** `validateGuardForm` in `src/utils/validation.js`

### Payload Structure Sent by Frontend
```json
{
  "name": "string (min 2 chars, trimmed)",
  "phone": "string (8-15 digits, valid phone chars, trimmed)",
  "garage": "string (required garage name, trimmed)",
  "email": "string (optional; validated if non-empty, trimmed)",
  "notes": "string (optional, trimmed)"
}
```

### UI States Handled in `GuardRequestPage.jsx`
- `idle`: Form active with inline field-level error support (`aria-invalid`, `aria-describedby`).
- `sending`: Disables submit button while awaiting `submitGuardAccountRequest(payload)`.
- `demo`: Shown when `isGuardServiceConfigured()` is `false` after validation succeeds; explicitly clarifies that no account was created.
- `sent`: Shown after a successful `2xx` response from `submitGuardAccountRequest(payload)`.
- `error`: Displays server or network error message cleanly above the submit button.

---

## 6. Owner Dashboard Preview Data Requirements

**Component:** `src/components/OwnerDashboardPreview.jsx`  
**Sample Data File:** `src/data/sampleDashboard.js` (`SAMPLE_DASHBOARD_DATA`)

The dashboard preview currently renders illustrative sample data (`isDemo: true`) and is labeled as a concept preview in both Arabic and English. To connect a future authenticated owner dashboard endpoint, provide data matching or mapping cleanly to the following structure:

### Garage Overview & KPIs
- `garageName` (`string`) and `garageLocation` (`string`)
- `totalCapacity` (`number`): Total bays across all floors
- `occupancyRate` (`number`, `0–100`)
- `availableSpaces` (`number`)
- `occupiedSpaces` (`number`)
- `activeBookingsCount` (`number`) and `todayDelta` (`number | string`)

### Floor & Parking Space Structure
```json
{
  "floors": {
    "A": [
      { "id": "A-01", "status": "occupied", "vehicle": "Sedan · Cairo 482", "since": "08:45 AM" },
      { "id": "A-02", "status": "available", "vehicle": null, "since": null },
      { "id": "A-03", "status": "reserved", "vehicle": "Crossover · Giza 119", "since": "10:30 AM" }
    ],
    "B": [
      { "id": "B-01", "status": "available", "vehicle": null, "since": null }
    ]
  }
}
```
Supported bay `status` values: `"available" | "occupied" | "reserved"`.

### Hourly Occupancy & Recent Bookings
- `hourlyOccupancy`: Array of `{ hour: string, pct: number, cars: number }` (`pct` `0–100`)
- `recentBookings`: Array of:
  ```json
  {
    "id": "01",
    "label": "Sedan",
    "bay": "A-04",
    "time": "09:30 AM",
    "status": "confirmed | pending"
  }
  ```

---

## 7. Backend Questions Requiring Confirmation

Before wiring `.env.local` and live API calls, please confirm with the backend team:

1. **Exact Endpoint Paths & Methods**: Confirm the final URL paths for partner registration (`VITE_API_PARTNER_REQUEST_PATH`) and guard account requests (`VITE_API_GUARD_REQUEST_PATH`).
2. **Field Naming Convention**: Confirm whether the backend expects `camelCase` keys (`garageName`, `latitude`, `longitude`) or `snake_case` keys (`garage_name`, `lat`, `lng`), and whether `type` values should remain `"covered" | "open"` or mapped enums.
3. **Garage Identifier on Guard Request**: Should `garage` remain a free-text garage name string, or will the backend provide a garage code/ID lookup?
4. **Authentication / Headers / CSRF**: Are public submission endpoints open, protected by a public API key, or requiring CORS credentials/cookies?
5. **Validation & Error Response Schema**: Confirm the JSON structure for `400`/`422` field validation errors (e.g., `{ message, errors: { field: "..." } }`) so `apiClient.js` and the forms can map server-side field errors directly to inputs.
6. **Success Response Schema**: Confirm whether responses return a reference/tracking ID to display to the applicant.
7. **Owner Console Scope**: Confirm whether the live Owner Dashboard will live on a separate authenticated portal or within a future `/dashboard` route in this web app.
