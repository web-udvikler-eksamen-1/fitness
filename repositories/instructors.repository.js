import pool from "../database/db.js";

// GET alle instruktører (uden kvalifikationer)
export async function all() {
  const result = await pool.query(/*sql*/ `SELECT * FROM instructors
             ORDER BY first_name, last_name`); // Henter alle instruktører sorteret efter navn
  return result.rows;
}

// GET én instruktør med kvalifikationer
export async function byId(id) {
  const result = await pool.query(
    /*sql*/ `SELECT i.*, STRING_AGG(ct.class_name, ', ') AS qualifications
             FROM instructors i
             LEFT JOIN instructor_qualifications iq ON iq.instructor_id = i.id
             LEFT JOIN class_types ct ON ct.id = iq.class_type_id
             WHERE i.id = $1
             GROUP BY i.id`,
    [id],
  ); // LEFT JOIN via junction-tabellen, STRING_AGG samler holdtyperne til én tekst med komma imellem. Hvis instruktøren ikke har kvalifikationer, returneres NULL.
  return result.rows[0]; // én instruktør, eller undefined hvis id ikke findes
}
