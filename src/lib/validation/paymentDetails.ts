import { z } from "zod";

export const paymentIdSchema = z.string().min(1);

const paymentStateSchema = z.enum(["in_progress", "late", "completed"]);
const installmentStateSchema = z.enum(["paid", "pending", "late"]);

const installmentSummarySchema = z.object({
  id: z.string(),
  purchase_amount: z.number(),
  due_date: z.number(),
  date_paid: z.number().nullable(),
  state: installmentStateSchema,
  customer_can_postpone_until: z.string().nullable(),
});

export const detailResponseSchema = z.object({
  id: z.string(),
  state: paymentStateSchema,
  purchase_amount: z.number(),
  amount_left_to_pay: z.number(),
  payment_plan: z.array(installmentSummarySchema),
});
