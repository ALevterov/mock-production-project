import React from "react";
import {createRoot} from "react-dom/client";
import App from "./App";
import {BrowserRouter} from "react-router";
import ThemeProvider from "./theme/ThemeProvider";

const domNode: HTMLElement | null = document.getElementById('root')

if (!domNode) {
    throw new Error("No root node found");
}

const root = createRoot(
    domNode
)

const app = (
    <BrowserRouter>
        <ThemeProvider>
            <App />
        </ThemeProvider>
    </BrowserRouter>
)
root.render(app);