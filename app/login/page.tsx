"use client";

import Login from "@/components/views/Login";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = (email: string, userType: "professional" | "client") => {
    // Aquí podrías guardar el usuario en contexto o cookie si quieres mantenerlo
    router.push("/dashboard");
  };

  /**   const handleLogin = (email: string, userType: UserType) => {
    setUser({ email, type: userType });
    if (userType === 'professional') {
      setCurrentPage('dashboard');
    } else {
      // For clients, we could redirect to a client dashboard or directory
      alert('Client dashboard coming soon! For now, showing professional dashboard.');
      setCurrentPage('dashboard');
    }
  }; */

  const handleShowSignup = () => {
    router.push("/signup");
  };

  /**  const handleShowSignup = () => {
    setCurrentPage('signup');
  }; */

  return (
    <Login onLogin={handleLogin} onShowSignup={handleShowSignup} />
  );
}