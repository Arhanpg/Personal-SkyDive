#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = async (name) => readFile(path.join(root, name), "utf8");
const versions = JSON.parse(await read("toolchain.versions.json"));
const pkg = JSON.parse(await read("package.json"));
const workspace = await read("pnpm-workspace.yaml");
const gradleCatalog = await read("gradle/libs.versions.toml");
const rootPackage = JSON.parse(await read("package.json"));
const wrapper = await read("gradle/wrapper/gradle-wrapper.properties");
const rust = await read("rust-toolchain.toml");
const tauriCargo = await read("apps/desktop/src-tauri/Cargo.toml");
const desktopPackage = JSON.parse(await read("apps/desktop/package.json"));

assert.equal((await read(".nvmrc")).trim(), versions.runtimes.node, "Node pin drift");
assert.equal((await read(".java-version")).trim(), versions.runtimes.java, "Java pin drift");
assert.equal(pkg.packageManager, `pnpm@${versions.runtimes.pnpm}`, "pnpm packageManager drift");
assert.equal(pkg.engines.pnpm, `=${versions.runtimes.pnpm}`, "pnpm engine pin drift");
assert.equal(rootPackage.devDependencies["@playwright/test"], versions.developmentTools.playwright, "Playwright pin drift");
assert.equal(rootPackage.devDependencies["@axe-core/playwright"], versions.developmentTools.axePlaywright, "axe Playwright pin drift");
const uiPackage = JSON.parse(await read("packages/ui/package.json"));
assert.equal(uiPackage.devDependencies.react, versions.applicationFrameworks.react, "shared UI React runtime pin drift");
assert.equal(uiPackage.devDependencies["react-dom"], versions.applicationFrameworks.react, "shared UI React DOM runtime pin drift");
assert.match(workspace, /^pmOnFail: ignore$/m, "pnpm lockfile bootstrap policy missing");
assert.match(workspace, /^engineStrict: true$/m, "strict engine enforcement missing");
assert.ok(rust.includes(`channel = "${versions.runtimes.rust}"`), "Rust pin drift");
assert.ok(tauriCargo.includes('tauri = { version = "=\u0024{versions.nativeFrameworks.tauriRust}"'), "Tauri Rust version drift");
assert.ok(tauriCargo.includes('tauri-build = { version = "=\u0024{versions.nativeFrameworks.tauriBuild}"'), "tauri-build version drift");
assert.equal(desktopPackage.devDependencies["@tauri-apps/cli"], versions.nativeFrameworks.tauriCli, "Tauri CLI version drift");
assert.equal(desktopPackage.dependencies["@tauri-apps/api"], versions.nativeFrameworks.tauriApi, "Tauri API version drift");
assert.ok(wrapper.includes(`gradle-${versions.runtimes.gradle}-bin.zip`), "Gradle wrapper version drift");
assert.ok(wrapper.includes("distributionSha256Sum="), "Gradle wrapper checksum missing");
for (const [key, value] of Object.entries({
  "spring-boot": versions.applicationFrameworks.springBoot,
  react: versions.applicationFrameworks.react,
  typescript: versions.applicationFrameworks.typescript,
  vite: versions.applicationFrameworks.vite
})) {
  assert.match(gradleCatalog, new RegExp(`^${key.replace("-", "\\-")}\\s*=\\s*"${value.replaceAll(".", "\\.")}"$`, "m"), `${key} version drift`);
}
console.log("Toolchain version pins are consistent across root manifest, runtime files and Gradle catalog.");
