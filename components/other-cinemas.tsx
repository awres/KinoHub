import { City } from "@/lib/cinema-data"
import { ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

interface OtherCinemasProps {
  city: City
}

export function OtherCinemas({ city }: OtherCinemasProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-foreground">Inne kina w mieście</h2>
      <p className="text-sm text-muted-foreground">
        Poniższe kina nie mają publicznego API, ale możesz sprawdzić ich repertuar bezpośrednio na ich stronach.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        {city.multikino && (
          <a
            href={city.multikino.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <div className="bg-card border border-border rounded-lg p-4 hover:border-primary/50 transition-colors">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <h3 className="font-semibold text-foreground">Multikino</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {city.multikino.name}
                  </p>
                </div>
                <Button variant="ghost" size="sm">
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </a>
        )}

        {city.helios && (
          <a
            href={city.helios.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <div className="bg-card border border-border rounded-lg p-4 hover:border-primary/50 transition-colors">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-orange-500" />
                    <h3 className="font-semibold text-foreground">Helios</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {city.helios.name}
                  </p>
                </div>
                <Button variant="ghost" size="sm">
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </a>
        )}
      </div>
    </div>
  )
}
