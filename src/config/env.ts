type RuntimeEnv = {
  VITE_API_URL: string
}

function requireEnv(value: string | undefined, name: string): string {
  if (!value) {
    throw new Error(`Missing required env: ${name}`)
  }
  return value
}

export const env: RuntimeEnv = {
  VITE_API_URL: requireEnv(
    window._env_?.VITE_API_URL ?? import.meta.env.VITE_API_URL,
    "VITE_API_URL"
  ),
}
