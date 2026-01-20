import { z } from "zod";

export const listResponseSchema = z.object({
  total_amount_left_to_pay: z.number(),
  payments: z.array(
    z.object({
      id: z.string(),
      created: z.number(),
      state: z.enum(["in_progress", "late", "completed"]),
      merchant_display_name: z.string(),
      purchase_amount: z.number(),
    })
  ),
});
