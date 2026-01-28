"use server";

import { analyzeRequirements } from "@/ai/flows/ai-business-requirements-analyzer";
import { z } from "zod";

const consultationSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  company: z.string().min(2, { message: "Company name must be at least 2 characters." }),
  requirements: z
    .string()
    .min(50, { message: "Please describe your requirements in at least 50 characters." })
    .max(5000, { message: "Requirements cannot exceed 5000 characters." }),
});

export type ConsultationFormState = {
  success: boolean;
  message: string;
  data: {
    recommendations: string;
    summary: string;
  } | null;
};

export async function handleConsultation(
  prevState: ConsultationFormState,
  formData: FormData
): Promise<ConsultationFormState> {
  
  const rawFormData = {
    name: formData.get("name"),
    email: formData.get("email"),
    company: formData.get("company"),
    requirements: formData.get("requirements"),
  };

  const validatedFields = consultationSchema.safeParse(rawFormData);

  if (!validatedFields.success) {
    return {
      success: false,
      message: "Invalid form data. Please check your inputs.",
      data: null,
    };
  }

  try {
    const result = await analyzeRequirements({
      businessRequirements: validatedFields.data.requirements,
    });

    return {
      success: true,
      message: "Analysis complete.",
      data: result,
    };
  } catch (error) {
    console.error("AI analysis failed:", error);
    return {
      success: false,
      message: "An error occurred during the analysis. Please try again later.",
      data: null,
    };
  }
}
