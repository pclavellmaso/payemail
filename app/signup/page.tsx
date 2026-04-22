"use client";

import ProfessionalSignupWizard from "@/components/views/ProfessionalSignupWizard";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();

  return (
    <ProfessionalSignupWizard
      onBackToHomepage={() => router.push("/login")}
    />
  );
}