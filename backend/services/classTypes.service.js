import * as classTypesRepositpory from "../repositories/classTypes.repository.js";

// henter alle class types
export async function all() {
  return await classTypesRepositpory.all();
}
