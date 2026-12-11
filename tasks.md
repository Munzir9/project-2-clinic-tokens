# tasks.md: small steps in order

Write 5 to 8 tasks. Each one needs its rule numbers and a check.
Every rule R1 to R7 must be in at least one task.

- [ ] Task 1 (R1): Create logic.js with createClinic({ limit, tokens }) returning book, cancel, callNext, getTokens. Book validates name and phone are present and not whitespace-only; tokens start at 1 and go up by 1. Check: book with valid input returns { ok: true, token: 1 }; book with empty or whitespace-only name or phone returns { ok: false, error }.
- [ ] Task 2 (R2): In book, refuse if the phone already has a waiting token; allow re-booking after a token is called or cancelled. Check: two bookings with same phone while first is waiting → second refused; after first is called or cancelled → new booking allowed with a new token number.
- [ ] Task 3 (R3): In book, refuse when waiting + called >= limit (default 20). Cancelled tokens do not count toward the limit. Check: book until limit reached → next booking refused; cancelled tokens do not block booking.
- [ ] Task 4 (R4): In cancel, only allow cancelling a waiting token; refuse if token doesn't exist, is already called, is already cancelled, or has an invalid value. Cancelled tokens stay in the list and are never reused; next token is always max + 1. Check: cancel waiting token → ok; cancel called/cancelled/nonexistent/invalid token → refused; a cancelled number is never given again.
- [ ] Task 5 (R5): Implement callNext to pick the lowest waiting token and mark it called; refuse if nobody is waiting. Check: callNext returns the lowest waiting token; callNext with none waiting returns { ok: false, error }. A called token stays called for the day.
- [ ] Task 6 (R6): Every refusal returns { ok: false, error: "clear message" } and changes nothing; ui.js shows the error message on the page. Check: refused calls return the error shape and the data is unchanged; the error appears on the page.
- [ ] Task 7 (R7): Implement getTokens returning all tokens with status; save to localStorage key "clinicTokens" in ui.js and load on start; empty localStorage starts fresh. Check: data survives page refresh; logic.js never touches localStorage or the page.
