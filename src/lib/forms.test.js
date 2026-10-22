import assert from "node:assert/strict";
import test from "node:test";
import { contactErrors, reservationErrors } from "./forms.js";

const today = new Date("2026-10-22T15:00:00");

test("reservation requires a future open day, a time, and 1 to 6 guests", () => {
  const empty = reservationErrors({ name: "", date: "", time: "", guests: "" }, today);
  assert.ok(empty.name && empty.date && empty.time && empty.guests);

  assert.ok(reservationErrors({ name: "Ada", date: "2026-10-21", time: "19:00", guests: "2" }, today).date);
  assert.ok(reservationErrors({ name: "Ada", date: "2026-10-26", time: "19:00", guests: "2" }, today).date);
  assert.ok(reservationErrors({ name: "Ada", date: "2026-10-23", time: "19:00", guests: "8" }, today).guests);
  assert.deepEqual(
    reservationErrors({ name: "Ada", date: "2026-10-23", time: "19:00", guests: "4" }, today),
    {},
  );
});

test("contact requires a name, a real email, and a message", () => {
  assert.ok(contactErrors({ name: "", email: "ada", message: "" }).email);
  assert.deepEqual(contactErrors({ name: "Ada", email: "ada@example.com", message: "A window table" }), {});
});
