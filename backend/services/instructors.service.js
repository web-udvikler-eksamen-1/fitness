import * as instructorsRepository from "../repositories/instructors.repository.js";
import HTTPError from "../errorhandling/HTTPError.js";

// Henter alle instruktører
export async function all() {
  return await instructorsRepository.all();
}

// Henter én instruktør med kvalifikationer – kaster 404 hvis den ikke findes
export async function byId(id) {
  const instructor = await instructorsRepository.byId(id);
  if (instructor) {
    return instructor;
  } else {
    throw new HTTPError(404, "Instructor ikke fundet");
  }
}
