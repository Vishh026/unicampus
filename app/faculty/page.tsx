"use client"

import { useRouter } from "next/navigation"
import { FacultyDashboard } from "@/components/faculty/faculty-dashboard"

/** Faculty broadcast console; sign-out returns to the unified auth gateway. */
export default function FacultyPage() {
  const router = useRouter()

  return <FacultyDashboard onLogout={() => router.replace("/")} />
}
