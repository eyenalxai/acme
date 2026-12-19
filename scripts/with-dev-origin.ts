import process from "node:process"

const args = process.argv.slice(2)
if (args.length === 0) {
  console.error("[dev-origin] Missing command to run.")
  process.exit(1)
}

const portlessUrl = process.env.PORTLESS_URL
if (portlessUrl !== undefined && portlessUrl !== "") {
  let origin: string
  try {
    origin = new URL(portlessUrl).origin
  } catch {
    console.error(`[dev-origin] Invalid PORTLESS_URL: ${portlessUrl}`)
    process.exit(1)
  }
  process.env.APP_URL = origin
  console.log(`[dev-origin] ${origin}`)
}

const child = (() => {
  try {
    return Bun.spawn(args, {
      env: process.env,
      stdio: ["inherit", "inherit", "inherit"],
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    console.error(`[dev-origin] Failed to start ${args[0]}: ${message}`)
    process.exit(1)
  }
})()

process.exit(await child.exited)
