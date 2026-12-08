import * as sessionsRepository from "../repositories/sessions.repository.js";
import HTTPError from "../errorhandling/HTTPError.js";

// henter alle sessions
export async function all() {
  return await sessionsRepository.all();
}

// henter én session
export async function byId(id) {
  const session = await sessionsRepository.byId(id);
  if (!session) {
    throw new HTTPError(404, "Session findes ikke");
  }
  return session;
}

// henter sessions efter holdtype
export async function byClassType(classTypeId) {
  return await sessionsRepository.byClassType(classTypeId);
}

// henter hvem der har booket en session
export async function bookings(id) {
  return await sessionsRepository.bookings(id);
}
