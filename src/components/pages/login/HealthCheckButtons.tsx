import styled from "styled-components"
import Button from "@/components/reusable-ui/Button"
import { checkHealth, checkDbHealth } from "@/api/health"
import { displayToastNotification } from "@/utils/toast"
import { theme } from "@/theme/theme"

export default function HealthCheckButtons() {
    const handleHealthCheck = async () => {
        try {
            const response = await checkHealth()
            const formattedResponse = JSON.stringify(response, null, 2)
            displayToastNotification(
                `Health Check: ${formattedResponse}`,
                "success",
                { theme: "dark", autoClose: 8000 }
            )
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : "Erreur inconnue"
            displayToastNotification(
                `Erreur Health Check: ${errorMessage}`,
                "error",
                { theme: "dark", autoClose: 8000 }
            )
        }
    }

    const handleDbHealthCheck = async () => {
        try {
            const response = await checkDbHealth()
            const formattedResponse = JSON.stringify(response, null, 2)
            displayToastNotification(
                `DB Health Check: ${formattedResponse}`,
                "success",
                { theme: "dark", autoClose: 8000 }
            )
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : "Erreur inconnue"
            displayToastNotification(
                `Erreur DB Health Check: ${errorMessage}`,
                "error",
                { theme: "dark", autoClose: 8000 }
            )
        }
    }

    return (
        <HealthCheckButtonsStyled>
            <Button
                label="Connexion API"
                onClick={handleHealthCheck}
                className="health-button"
            />
            <Button
                label="Connexion DB"
                onClick={handleDbHealthCheck}
                className="db-health-button"
            />
        </HealthCheckButtonsStyled>
    )
}

const HealthCheckButtonsStyled = styled.div`
  position: absolute;
  top: 20px;
  right: 20px;
  display: flex;
  gap: ${theme.spacing.sm};
  z-index: 10;

  .health-button,
  .db-health-button {
    min-width: 120px;
  }
`
