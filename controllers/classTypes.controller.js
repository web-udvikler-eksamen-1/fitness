import * as classTypesRepositpory from "../repositories/classTypes.repository.js";

// GET /class_types/ - henter alle classtypes
export async function all(req, res) {
  const all = await classTypesRepositpory.all(); // kalder repository-funktion, som henter alle huse fra databasen - await venter på svar fra databasen, før vi går videre.
  res.json(all); // sender listen tilbage til clienten som JSON
}
