# tasks.md: small steps in order

Write 5 to 8 tasks. Each one needs its rule numbers and a check.
Every rule R1 to R7 must be in at least one task.

- [x] Task 1 (R1): Write the rules in logic.js. createClinic({ limit, tokens }) returns book, cancel, callNext, getTokens. Book validates name and phone are present and not whitespace-only; tokens start at 1 and go up by 1. Check: book with valid input returns { ok: true, token: 1 }; book with empty or whitespace-only name or phone returns { ok: false, error }. (T1, T2)
- [x] Task 2 (R2): In book, refuse if the phone already has a waiting token; allow re-booking after a token is called or cancelled. Check: two bookings with same phone while first is waiting → second refused; after first is called or cancelled → new booking allowed with a new token number. (T3)
- [x] Task 3 (R3): In book, refuse when waiting + called >= limit (default 20). Cancelled tokens do not count toward the limit. Check: book until limit reached → next booking refused; cancelled tokens do not block booking. (T4)
- [x] Task 4 (R4): In cancel, only allow cancelling a waiting token; refuse if token doesn't exist, is already called, is already cancelled, or has an invalid value. Cancelled tokens stay in the list and are never reused; next token is always max + 1. Check: cancel waiting token → ok; cancel called/cancelled/nonexistent/invalid token → refused; a cancelled number is never given again. (T5, T6)
- [x] Task 5 (R5): Implement callNext to pick the lowest waiting token and mark it called; refuse if nobody is waiting. Check: callNext returns the lowest waiting token; callNext with none waiting returns { ok: false, error }. A called token stays called for the day. (T7)
- [x] Task 6 (R6): Every refusal returns { ok: false, error: "clear message" } and changes nothing. Check: refused calls return the error shape and the data is unchanged. (T8)
- [x] Task 7 (R6): Build index.html and ui.js: buttons, token list from getTokens, error message shown on the page. Check: clicking buttons updates the list; errors appear on the page.
- [ ] Task 8 (R7): Save and load with localStorage key "clinicTokens" in ui.js: after every successful action save getTokens(); load on start; empty localStorage starts fresh. Check: data survives page refresh; logic.js never touches localStorage or the page.
- [ ] Task 9 (R1): Add name and phone format validation in book (logic.js, not ui.js). Name: only letters (any language) and spaces, at least one letter. Phone: only digits and "-", at least one digit. Trim before checking. Valid examples accepted ("Ahmed Khan", "0300-1234567"). Invalid refused ("9@34567" as phone, "Ahmed" as phone). Different error message for bad name vs bad phone. Refused bookings change nothing.
