import { FilmWithShowings } from "@/lib/cinema-data"
import { format } from "date-fns"
import Image from "next/image"
import { Clock, Calendar, ExternalLink, Glasses } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface MovieCardProps {
  film: FilmWithShowings
  cinemaName: string
}

export function MovieCard({ film, cinemaName }: MovieCardProps) {
  const { movie, showings } = film

  return (
    <div className="bg-card rounded-lg overflow-hidden border border-border hover:border-primary/50 transition-colors">
      <div className="flex flex-col sm:flex-row">
        {/* Poster */}
        <div className="relative w-full sm:w-40 h-56 sm:h-auto flex-shrink-0 bg-secondary">
          {movie.posterLink ? (
            <Image
              src={movie.posterLink}
              alt={movie.name}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 160px"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
              Brak plakatu
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 p-4">
          <h3 className="text-lg font-semibold text-foreground mb-2 line-clamp-2">
            {movie.name}
          </h3>

          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-3">
            {movie.length > 0 && (
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {movie.length} min
              </span>
            )}
            {movie.releaseYear && (
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {movie.releaseYear}
              </span>
            )}
          </div>

          {movie.genres && movie.genres.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-3">
              {movie.genres.slice(0, 3).map((genre) => (
                <Badge key={genre} variant="secondary" className="text-xs">
                  {genre}
                </Badge>
              ))}
            </div>
          )}

          <p className="text-xs text-muted-foreground mb-3">{cinemaName}</p>

          {/* Showings */}
          <div className="flex flex-wrap gap-2">
            {showings.map((showing) => {
              const time = format(new Date(showing.time), "HH:mm")
              return (
                <a
                  key={showing.id}
                  href={showing.bookingLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex items-center gap-1 hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    {time}
                    {showing.is3D && <Glasses className="h-3 w-3" />}
                    {showing.isIMAX && (
                      <span className="text-[10px] font-bold">IMAX</span>
                    )}
                    <ExternalLink className="h-3 w-3 opacity-50" />
                  </Button>
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
