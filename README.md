# Karunadu — Karnataka Tours & Travel Website (React 18 + Vue 3)

Complete, interactive, responsive Karnataka travel booking website inspired by the modern editorial layout of your reference — featuring authentic local Karnataka photography, a signature acid-lime & deep navy palette, pastel Bento stat & feature tiles, stacked interactive package deck, full tour catalog, and a working 4-step reservation system.

Both **React 18 (Vite + Tailwind CSS)** and **Vue 3 Composition API (Vite + Tailwind CSS)** implementations are included with 1:1 visual and functional parity.

---

## Project Structure

```text
proj/
├── react-app/          # React 18 + Vite + Tailwind CSS + Lucide React (port 5173)
│   ├── public/images/  # 6 high-resolution authentic Karnataka photos
│   └── src/
│       ├── data/karnatakaData.js
│       └── components/ # 13 modular UI & booking components
└── vue-app/            # Vue 3 (<script setup>) + Vite + Tailwind CSS + Lucide Vue Next (port 5174)
    ├── public/images/  # 6 high-resolution authentic Karnataka photos
    └── src/
        ├── data/karnatakaData.js
        └── components/ # 13 modular UI & booking components
```

---

## Included Karnataka Destinations & Tour Packages

1. **Kumaraparvatha Summit Trek** — 2 Days / 1 Night (`₹4,999`)
2. **Hampi Heritage Escape** — 3 Days / 2 Nights (`₹8,499`)
3. **Mysuru Royal Palaces** — 2 Days / 1 Night (`₹5,899`)
4. **Coorg Coffee & Mist Retreat** — 3 Days / 2 Nights (`₹9,299`)
5. **Jog Falls & Malnad Cascades** — 2 Days / 1 Night (`₹5,499`)
6. **Kabini Backwaters Safari** — 2 Days / 1 Night (`₹12,999`)
7. **Mysuru & Kabini Grand Circuit** — 4 Days / 3 Nights (`₹16,499`)
8. **Coorg & Kumaraparvatha Trail** — 4 Days / 3 Nights (`₹11,999`)
9. **Hampi & Jog Falls Explorer** — 4 Days / 3 Nights (`₹12,499`)

All 6 images (`kumaraparvatha.jpg`, `hampi.jpg`, `mysuru.jpg`, `coorg-story.jpg`, `jog-falls.jpg`, `kabini.jpg`) are local assets inside each app's `public/images/` folder — no external broken links.

---

## Interactive Features

- **Dynamic Hero Spotlight** with giant `KARUNADU` watermark, inset white-framed destination card, auto-cycling controls, and frosted `4.9/5` trust badge.
- **Our Story Section** with two-tone editorial typography and overlapping pastel stat tiles (`35+`, `15+`, `12k+`, `98%`).
- **Staggered Destinations Strip** with category chips and smooth horizontal scroll arrows.
- **Interactive Stacked Package Deck** with asymmetric floating scenic thumbnails, click/arrow card cycling, and quick `Book Now` actions.
- **Why Choose Us** pastel feature cards beside a tilted rainforest showcase portrait.
- **Searchable, Filterable & Sortable Tour Catalog** (search query, category, duration, price/rating sort).
- **Package Detail Modal** with day-by-day itinerary timeline, upcoming batch dates, inclusions/exclusions, and Indian traveler reviews.
- **4-Step Booking & Reservation System**:
  - Trip options (package, date, adults/children, pickup city, room sharing, add-ons)
  - Traveler details & optional GST invoice
  - Live INR calculation, 5% GST, promo codes, **25% token reservation** vs full payment, simulated UPI/Card/NetBanking
  - Confirmation receipt with Booking ID (`KRN-2027-XXXX`) and **Print / Save Receipt** support
- **My Trips Drawer** persisted in `localStorage` — view reservations, settle remaining 75% balance, or cancel.
- **Traveler Testimonials, FAQ Accordion & Custom Trip Inquiry Form**.

### Demo Promo Codes

| Code | Discount | Rule |
| :--- | :--- | :--- |
| `KARUNADU10` | 10% off base fare | Any booking |
| `FIRSTTRIP` | ₹500 flat off | Any booking |
| `GROUP5` | 12% off base fare | 4+ travelers |

---

## How to Run Locally

> **Note:** Node.js was not detected in this environment's `PATH`. Install Node.js LTS first if you don't already have it.

### 1. Install Node.js (if needed)
On Windows PowerShell:
```powershell
winget install OpenJS.NodeJS.LTS
```
Restart your terminal after installation so `node` and `npm` are available.

### 2. Run the React 18 App
```powershell
cd react-app
npm install
npm run dev
```
Opens at `http://localhost:5173`.

### 3. Run the Vue 3 App
```powershell
cd vue-app
npm install
npm run dev
```
Opens at `http://localhost:5174`.

### Production Build
Inside either `react-app/` or `vue-app/`:
```powershell
npm run build
npm run preview
```

---

## Customization Notes

- Replace sample data (contact info, prices, batch dates, itineraries) inside `src/data/karnatakaData.js` in both apps.
- Payment processing in Step 3 is a **client-side simulation** for demo purposes and stores bookings inside browser `localStorage` (`karunadu_bookings_react_v1` / `karunadu_bookings_vue_v1`).
