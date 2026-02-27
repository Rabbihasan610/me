import { cn } from "@/lib/utils"

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "default" | "outline" | "secondary"
}

export function Button({
    className,
    variant = "default",
    ...props
}: ButtonProps) {
    const base =
        "inline-flex items-center justify-center rounded-md text-sm font-medium transition px-4 py-2"

    const variants = {
        default: "bg-black text-white hover:bg-black/80",
        outline: "border border-gray-300 hover:bg-gray-100",
        secondary: "bg-gray-100 hover:bg-gray-200",
    }

    return (
        <button
            className={cn(base, variants[variant], className)}
            {...props}
        />
    )
}