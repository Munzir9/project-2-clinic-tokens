# spec.md: WHAT we are building

## Goal
A simple page for a small clinic so patients get a token number instead of crowding the desk, and staff can call the next patient. Patients book with a name and phone number, can cancel a waiting token, and all tokens are shown with their status: waiting, called, or cancelled.

## Features
- Book a token (name, phone)
- Cancel a token
- Call the next patient
- Show all tokens with their status: waiting, called or cancelled

## Rules
(Use the same numbers as client-brief.md.)
- R1: A booking needs a name and a phone number. Name: only letters (any language), spaces and digits, at least one letter. Symbols like @ # $ are refused. Phone: only digits and "-", at least one digit. Tokens start at 1 and go up by 1.
- R2: One phone number cannot have two waiting tokens. After being called or cancelled, the patient can book again.
- R3: The daily limit is 20 patients. Cancelled tokens do not count. Called patients do count.
- R4: Only a waiting token can be cancelled. A cancelled number is never used again.
- R5: "Call next" picks the lowest waiting token and marks it called.
- R6: If something is refused, or nobody is waiting, nothing changes and the page shows a clear message.
- R7: The data is still there after refreshing the page.
- R8: At most 10 tokens can be waiting at the same time. If 10 are already waiting, a new booking is refused with a clear message. Called and cancelled tokens do not count towards this number. The daily limit R3 stays at 20.

## Edge cases
(What can go wrong? What should the app do then?)
Booking (book):
- Name missing or whitespace-only → refuse { ok: false, error: "..." } (R1)
- Phone missing or whitespace-only → refuse { ok: false, error: "..." } (R1)
- Phone already has a waiting token → refuse { ok: false, error: "..." } (R2)
- Same phone can book again after its token is called or cancelled → allowed (R2)
- Limit reached (waiting + called >= limit) → refuse { ok: false, error: "..." } (R3)
- Waiting room full (10 waiting tokens) → refuse { ok: false, error: "..." } (R8). Called and cancelled tokens do not count towards the 10.
- R3 still applies on top of R8: both limits are checked independently.
- Name format invalid (symbols like @ # $, or no letter after trim) → refuse { ok: false, error: "..." } (R1). Example: "9@34567" as a name is refused; "Patient 1" is accepted.
- Phone format invalid (letters or other symbols, or no digit after trim) → refuse { ok: false, error: "..." } (R1).
- Different error message for a bad name and a bad phone (R1, R6)
- Refused booking changes nothing (R6)
- createClinic with no arguments → limit defaults to 20
- Token number is always max(all existing tokens) + 1; cancelled numbers never reused (R4)
- Book check order: R1 (empty), then R1 (format), then R2, then R3, then R8.

Cancelling (cancel):
- Token number does not exist → refuse { ok: false, error: "..." } (R4, R6)
- Token already "called" → refuse { ok: false, error: "..." } (R4)
- Token already "cancelled" → refuse { ok: false, error: "..." } (R4)
- Invalid token value (negative, zero, non-number, non-integer) → refuse { ok: false, error: "..." } (R4, R6)
- Cancelled tokens stay in the list with status "cancelled", never deleted or reused (R4)

Calling next (callNext):
- Nobody waiting → refuse { ok: false, error: "..." } (R5, R6)
- Picks the lowest waiting token and marks it "called" (R5)
- A called token stays "called" for the day; cannot be reset or called again

General:
- Every refusal changes nothing and returns { ok: false, error: "clear message" } (R6)
- logic.js returns { ok: false, error } and ui.js shows the message on the page (R6)
- Data saved under localStorage key "clinicTokens"; only ui.js touches localStorage or the page (R7)
- Empty localStorage on first visit → start fresh (R7)
- logic.js receives saved tokens via createClinic({ tokens }); never touches localStorage or the page (R7)
- getTokens returns all tokens with their status; used to show all tokens on the page

## Not included
- Login, SMS, automatic new day. This version is for one day only.

## Change log
- Version 1: first version
- Version 1.1: name and phone format check. Name allows digits because the given tests T1 to T7 use names like Patient 1.
- Version 2: added R8, waiting room limit of 10.
