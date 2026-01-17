const BACKEND_URL = "http://localhost:3000"
const ROUTE_HEALTH = "/health"
const ROUTE_DB_HEALTH = "/db-health"

export const checkHealth = async (): Promise<any> => {
  const response = await fetch(`${BACKEND_URL}${ROUTE_HEALTH}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  })

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`)
  }

  return await response.json()
}

export const checkDbHealth = async (): Promise<any> => {
  const response = await fetch(`${BACKEND_URL}${ROUTE_DB_HEALTH}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  })

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`)
  }

  return await response.json()
}
