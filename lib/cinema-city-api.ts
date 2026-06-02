import { FilmWithShowings } from "@/lib/cinema-data"

const CINEMA_CITY_BASE_URL = "https://www.cinemacity.pl/pl/data-api-service/v1"

export async function getCinemaCityShowings(
  cinemaId: string,
  date: string
): Promise<FilmWithShowings[]> {
  try {
    // Get films
    const filmsResponse = await fetch(
      `${CINEMA_CITY_BASE_URL}/quickbook/10103/film-events/in-cinema/${cinemaId}/at-date/${date}?attr=&lang=pl_PL`,
      { next: { revalidate: 300 } }
    )

    if (!filmsResponse.ok) {
      console.error("[v0] Cinema City API error:", filmsResponse.status)
      return []
    }

    const data = await filmsResponse.json()

    const filmsMap = new Map<string, FilmWithShowings>()

    // Process films
    if (data.body?.films) {
      for (const film of data.body.films) {
        filmsMap.set(film.id, {
          movie: {
            id: film.id,
            name: film.name,
            posterLink: film.posterLink || "",
            length: film.length || 0,
            genres: film.genres || [],
            releaseYear: film.releaseYear || "",
            link: film.link || `https://www.cinemacity.pl/filmy/${film.id}`,
          },
          showings: [],
        })
      }
    }

    // Process events (showings)
    if (data.body?.events) {
      for (const event of data.body.events) {
        const film = filmsMap.get(event.filmId)
        if (film) {
          film.showings.push({
            id: event.id,
            time: event.eventDateTime,
            bookingLink: event.bookingLink || `https://www.cinemacity.pl/booking/${event.id}`,
            is3D: event.attributeIds?.includes("3d") || false,
            isIMAX: event.attributeIds?.includes("imax") || false,
            isDubbed: event.attributeIds?.includes("dubbed") || false,
            isSubtitled: event.attributeIds?.includes("subbed") || event.attributeIds?.includes("original-lang") || false,
            screenName: event.auditorium || "",
          })
        }
      }
    }

    // Sort showings by time
    for (const film of filmsMap.values()) {
      film.showings.sort((a, b) => a.time.localeCompare(b.time))
    }

    // Return films that have showings, sorted by name
    return Array.from(filmsMap.values())
      .filter((f) => f.showings.length > 0)
      .sort((a, b) => a.movie.name.localeCompare(b.movie.name))
  } catch (error) {
    console.error("[v0] Error fetching Cinema City data:", error)
    return []
  }
}
