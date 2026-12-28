import React from "react";
import { createRoot } from "react-dom/client";
import { OperatorPrototype } from "@personal-skydive/ui";

const element = document.getElementById("root");
if (!element) throw new Error("The application root element was not found.");

createRoot(element).render(
  <React.StrictMode>
    <OperatorPrototype surface="desktop" />
  </React.StrictMode>
);
