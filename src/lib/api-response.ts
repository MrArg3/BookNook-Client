export async function readJsonResponse(response: Response): Promise<unknown> {
  const body = await response.text()
  const preview = body.slice(0, 300)

  if (!response.ok) {
    throw new Error(
      `API request failed with ${response.status} ${response.statusText}: ${preview}`
    )
  }

  try {
    return JSON.parse(body) as unknown
  } catch {
    const contentType = response.headers.get("content-type") ?? "unknown"
    throw new Error(
      `Expected a JSON response but received ${contentType}: ${preview}`
    )
  }
}
