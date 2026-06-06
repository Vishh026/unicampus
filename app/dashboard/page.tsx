import { redirect } from "next/navigation"

/** Student workspace is role-gated on the home gateway (`/`). */
export default function DashboardPage() {
  redirect("/")
}
