import { useEffect, useState } from "react"

import type { Toaster as ToasterImpl } from "@/components/ui/zujian/toast"

const Toaster = () => {
  const [Impl, setImpl] = useState<typeof ToasterImpl | null>(null)

  useEffect(() => {
    let closed = false

    const load = async () => {
      try {
        const module = await import("@/components/ui/zujian/toast")
        if (!closed) {
          setImpl(() => module.Toaster)
        }
      } catch (error) {
        console.error("The toaster failed to load", error)
      }
    }

    void load()

    return () => {
      closed = true
    }
  }, [])

  return Impl ? <Impl /> : null
}

export { Toaster }
