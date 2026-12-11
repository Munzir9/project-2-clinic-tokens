function createClinic({ limit, tokens } = {}) {
  const maxLimit = limit || 20;
  const WAITING_ROOM_LIMIT = 10;
  const clinicTokens = tokens ? [...tokens] : [];

  function book({ name, phone }) {
    // R1: A booking needs a name and a phone number.
    if (!name || !name.trim()) {
      return { ok: false, error: "Name is required" };
    }
    if (!phone || !phone.trim()) {
      return { ok: false, error: "Phone is required" };
    }

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    // R1 (format): Name — only letters (any language), spaces and digits, at least one letter.
    if (!/^[\p{L}\d ]+$/u.test(trimmedName) || !/[\p{L}]/u.test(trimmedName)) {
      return { ok: false, error: "Name must contain only letters, digits and spaces" };
    }

    // R1 (format): Phone — only digits and "-", at least one digit.
    if (!/^[\d-]+$/.test(trimmedPhone) || !/\d/.test(trimmedPhone)) {
      return { ok: false, error: "Phone must contain only digits and hyphens" };
    }

    // R2: One phone number cannot have two waiting tokens.
    // After being called or cancelled, the patient can book again.
    const phoneHasWaiting = clinicTokens.some(
      t => t.phone === phone.trim() && t.status === "waiting"
    );
    if (phoneHasWaiting) {
      return { ok: false, error: "This phone number already has a waiting token" };
    }

    // R3: The daily limit is 20 patients. Cancelled tokens do not count.
    // Called patients do count. Limit check: waiting + called < limit.
    const activeCount = clinicTokens.filter(
      t => t.status === "waiting" || t.status === "called"
    ).length;
    if (activeCount >= maxLimit) {
      return { ok: false, error: "Daily limit reached" };
    }

    // R8: At most 10 tokens can be waiting at the same time.
    // Called and cancelled tokens do not count towards this number.
    const waitingCount = clinicTokens.filter(
      t => t.status === "waiting"
    ).length;
    if (waitingCount >= WAITING_ROOM_LIMIT) {
      return { ok: false, error: "Waiting room is full" };
    }

    // R1: Tokens start at 1 and go up by 1.
    const nextToken = clinicTokens.length > 0
      ? Math.max(...clinicTokens.map(t => t.token)) + 1
      : 1;

    clinicTokens.push({
      token: nextToken,
      name: trimmedName,
      phone: trimmedPhone,
      status: "waiting",
    });
    return { ok: true, token: nextToken };
  }

  function cancel(token) {
    // R4: Only a waiting token can be cancelled. Invalid value → refuse.
    if (typeof token !== "number" || !Number.isInteger(token) || token <= 0) {
      return { ok: false, error: "Invalid token number" };
    }

    const t = clinicTokens.find(x => x.token === token);
    // R4: Token does not exist → refuse.
    if (!t) {
      return { ok: false, error: "Token not found" };
    }

    // R4: Already called or cancelled → refuse.
    if (t.status !== "waiting") {
      return { ok: false, error: "Token is not waiting" };
    }

    // R4: Cancelled tokens stay in the list and are never reused.
    t.status = "cancelled";
    return { ok: true };
  }

  function callNext() {
    // R5: "Call next" picks the lowest waiting token and marks it called.
    const waiting = clinicTokens.filter(t => t.status === "waiting");
    if (waiting.length === 0) {
      return { ok: false, error: "Nobody is waiting" };
    }

    waiting.sort((a, b) => a.token - b.token);
    const next = waiting[0];
    next.status = "called";
    return { ok: true, token: next.token };
  }

  function getTokens() {
    return clinicTokens;
  }

  return { book, cancel, callNext, getTokens };
}
