import { getRequestHeaders } from "@tanstack/react-start/server"

const readCookieHeaderOnServer = (): string | null => getRequestHeaders().get("cookie")

export { readCookieHeaderOnServer }
