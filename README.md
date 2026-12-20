# SDG 11: Waste in Our Toles

**Live site:** https://diprinsashrestha-max.github.io/SDG-11-Sustainable_cities/
**Repository:** https://github.com/diprinsashrestha-max/SDG-11-Sustainable_cities

## The SDG
SDG 11 is about cities that are safe, inclusive and sustainable. Target 11.6 covers waste management and cleaner cities.

## The local problem
In parts of Kathmandu, Bhaktapur and Lalitpur, waste is collected only once or twice a week, or not at all. People report blocked drains, water pollution and too few dustbins. I surveyed 15 residents myself to see how it looks tole by tole.

## Who it helps
Residents and ward members who want to compare toles, see where collection is weakest, and add their own tole to the survey.

## Features
- Loads 15 real survey records from `data.json` with `fetch()`
- Search by tole, district or problem, plus a problem filter that works together with it
- Sort by pickups per week or cleanliness, in both directions
- Summary line (calculated with `reduce`) that updates with every search or filter
- Save favourite places (kept in localStorage)
- "Add a place" form with JavaScript validation; new places are kept in localStorage
- Friendly messages when nothing matches or the data fails to load
- Responsive (360 px to 1280 px), keyboard friendly, built with only HTML, CSS and JavaScript

## Files
`index.html`, `style.css`, `script.js`, `data.json`, `sources.md`, `NETWORK.md`, `AI_LOG.md`, `lighthouse.png`

## Data
All records were collected by me in a short survey. See `sources.md`.
