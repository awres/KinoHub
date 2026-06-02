export interface City {
  id: string
  name: string
  cinemaCity?: {
    id: string
    name: string
  }
  multikino?: {
    url: string
    name: string
  }
  helios?: {
    url: string
    name: string
    citySlug: string
  }
}

export const cities: City[] = [
  {
    id: "krakow",
    name: "Kraków",
    cinemaCity: { id: "1076", name: "Cinema City Bonarka" },
    multikino: { url: "https://multikino.pl/repertuar/krakow", name: "Multikino Kraków" },
    helios: { url: "https://www.helios.pl/krakow/kino-helios/repertuar", name: "Helios Kraków", citySlug: "krakow" },
  },
  {
    id: "warszawa",
    name: "Warszawa",
    cinemaCity: { id: "1062", name: "Cinema City Arkadia" },
    multikino: { url: "https://multikino.pl/repertuar/warszawa", name: "Multikino Warszawa" },
    helios: { url: "https://www.helios.pl/warszawa/kino-helios/repertuar", name: "Helios Warszawa", citySlug: "warszawa" },
  },
  {
    id: "wroclaw",
    name: "Wrocław",
    cinemaCity: { id: "1065", name: "Cinema City Wroclavia" },
    multikino: { url: "https://multikino.pl/repertuar/wroclaw", name: "Multikino Wrocław" },
    helios: { url: "https://www.helios.pl/wroclaw/kino-helios/repertuar", name: "Helios Wrocław", citySlug: "wroclaw" },
  },
  {
    id: "poznan",
    name: "Poznań",
    cinemaCity: { id: "1067", name: "Cinema City Kinepolis" },
    multikino: { url: "https://multikino.pl/repertuar/poznan", name: "Multikino Poznań" },
    helios: { url: "https://www.helios.pl/poznan/kino-helios/repertuar", name: "Helios Poznań", citySlug: "poznan" },
  },
  {
    id: "gdansk",
    name: "Gdańsk",
    cinemaCity: { id: "1072", name: "Cinema City Krewetka" },
    multikino: { url: "https://multikino.pl/repertuar/gdansk", name: "Multikino Gdańsk" },
    helios: { url: "https://www.helios.pl/gdansk/kino-helios/repertuar", name: "Helios Gdańsk", citySlug: "gdansk" },
  },
  {
    id: "katowice",
    name: "Katowice",
    cinemaCity: { id: "1029", name: "Cinema City Punkt 44" },
    multikino: { url: "https://multikino.pl/repertuar/katowice", name: "Multikino Katowice" },
    helios: { url: "https://www.helios.pl/katowice/kino-helios/repertuar", name: "Helios Katowice", citySlug: "katowice" },
  },
  {
    id: "lodz",
    name: "Łódź",
    cinemaCity: { id: "1080", name: "Cinema City Manufaktura" },
    multikino: { url: "https://multikino.pl/repertuar/lodz", name: "Multikino Łódź" },
    helios: { url: "https://www.helios.pl/lodz/kino-helios/repertuar", name: "Helios Łódź", citySlug: "lodz" },
  },
  {
    id: "lublin",
    name: "Lublin",
    cinemaCity: { id: "1085", name: "Cinema City Lublin Plaza" },
    multikino: { url: "https://multikino.pl/repertuar/lublin", name: "Multikino Lublin" },
    helios: { url: "https://www.helios.pl/lublin/kino-helios/repertuar", name: "Helios Lublin", citySlug: "lublin" },
  },
  {
    id: "szczecin",
    name: "Szczecin",
    cinemaCity: { id: "1086", name: "Cinema City Galaxy" },
    multikino: { url: "https://multikino.pl/repertuar/szczecin", name: "Multikino Szczecin" },
    helios: { url: "https://www.helios.pl/szczecin/kino-helios/repertuar", name: "Helios Szczecin", citySlug: "szczecin" },
  },
  {
    id: "bydgoszcz",
    name: "Bydgoszcz",
    cinemaCity: { id: "1068", name: "Cinema City Focus" },
    multikino: { url: "https://multikino.pl/repertuar/bydgoszcz", name: "Multikino Bydgoszcz" },
    helios: { url: "https://www.helios.pl/bydgoszcz/kino-helios/repertuar", name: "Helios Bydgoszcz", citySlug: "bydgoszcz" },
  },
]

export interface Movie {
  id: string
  name: string
  posterLink: string
  length: number
  genres: string[]
  releaseYear: string
  link: string
}

export interface Showing {
  id: string
  time: string
  bookingLink: string
  is3D: boolean
  isIMAX: boolean
  isDubbed: boolean
  isSubtitled: boolean
  screenName: string
}

export interface FilmWithShowings {
  movie: Movie
  showings: Showing[]
}
