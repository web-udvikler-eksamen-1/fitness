import * as memberService from "../services/members.service.js";
import UpdateMemberDto from "../dto/UpdateMemberDto.js"; 

// GET /members/:id - henter et medlem
export async function byId(req, res) {
  const member = await memberService.byId(req.params.id);
  res.status(200).json(member);
}


// GET /members - henter alle medlemmer
export async function all(req, res) {
  const members = await memberService.all();
  res.status(200).json(members);
}


// PUT /members/:id - ret email og telefon på et medlem
export async function update(req, res) {
  const memberId = req.params.id;
  const updatedMemberData = UpdateMemberDto.parse(req.body); // validerer body med zod
  const updatedMember = await memberService.update(memberId, updatedMemberData);
  res.status(200).json(updatedMember);
}

//Get hent alle bookinger for et medlem
export async function bookingsByMemberId(req, res) {
  const memberId = req.params.id; // Hent memberId fra URL-parameter som /members/:id/bookings
  const bookings = await memberService.bookingsByMemberId(memberId);
  res.status(200).json(bookings);
}   

   // DELETE /members/:id - sletter et medlem
export async function remove(req, res) {
  await memberService.remove(req.params.id);
  res.status(204).end(); // 204 = slettet, ingen indhold at sende tilbage
}


