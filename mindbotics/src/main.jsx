import { createRoot } from "react-dom/client";
import "./index.css"
import App from "./App";
import { AuthProvider } from "./contextApi/Authcontext";
import { ThemeProvider } from "./contextApi/ThemeContext";

createRoot(document.getElementById("root")).render(
    <ThemeProvider>
        <AuthProvider>
            <App/>
        </AuthProvider>
    </ThemeProvider>
)