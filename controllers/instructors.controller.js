import * as instructorService from "../services/instructors.service.js";

export async function byId(req, res) {
  const instructor = await instructorService.byId(req.params.id);
  res.status(200).json(instructor);
}

export async function all(req, res) {
  const instructors = await instructorService.all();
  res.status(200).json(instructors);
}
