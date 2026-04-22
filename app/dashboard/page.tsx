"use client";

import ProfessionalDashboard from "@/components/views/ProfessionalDashboard";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();

  // Simulamos el usuario logueado (luego esto irá en auth real)
  const userEmail = "sarah.chen@payemail.com";

  const handleLogout = () => {
    router.push("/login");
  };

  return (
    <ProfessionalDashboard
      userEmail={userEmail}
      onLogout={handleLogout}
    />
  );
}