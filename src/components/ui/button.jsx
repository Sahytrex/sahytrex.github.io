import { Slot } from "@radix-ui/react-slot"
import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-3 rounded-full text-sm font-bold transition-colors cursor-pointer [&_svg]:size-4",
  { variants: { variant: {
    default: "bg-primary text-primary-foreground px-6 h-12 hover:bg-white",
    outline: "glass px-5 h-12 hover:bg-white/10",
    icon: "glass size-10 hover:text-primary",
  } }, defaultVariants: { variant: "default" } }
)

export function Button({ asChild, variant, className, ...props }) {
  const Component = asChild ? Slot : "button"
  return <Component className={cn(buttonVariants({ variant }), className)} {...props} />
}
