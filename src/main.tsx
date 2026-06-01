import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

/**
 * Entry point của ứng dụng Smart GPA Calculator.
 * Sử dụng StrictMode để phát hiện các vấn đề tiềm ẩn trong quá trình phát triển.
 */
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
