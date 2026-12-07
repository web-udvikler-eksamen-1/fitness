import pool from "../database/db.js";

// GET alle medlemmer med navnet på deres medlemskab
export async function all() {
  const result = await pool.query(/*sql*/ `SELECT m.*, mt.membership_name 
             FROM members m
             JOIN membership_types mt ON mt.id = m.membership_type_id
             ORDER BY m.first_name, m.last_name`); // JOIN så vi får medlemskabets navn med
  return result.rows;
}

// GET ét medlem med medlemskab og antal aktive fremtidige bookinger
export async function byId(id) {
  const result = await pool.query(
    /*sql*/ `SELECT m.*, mt.membership_name, mt.max_active_bookings,
               (SELECT COUNT(*)
                FROM bookings b
                JOIN sessions s ON s.id = b.session_id
                WHERE b.member_id = m.id
                  AND b.status = 'booked'
                  AND s.starts_at > NOW()) AS active_bookings 
             FROM members m
             JOIN membership_types mt ON mt.id = m.membership_type_id
             WHERE m.id = $1`,
    [id],
  ); // subquery tæller medlemmets aktive bookinger på fremtidige hold ">" betyder tæller bookings der starter senere end nu
  return result.rows[0];
}

// GET alle bookinger for ét medlem med holdets oplysninger. både fremtidige og tidligere bookinger, nyeste først
export async function bookingsByMemberId(memberId) {
  const result = await pool.query(
    /*sql*/ `SELECT b.id, b.status, b.booked_at,
                    s.id AS session_id, s.starts_at,
                    ct.class_name, r.room_name
             FROM bookings b
             JOIN sessions s     ON s.id = b.session_id
             JOIN class_types ct ON ct.id = s.class_type_id
             JOIN rooms r        ON r.id = s.room_id
             WHERE b.member_id = $1
             ORDER BY s.starts_at DESC`,
    [memberId],
  ); // nyeste hold først med order by s.starts_at DESC
  return result.rows;
}

// PUT opdater email og telefon
export async function update(id, member) {
  const result = await pool.query(
    /*sql*/ `UPDATE members
             SET email = $1, phone = $2
             WHERE id = $3 RETURNING *`,
    [member.email, member.phone, id],
  ); // kun email og phone kan ændres
  return result.rows[0];
}

// DELETE slet et medlem
export async function remove(id) {
  const result = await pool.query(/*sql*/ `DELETE FROM members WHERE id = $1`, [id]); // rowCount: 1 = slettet, 0 = fandtes ikke
  return result.rowCount;
}

// Hjælpefunktion til servicen: findes e-mailen allerede hos et andet medlem?
export async function emailTakenByOther(email, memberId) {
  const result = await pool.query(/*sql*/ `SELECT id FROM members WHERE email = $1 AND id <> $2`, [email, memberId]);
  return result.rowCount > 0;
}
