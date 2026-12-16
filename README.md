# Little Lemon

This is my final project for the Meta Front-End Developer course on Coursera. Little Lemon is a made-up family owned Mediterranean restaurant in Chicago, and the app is its website, where you can look at the menu highlights and book a table.

I built it with React, following the style guide and the mockups from the course.

## What it does

- Home page with a hero section, the weekly specials, customer reviews and a short "about" section
- Booking page with a form to reserve a table (date, time, number of guests and occasion)
- The available times change when you pick another date
- Form validation, so you can't send a booking with a past date or with 0 or 11 guests
- Confirmation page that shows the details of the booking
- A table with your bookings, where you can also cancel them
- Bookings are saved in the browser (localStorage), so they are still there after a refresh
- Works on desktop and mobile, with a hamburger menu on small screens

## Built with

- React 19 (create-react-app)
- React Router 6
- Plain CSS, one file for each component
- Jest and React Testing Library for the tests

## Getting started

You need Node.js (version 18 or newer) and npm installed.

```bash
git clone https://github.com/wesley-andrade/little-lemon.git
cd little-lemon
npm install
npm start
```

The app opens at [http://localhost:3000](http://localhost:3000).

### Other scripts

| Command | What it does |
|---|---|
| `npm test` | runs the tests in watch mode |
| `npm test -- --watchAll=false` | runs all the tests once |
| `npm run build` | creates the production build in the `build` folder |

## How the booking works

1. `Main` keeps the list of available times with `useReducer`. When the user changes the date in the form, the reducer asks the API for the times of that day.
2. `BookingForm` has a state for each field. The submit button is disabled while something is invalid, and the error messages show up under the fields.
3. When the form is sent, `Main` calls `submitAPI`. If it returns `true`, the booking is added to the list, saved in `localStorage` and the user goes to `/confirmed`.
4. The booking page reads the saved list and shows it in a table.

The two API functions (`fetchAPI` and `submitAPI`) come from the course and live in `public/api.js`. I couldn't load the script straight from the GitHub link in the instructions because the browser refuses to run it from there, so the file is inside the project and `public/index.html` loads it.

## Project structure

```
src/
├── components/
│   ├── BookingForm/        form, validation functions and their tests
│   ├── BookingPage/
│   ├── BookingTable/       table of bookings
│   ├── Button/
│   ├── CallToAction/       hero section
│   ├── Chicago/            about section
│   ├── ConfirmedBooking/
│   ├── CustomersSay/       reviews
│   ├── Footer/
│   ├── Header/
│   ├── HomePage/
│   ├── Main/               routes, booking state and localStorage
│   ├── MessagePage/        "coming soon" and "page not found"
│   ├── Nav/
│   └── Specials/
├── assets/                 images and icons
├── App.js
└── index.css               colors, fonts and global styles
public/
└── api.js                  fetchAPI and submitAPI from the course
```

Each component has its own folder with its `.js` and `.css` files, and the tests sit next to the code they test.

## Tests

There are tests for:

- the static text and the HTML5 attributes of the booking form
- sending the form
- the validation functions (valid and invalid cases)
- `initializeTimes` and `updateTimes`
- reading and writing the bookings in `localStorage`
- the bookings table and the confirmation page
- the navigation links and the routes

## Accessibility

- Semantic tags (`header`, `nav`, `main`, `section`, `footer`)
- Every form field has a `label` connected to it
- ARIA attributes in the menu button, the form errors and some links
- A "skip to main content" link
- The menu, the links and the form can be used with the keyboard

I also did a usability review using Nielsen's 10 heuristics. The problems I found and what I changed are in [USABILITY.md](USABILITY.md).

## Things that are not finished

- "Order Online" and "Login" only show a "coming soon" page
- `submitAPI` is a fake function from the course and always returns `true`, so bookings are only stored in the browser
- The same date and time can be booked twice, because there is no server to check it
