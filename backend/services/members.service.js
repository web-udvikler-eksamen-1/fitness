import * as membersRepository from "../repositories/members.repository.js";
import HTTPError from "../errorhandling/HTTPError.js";

// Henter alle medlemmer
export async function all() {
  return await membersRepository.all();
}

// Henter ét medlem – 404 hvis det ikke findes
export async function byId(id) {
  const member = await membersRepository.byId(id);
  if (member) {
    return member;
  } else {
    throw new HTTPError(404, "Medlem ikke fundet");
  }
}

// Henter alle bookinger for ét medlem – 404 hvis medlemmet ikke findes
export async function bookingsByMemberId(memberId) {
  await byId(memberId); // kaster 404 hvis medlemmet ikke findes
  return await membersRepository.bookingsByMemberId(memberId);
}

// Opdaterer email og telefon
export async function update(id, data) {
  await byId(id); // 404 hvis medlemmet ikke findes

  const emailTaken = await membersRepository.emailTakenByOther(data.email, id);
  if (emailTaken) {
    throw new HTTPError(409, "E-mailen bruges allerede af et andet medlem");
  }

  return await membersRepository.update(id, data);
}

// Sletter et medlem – kun hvis det ikke har fremtidige bookinger
export async function remove(id) {
  const member = await byId(id); // 404 hvis medlemmet ikke findes

  if (Number(member.active_bookings) > 0) {
    throw new HTTPError(409, "Medlemmet har fremtidige bookinger og kan ikke slettes");
  }

  await membersRepository.remove(id);
}
