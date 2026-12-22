import { Tabs, TabsList, TabsTab } from "@acme/ui/components/tabs"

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
    <Tabs
      defaultValue={value}
      onValueChange={(next) => {
        const option = options.find((entry) => entry.value === next)
        if (option !== undefined) {
          onChange(option.value)
        }
      }}
    >
      <TabsList aria-label={label}>
        {options.map((option) => (
          <TabsTab key={option.value} value={option.value} className="h-7 px-2.5 text-xs">
            {option.label}
          </TabsTab>
        ))}
      </TabsList>
    </Tabs>
  </fieldset>
)

export { OptionGroup }
