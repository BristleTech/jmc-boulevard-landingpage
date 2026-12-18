// Runs the Next.js CLI with a working WASM compiler fallback.
//
// On machines where the native SWC binary is blocked (e.g. Windows Application
// Control), Next falls back to @next/swc-wasm-nodejs but fails to resolve it from
// node_modules. NEXT_TEST_WASM_DIR points it at the installed package directly.
// Next only reads this variable after the native binary fails to load, so it has
// no effect where the native compiler works.
//
// Usage: node scripts/next.mjs <next args...>   e.g. node scripts/next.mjs dev --webpack
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const wasmDir = resolve(root, "node_modules/@next/swc-wasm-nodejs");
const env = { ...process.env };
if (!env.NEXT_TEST_WASM_DIR && existsSync(resolve(wasmDir, "wasm.js"))) {
  env.NEXT_TEST_WASM_DIR = wasmDir;
}

const nextBin = createRequire(import.meta.url).resolve("next/dist/bin/next");
const child = spawn(process.execPath, [nextBin, ...process.argv.slice(2)], { cwd: root, env, stdio: "inherit" });
child.on("exit", (code, signal) => (signal ? process.kill(process.pid, signal) : process.exit(code ?? 1)));
for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => child.kill(sig));
