import pool from "../database/db.js";

// henter alle bookings
export async function all() {
  // gør funktionen tilgængelig for app.js
  const result = await pool.query("SELECT * FROM bookings"); // henter alle kolonner fra bookings
  return result.rows; // Returnere en liste med alle rækker til funktionen
}

// Henter én booking
export async function byId(id) {
  const one = await pool.query(/*sql*/ `SELECT * FROM bookings WHERE id = $1`, [id]);
  if (one.rowCount === 0) {
    // antallet af rækker databasen fandt, 0 betyder at der ikke findes en booking med det id
    return null; // returnerer null så app.js ved at booking ikke blev fundet
  } else {
    return one.rows[0]; // Der blev fundet en rækker, og booking returneres som et objekt.
  }
}

// Opretter en ny booking
export async function create(member_id, session_id) {
  const created = await pool.query(/*sql*/ `INSERT INTO bookings (member_id, session_id, status) VALUES ($1, $2, 'booked') RETURNING *`, [member_id, session_id]); // opret en ny række i tabellen bookings
  return created.rows[0]; // den nye række kommer til at ligge først
}

// PATCH /bookings/:id/cancel
export async function cancel(id) {
  const cancelled = await pool.query(/*sql*/ `UPDATE bookings SET status = 'cancelled' WHERE id = $1 RETURNING *`, [id]);
  return cancelled.rows[0]; // den eksisterende række kommer opdateres
}
