import { z } from 'zod';

export const salonSlugSchema = z
  .string()
  .min(2)
  .max(60)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

export const ghanaPhoneSchema = z
  .string()
  .regex(/^(?:\+233|0)(?:2[0-9]|5[0-9])[0-9]{7}$/);

export const currencyAmountSchema = z.number().finite().nonnegative();
