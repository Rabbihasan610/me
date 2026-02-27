import { Outlet } from "react-router-dom"
import PublicLayout from "@/layouts/PublicLayout"

export default function App() {
  return (
    <PublicLayout>
      <Outlet />
    </PublicLayout>
  )
}