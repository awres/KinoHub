"use client"

import { cities, City } from "@/lib/cinema-data"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { MapPin } from "lucide-react"

interface CitySelectorProps {
  selectedCity: City
  onCityChange: (city: City) => void
}

export function CitySelector({ selectedCity, onCityChange }: CitySelectorProps) {
  return (
    <div className="flex items-center gap-2">
      <MapPin className="h-5 w-5 text-muted-foreground" />
      <Select
        value={selectedCity.id}
        onValueChange={(id) => {
          const city = cities.find((c) => c.id === id)
          if (city) onCityChange(city)
        }}
      >
        <SelectTrigger className="w-[180px] bg-card border-border">
          <SelectValue placeholder="Wybierz miasto" />
        </SelectTrigger>
        <SelectContent className="bg-card border-border">
          {cities.map((city) => (
            <SelectItem key={city.id} value={city.id}>
              {city.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
