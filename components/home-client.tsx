"use client"

import { useState } from "react"
import { City } from "@/lib/cinema-data"
import { CitySelector } from "@/components/city-selector"
import { DateSelector } from "@/components/date-selector"
import { CinemaCityShowings } from "@/components/cinema-city-showings"
import { OtherCinemas } from "@/components/other-cinemas"
import { Film, Clapperboard, RefreshCw } from "lucide-react"
import { useSWRConfig } from "swr"

interface HomeClientProps {
  initialCity: City
  initialDate: Date
}

export function HomeClient({ initialCity, initialDate }: HomeClientProps) {
  const [selectedCity, setSelectedCity] = useState(initialCity)
  const [selectedDate, setSelectedDate] = useState(initialDate)
  const { mutate } = useSWRConfig()

  const handleCityChange = (city: City) => {
    setSelectedCity(city)
  }

  const handleDateChange = (date: Date) => {
    setSelectedDate(date)
  }

  const handleRefresh = () => {
    mutate((key) => typeof key === "string" && key.startsWith("/api/cinema-city"))
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary rounded-lg">
                <Film className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">KinoHub</h1>
                <p className="text-xs text-muted-foreground">
                  Wszystkie seanse w jednym miejscu
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <CitySelector
                selectedCity={selectedCity}
                onCityChange={handleCityChange}
              />
              <button
                onClick={handleRefresh}
                className="p-2 rounded-lg hover:bg-secondary transition-colors"
                title="Odśwież"
              >
                <RefreshCw className="h-5 w-5 text-muted-foreground" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {/* Date Selector */}
        <div className="mb-8">
          <DateSelector
            selectedDate={selectedDate}
            onDateChange={handleDateChange}
          />
        </div>

        {/* Cinema City Section */}
        {selectedCity.cinemaCity && (
          <section className="mb-8">
            <CinemaCityShowings
              cinemaId={selectedCity.cinemaCity.id}
              cinemaName={selectedCity.cinemaCity.name}
              date={selectedDate}
            />
          </section>
        )}

        {/* Divider */}
        <div className="border-t border-border my-8" />

        {/* Other Cinemas Section */}
        <section>
          <OtherCinemas city={selectedCity} />
        </section>

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Clapperboard className="h-4 w-4" />
            <span>KinoHub - Agregator seansów kinowych</span>
          </div>
          <p>
            Dane z Cinema City pobierane automatycznie przez API.
            <br />
            Kliknij na godzine seansu, aby kupic bilet na stronie kina.
          </p>
        </footer>
      </main>
    </div>
  )
}
