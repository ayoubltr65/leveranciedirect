import { z } from "zod";

export const deliveryEmailSchema = z
  .string()
  .trim()
  .min(1, "Vul je e-mailadres in.")
  .max(255, "Je e-mailadres mag maximaal 255 tekens bevatten.")
  .email("Vul een geldig e-mailadres in.");
