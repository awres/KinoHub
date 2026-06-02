import { HomeClient } from "@/components/home-client"
import { cities } from "@/lib/cinema-data"

export default function Home() {
  const defaultCity = cities[0] // Kraków
  const today = new Date()

  return <HomeClient initialCity={defaultCity} initialDate={today} />
}
