import * as React from "react"
import { cn } from "@/lib/utills" // Utility function to combine classNames

const PopoverContext = React.createContext({
  isOpen: false,
  toggle: () => {}
})

const Popover = React.forwardRef(({ children, className, ...props }, ref) => {
  const [isOpen, setIsOpen] = React.useState(false)

  const toggle = () => {
    setIsOpen((prevState) => !prevState)
  }

  return (
    <PopoverContext.Provider value={{ isOpen, toggle }}>
      <div className={cn("relative", className)} ref={ref} {...props}>
        {children}
      </div>
    </PopoverContext.Provider>
  )
})

Popover.displayName = "Popover"

const PopoverTrigger = React.forwardRef(({ children, className, ...props }, ref) => {
  const { toggle } = React.useContext(PopoverContext)
  return (
    <button
      className={cn("flex items-center", className)}
      onClick={toggle}
      ref={ref}
      {...props}
    >
      {children}
    </button>
  )
})

PopoverTrigger.displayName = "PopoverTrigger"

const PopoverContent = React.forwardRef(({ children, className, ...props }, ref) => {
  const { isOpen } = React.useContext(PopoverContext)

  if (!isOpen) return null

  return (
    <div
      className={cn("absolute z-10 mt-2 p-4 bg-white border rounded-md shadow-md", className)}
      ref={ref}
      {...props}
    >
      {children}
    </div>
  )
})

PopoverContent.displayName = "PopoverContent"

export { Popover, PopoverTrigger, PopoverContent }
