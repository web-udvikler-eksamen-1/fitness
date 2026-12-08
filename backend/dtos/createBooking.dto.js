import * as z from "zod";
//zod schema: som bruges til at validere dataen der sendes med i requesten.
const CreateBookingDto = z.object({
  member_id: z.int(),
  session_id: z.int(),
});

export default CreateBookingDto;
