import * as React from "react"
import { cn } from "@/lib/utills" // Utility function to combine classNames
import { Calendar as ReactCalendar } from "react-calendar" // Assuming you use a library for the calendar UI, like react-calendar
import "react-calendar/dist/Calendar.css" // Styles for react-calendar, you can customize this as needed

const Calendar = React.forwardRef(
  ({ className, selectedDate, onChange, ...props }, ref) => {
    return (
      <div className={cn("relative", className)}>
        <ReactCalendar
          value={selectedDate}
          onChange={onChange}
          className="react-calendar w-full rounded-md border border-input p-2"
          {...props} // Pass down any other props if needed
        />
      </div>
    )
  }
)

Calendar.displayName = "Calendar"

export { Calendar }
