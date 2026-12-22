type WithClassName<T> = Omit<T, "className"> & { className?: string }

export type { WithClassName }
