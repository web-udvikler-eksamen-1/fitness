import * as sessionsService from "../services/sessions.service.js";

// GET /sessions - henter alle sessions
export async function all(req, res) {
  if (req.query.classTypeId) {
    return classtype(req, res); // der er et classTypeId, så brug filteret
  }

  const all = await sessionsService.all();
  res.json(all); // sender listen tilbage til klienten som JSON
}

// GET /sessions/:id - henter én session
export async function byId(req, res) {
  const id = req.params.id;
  const session = await sessionsService.byId(id);
  res.status(200).json(session);
}

// GET /sessions?classTypeId=:id - henter efter holdtype
export async function classtype(req, res) {
  const classTypeId = req.query.classTypeId;
  const sessions = await sessionsService.byClassType(classTypeId);
  res.json(sessions);
}

// GET /sessions/:id/bookings - hvem har booket
export async function bookings(req, res) {
  const id = req.params.id; // henter 1 fra /sessions/1/bookings
  const result = await sessionsService.bookings(id);
  res.json(result);
}
