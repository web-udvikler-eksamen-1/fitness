import * as z from "zod";

const UpdateMemberDto = z.object({
  email: z.email(),
  phone: z.string().min(8).max(20),
});

export default UpdateMemberDto;
