import * as classTypeService from "../services/classTypes.service.js";

// GET /class_types/ - henter alle classtypes
export async function all(req, res) {
  const all = await classTypeService.all(); // henter alle class types og venter på svar fra databasen
  res.json(all); // sender listen tilbage til clienten som JSON
}
