import * as bookingsRepositpory from "../repositories/bookings.repository.js";
import HTTPError from "../errorhandling/HTTPError.js";

// henter alle bookings
export async function all() {
  return await bookingsRepositpory.all();
}

// Henter én booking
export async function byId(id) {
  const booking = await bookingsRepositpory.byId(id);
  if (!booking) {
    //hvis booking ikke bliver fundet
    throw new HTTPError(404, "Booking findes ikke"); // hvis ikke 200, så kommer 404
  }
  return booking;
}

// Opretter en ny booking
export async function create(member_id, session_id) {
  return await bookingsRepositpory.create(member_id, session_id);
}

// Aflyser en booking
export async function cancel(id) {
  const booking = await bookingsRepositpory.cancel(id);
  if (!booking) {
    //hvis booking ikke bliver fundet
    throw new HTTPError(404, "Booking findes ikke"); // hvis ikke 200, så kommer 404
  }
  return booking;
}
