import * as bookingsRepositpory from "../repositories/bookings.repository.js";
import * as memberService from "../services/members.service.js";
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
  const member = await memberService.byId(member_id);
  if (Number(member.active_bookings) >= Number(member.max_active_bookings)) {
    throw new HTTPError(409, "Du har nået dit maksimale antal bookinger");
  }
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
