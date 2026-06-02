"use client"

import useSWR from "swr"
import { FilmWithShowings } from "@/lib/cinema-data"
import { MovieCard } from "@/components/movie-card"
import { format } from "date-fns"
import { Loader2 } from "lucide-react"

interface CinemaCityShowingsProps {
  cinemaId: string
  cinemaName: string
  date: Date
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function CinemaCityShowings({
  cinemaId,
  cinemaName,
  date,
}: CinemaCityShowingsProps) {
  const dateStr = format(date, "yyyy-MM-dd")
  
  const { data, error, isLoading } = useSWR(
    `/api/cinema-city?cinemaId=${cinemaId}&date=${dateStr}`,
    fetcher,
    { revalidateOnFocus: false }
  )

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <h2 className="text-xl font-semibold text-foreground">{cinemaName}</h2>
        </div>
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <span className="ml-2 text-muted-foreground">Ładowanie seansów...</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-8 text-destructive">
        Błąd podczas ładowania seansów. Spróbuj ponownie.
      </div>
    )
  }

  const films: FilmWithShowings[] = data?.films || []

  if (films.length === 0) {
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <h2 className="text-xl font-semibold text-foreground">{cinemaName}</h2>
        </div>
        <div className="text-center py-8 text-muted-foreground">
          Brak seansów na wybrany dzień
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-3 h-3 rounded-full bg-yellow-500" />
        <h2 className="text-xl font-semibold text-foreground">{cinemaName}</h2>
        <span className="text-sm text-muted-foreground">
          ({films.length} {films.length === 1 ? "film" : "filmów"})
        </span>
      </div>
      <div className="grid gap-4">
        {films.map((film: FilmWithShowings) => (
          <MovieCard key={film.movie.id} film={film} cinemaName={cinemaName} />
        ))}
      </div>
    </div>
  )
}
