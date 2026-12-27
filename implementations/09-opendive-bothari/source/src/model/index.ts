/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: src/model/index.ts
 * Role: Application entry point, startup wiring or command-line bootstrap.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: ./schema, ./prompts, ./deepseek, ./mock
 * Execution context: TypeScript Electron main compiled from src/electron/main.ts; CLI from src/cli.ts; Android code under mobile/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

/**
 * The model layer: tool schema, prompts, actors and the gateway error type.
 */

export * from "./schema";
export * from "./prompts";
export * from "./deepseek";
export * from "./mock";