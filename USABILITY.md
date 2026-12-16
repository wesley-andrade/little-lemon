# Usability evaluation: Little Lemon

Method: I went through the app using Nielsen's 10 usability heuristics, on desktop and on mobile.

Severity scale: 0 = not a problem, 1 = cosmetic, 2 = minor, 3 = major (fix first), 4 = catastrophic.

## Problems found

| # | Heuristic | Problem | Severity | Status |
|---|---|---|---|---|
| 1 | Consistency and standards | "Order Online" and "Login" took the user to the home page, and so did any address that doesn't exist | 3 | Fixed: each has its own page ("coming soon") and there is a "Page not found" page |
| 2 | User control and freedom | There was no way to cancel a booking | 3 | Fixed: "Cancel" button on every row of the table |
| 3 | Visibility of system status | The submit button started disabled and didn't say why | 3 | Fixed: the date now starts as today, so the form opens valid, and the error message shows up when something becomes invalid |
| 4 | Visibility of system status | The confirmation page didn't show the day, time and number of guests | 2 | Fixed: it shows the booking details |
| 5 | Visibility of system status | The menu didn't show which page you are on | 2 | Fixed: the current link is highlighted and has `aria-current="page"` |
| 6 | Match between system and real world | Dates were shown as `2026-12-20` | 2 | Fixed: now "Dec 20, 2026" |
| 7 | Flexibility and efficiency of use | You had to pick a date even to book for today | 2 | Fixed together with item 3 |
| 8 | Help users recover from errors | If saving to `localStorage` failed (private mode, full storage) the app crashed | 2 | Fixed: `saveBookings` uses `try/catch` |
| 9 | Help and documentation | The limit of 10 guests only showed up after the error | 1 | Fixed: hint "Up to 10 guests per booking." |
| 10 | Error prevention | The same date and time can be booked twice | 2 | **Not fixed**: it needs a server to check the bookings |
| 11 | Match between system and real world | Times use the 24h format and come in half hours from the course API | 1 | **Not fixed**: it depends on what the API returns |
| 12 | Aesthetic and minimalist design | No relevant problem | 0 | n/a |

## Improvements made

Items 1 to 9 were fixed in the code, with tests:

- `Main.js`: routes `/order`, `/login` and `*`, the `cancelBooking` function, and sending the booking data to the confirmation page.
- `MessagePage/`: simple page used for "coming soon" and "not found".
- `BookingTable/`: actions column with the "Cancel" button, and readable dates (`formatDate.js`).
- `ConfirmedBooking/`: booking details and a "Make another booking" link.
- `Nav.js`: `aria-current` on the link of the current page.
- `BookingForm.js`: the date starts as today, and there is a hint under the number of guests.
- `bookingStorage.js`: saving is protected with `try/catch`.

## Known issues

- Items 10 and 11 above.
- The online order and login pages don't really exist yet.
- `submitAPI` is a function from the course and always returns `true`.
