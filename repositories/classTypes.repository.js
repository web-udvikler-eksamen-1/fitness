import pool from "../database/db.js";

// henter alle classtypes
export async function all() {
  // gør funktionen tilgængelig for app.js
  const result = await pool.query("SELECT * FROM class_types"); // henter alle kolonner fra class_types
  return result.rows; // Returnere en liste med alle rækker til funktionen
}
