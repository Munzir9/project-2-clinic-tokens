# plan.md: HOW we will build it

## Files
(What does each file do?)
- index.html: the page. Shows the booking form, cancel input, call-next button, and the token list. Loads logic.js first, then ui.js, with normal <script> tags (not type="module").
- logic.js: the rules only. Holds createClinic({ limit, tokens }) which returns book, cancel, callNext, getTokens. It must not touch the page or localStorage. It receives saved data through createClinic({ tokens }).
- ui.js: the buttons and saving. Handles clicks, reads inputs, calls logic.js functions, shows results and error messages on the page, and saves/loads data with localStorage under key "clinicTokens". ui.js does NOT do name/phone format validation — that lives in logic.js (book). ui.js only displays the error message returned by logic.js. After every successful action, ui.js saves the result of getTokens() to localStorage. ui.js does not exist yet; it will be created after the specs are ready.
- tests.js: given tests T1 to T8. Do not change tests T1 to T8 in tests.js, tests.html or test-tool.js.

## Data
(What do we save, and what does it look like?)
- Saved in localStorage under key "clinicTokens".
- Shape: an array of token objects: [{ token: 1, name: "...", phone: "...", status: "waiting" }]. Status is "waiting", "called" or "cancelled". Cancelled tokens stay in the list and are never deleted.

## Functions
(Which function follows which rule?)
- createClinic({ limit, tokens }): sets up the clinic. limit defaults to 20 if not given. tokens is saved data. Both optional.
- book({ name, phone }): follows R1, R2, R3, R8. Check order: R1 (empty), then R1 (format), then R2, then R3, then R8. Name and phone format validation lives in logic.js, not ui.js. ui.js only shows the error message. Returns { ok: true, token } or { ok: false, error }.
- cancel(token): follows R4. Only waiting tokens can be cancelled; cancelled numbers never reused. Returns { ok: true } or { ok: false, error }.
- callNext(): follows R5. Picks the lowest waiting token and marks it called. Returns { ok: true, token } or { ok: false, error }.
- getTokens(): returns the full list [{ token, name, phone, status }] so the page can show all tokens.
- No function names change.
- The waiting room limit 10 is a constant in logic.js.

## How we will test
- Run the given tests T1 to T8 in tests.js. Do not change tests.js, tests.html or test-tool.js.
- Hand check for R7: refresh the page and confirm the saved tokens are still there.
