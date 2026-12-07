import * as React from "react"
import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#526B56]/40 disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none",
  {
    variants: {
      variant: {
        default:
          "bg-[#526B56] text-[#F7F4ED] hover:bg-[#435947]",
        destructive:
          "bg-[#C66A47] text-[#F7F4ED] hover:bg-[#B25A38]",
        outline:
          "border border-[#D8D2C5] bg-[#FAF8F3] text-[#252820] hover:bg-[#EAE4D8]",
        secondary:
          "bg-[#EAE4D8] text-[#252820] hover:bg-[#DFD7C8]",
        ghost: "text-[#8C887F] hover:bg-[#EAE4D8]/60 hover:text-[#252820]",
        link: "text-[#526B56] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9.5 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10.5 rounded-lg px-6 text-sm",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const Button = React.forwardRef(({ className, variant, size, ...props }, ref) => {
  return (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    />
  )
})
Button.displayName = "Button"

export { Button, buttonVariants }
