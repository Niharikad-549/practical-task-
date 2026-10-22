export function reservationErrors(form, today = new Date()) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Enter your name.";
  if (!form.date) errors.date = "Choose a date.";
  else if (form.date < isoDate(today)) errors.date = "Choose today or a later date.";
  else if (new Date(`${form.date}T12:00:00`).getDay() === 1) errors.date = "The dining room is closed on Monday.";
  if (!form.time) errors.time = "Choose a time.";
  const guests = Number(form.guests);
  if (!form.guests) errors.guests = "Choose a party size.";
  else if (!Number.isInteger(guests) || guests < 1 || guests > 6) errors.guests = "Parties of 1 to 6 can book here.";
  return errors;
}

export function contactErrors(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Enter your name.";
  if (!form.email.trim()) errors.email = "Enter your email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = "Enter a valid email.";
  if (!form.message.trim()) errors.message = "Enter a message.";
  return errors;
}

export function isoDate(date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}
