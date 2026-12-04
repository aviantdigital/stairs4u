import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter } from "react-router"
import { App } from "./App"
import { RegionProvider } from "./lib/region"
import { ThemeProvider } from "./lib/theme"
import "./index.css"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <RegionProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </RegionProvider>
    </ThemeProvider>
  </StrictMode>,
)
