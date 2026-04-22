"use client";

import Homepage from "@/components/views/Homepage";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <Homepage
      onLoginClick={() => router.push("/login")}
      onJoinAsProfessional={() => router.push("/signup")}
      onBrowseProfessionals={() => router.push("/professionals")} />
  );
}