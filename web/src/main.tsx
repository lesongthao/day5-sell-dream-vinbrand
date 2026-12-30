import "@mantine/core/styles.css";
import "./styles/globals.css";

import { MantineProvider, createTheme } from "@mantine/core";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";

const theme = createTheme({
  fontFamily: "Inter, Be Vietnam Pro, system-ui, sans-serif",
  primaryColor: "teal",
  defaultRadius: "md",
});

const rootEl = document.getElementById("root");
if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      <MantineProvider theme={theme} defaultColorScheme="light">
        <App />
      </MantineProvider>
    </StrictMode>,
  );
}
