import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { OperatorPrototype } from "@personal-skydive/ui";
import type { NativeRuntimeState } from "@personal-skydive/ui";
import { readNativeRuntime } from "./native-bridge";

const element = document.getElementById("root");
if (!element) throw new Error("The application root element was not found.");

function DesktopEntrypoint() {
  const [nativeRuntime, setNativeRuntime] = useState<NativeRuntimeState>({ status: "loading" });
  const surface = new URLSearchParams(window.location.search).get("surface") === "web" ? "web" : "desktop";

  useEffect(() => {
    let active = true;
    void readNativeRuntime().then(snapshot => {
      if (active) setNativeRuntime(snapshot);
    });
    return () => { active = false; };
  }, []);

  return <OperatorPrototype surface={surface} nativeRuntime={nativeRuntime} />;
}

createRoot(element).render(
  <React.StrictMode>
    <DesktopEntrypoint />
  </React.StrictMode>
);
