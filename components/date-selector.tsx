"use client"

import { format, addDays } from "date-fns"
import { pl } from "date-fns/locale"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface DateSelectorProps {
  selectedDate: Date
  onDateChange: (date: Date) => void
}

export function DateSelector({ selectedDate, onDateChange }: DateSelectorProps) {
  const today = new Date()
  const dates = Array.from({ length: 7 }, (_, i) => addDays(today, i))

  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {dates.map((date) => {
        const isSelected =
          format(date, "yyyy-MM-dd") === format(selectedDate, "yyyy-MM-dd")
        const dayName = format(date, "EEE", { locale: pl })
        const dayNumber = format(date, "d", { locale: pl })
        const monthName = format(date, "MMM", { locale: pl })

        return (
          <Button
            key={date.toISOString()}
            variant={isSelected ? "default" : "secondary"}
            className={cn(
              "flex flex-col h-auto py-2 px-4 min-w-[70px]",
              isSelected && "bg-primary text-primary-foreground"
            )}
            onClick={() => onDateChange(date)}
          >
            <span className="text-xs uppercase">{dayName}</span>
            <span className="text-lg font-bold">{dayNumber}</span>
            <span className="text-xs">{monthName}</span>
          </Button>
        )
      })}
    </div>
  )
}
