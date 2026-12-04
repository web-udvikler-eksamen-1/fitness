import instructorService from "../services/instructors.service.js"; //ikke lavet endnu
import * as instructorsRepository from "../repositories/instructors.repository.js";
import HTTPError from "../errorhandling/HTTPError.js";

// GET /instructors/:id - henter én instruktør med kvalifikationer
export async function byId(req, res) {
  const id = req.params.id;
  const instructor = await instructorsRepository.byId(id);

  if (instructor) {
    res.status(200).json(instructor);
  } else {
    // hvis instruktør ikke bliver fundet
    throw new HTTPError(404, "Instructor ikke fundet");
  }
}

// GET /instructors - henter alle instruktører uden kvalifikationer
export async function all(req, res) {
  const instructors = await instructorsRepository.all();
  res.status(200).json(instructors);
}
