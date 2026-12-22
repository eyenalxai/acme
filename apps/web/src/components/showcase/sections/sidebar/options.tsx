import { cn } from "@acme/ui/lib/utils"

const OptionGroup = <T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: readonly { label: string; value: T }[]
  value: T
  onChange: (value: T) => void
}) => (
  <fieldset className="flex min-w-0 flex-col gap-1.5 border-0 p-0">
    <legend className="text-xs leading-4 font-medium text-muted-foreground">{label}</legend>
    <div className="inline-flex w-fit rounded-lg bg-muted p-1">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          className={cn(
            "inline-flex h-7 items-center rounded-md px-2.5 text-xs font-medium transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
            value === option.value
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground",
          )}
          onClick={() => {
            onChange(option.value)
          }}
        >
          {option.label}
        </button>
      ))}
    </div>
  </fieldset>
)

export { OptionGroup }
