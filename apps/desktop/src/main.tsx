import React from "react";
import { createRoot } from "react-dom/client";
import { OperatorPrototype } from "@personal-skydive/ui";

const element = document.getElementById("root");
if (!element) throw new Error("The application root element was not found.");

const surface = new URLSearchParams(window.location.search).get("surface") === "web" ? "web" : "desktop";

createRoot(element).render(
  <React.StrictMode>
    <OperatorPrototype surface={surface} />
  </React.StrictMode>
);
