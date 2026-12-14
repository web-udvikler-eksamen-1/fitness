import pool from "../database/db.js";

// henter alle sessions
export async function all() {
  // gør funktionen tilgængelig for app.js
  const result = await pool.query(
    /*sql*/
    `SELECT s.id, s.starts_at, s.max_participants,
            ct.class_name,
            i.first_name, i.last_name,
            r.room_name,
            (SELECT COUNT(*) FROM bookings b
              WHERE b.session_id = s.id AND b.status = 'booked')::int AS booked
     FROM sessions s
     JOIN class_types ct ON ct.id = s.class_type_id
     JOIN instructors i ON i.id = s.instructor_id
     JOIN rooms r ON r.id = s.room_id
     WHERE s.starts_at >= NOW() AND s.cancelled = false
     ORDER BY s.starts_at`,
  ); // henter alle kolonner fra sessions
  return result.rows; // Returnere en liste med alle rækker til funktionen
}
// Henter én session
export async function byId(id) {
  const one = await pool.query(/*sql*/ `SELECT * FROM sessions WHERE id = $1`, [id]);
  if (one.rowCount === 0) {
    // antallet af rækker databasen fandt, 0 betyder at der ikke findes en session med det id
    return null; // returnerer null så app.js ved at sessions ikke blev fundet
  } else {
    return one.rows[0]; // Der blev fundet en rækker, og booking returneres som et objekt.
  }
}

// GET /sessions?classTypeId=:id - henter efter holdtype
export async function byClassType(classTypeId) {
  const result = await pool.query(
    /*sql*/
    `SELECT s.*, r.room_name 
    FROM sessions s 
    JOIN rooms r ON r.id = s.room_id 
    WHERE s.class_type_id = $1`,
    [classTypeId],
  );
  return result.rows;
}

// GET /sessions/:id/bookings - hvem har booket
export async function bookings(id) {
  const result = await pool.query(
    /*sql*/
    `SELECT m.*, b.id AS booking_id, b.status, b.booked_at 
    FROM bookings b 
    JOIN members m ON m.id = b.member_id 
    WHERE b.session_id = $1`,
    [id],
  );
  return result.rows;
}
