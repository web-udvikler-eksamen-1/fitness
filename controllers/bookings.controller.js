import * as bookingsRepositpory from "../repositories/bookings.repository.js";
import HTTPError from "../errorhandling/HTTPError.js";
import CreateBookingsDto from "../dtos/bookings"; // mangler /createbookingdto.js
import bookingService from "../"; // MANGLER service

// GET /bookings/:id - henter en booking
export async function byId(req, res) {
  const id = req.params.id;
  const booking = await bookingsRepositpory.byId(id);
  if (booking) {
    // hvis booking bliver fundet
    res.status(200).json(booking); // sender booking som JSON og med status 200 (OK)
  } else {
    //hvis booking ikke bliver fundet
    throw new HTTPError(404, "Booking not found"); // hvis ikke 200, så kommer 404
  }
}

// POST /bookings - opret en ny booking
export async function create(req, res) {
  const booking = CreateBookingsDto.parse(req.body);
  const created = await bookingsRepositpory.create(booking.member_id, booking.session_id);
  res.status(201).json(created);
}

// PATCH /bookings/:id/cancel
export async function cancel(req, res) {
  const id = req.params.id;
  const booking = await bookingService.cancel(id);
  res.status(200).json(booking);
}
