import CreateBookingsDto from "../dtos/createBooking.dto"; // mangler /createbookingdto.js
import bookingService from "../services/bookings.service.js"; // MANGLER service

// GET /bookings/:id - henter en booking
export async function byId(req, res) {
  const id = req.params.id;
  const booking = await bookingService.byId(id);
  res.status(200).json(booking); // sender booking som JSON og med status 200 (OK)
}

// POST /bookings - opret en ny booking
export async function create(req, res) {
  const booking = CreateBookingsDto.parse(req.body);
  const created = await bookingService.create(booking.member_id, booking.session_id);
  res.status(201).json(created);
}

// PATCH /bookings/:id/cancel
export async function cancel(req, res) {
  const id = req.params.id;
  const booking = await bookingService.cancel(id);
  res.status(200).json(booking);
}
