#!/usr/bin/env node
const { existsSync, readdirSync, readFileSync, statSync } = require("node:fs");
const { dirname, extname, join, resolve } = require("node:path");

const TARGET_DIR = resolve(process.argv[2] || ".");
const CODE_EXTS = new Set([".js", ".mjs", ".ts", ".tsx", ".jsx"]);
const IGNORE_DIRS = new Set(["node_modules", ".git", "dist", "build", ".next"]);

function walk(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    if (IGNORE_DIRS.has(entry)) continue;
    const fullPath = join(dir, entry);
    if (statSync(fullPath).isDirectory()) {
      walk(fullPath, files);
    } else {
      files.push(fullPath);
    }
  }
  return files;
}

let issues = 0;

// 1. Check README.md exists
if (!existsSync(join(TARGET_DIR, "README.md"))) {
  issues++;
  console.log("[FAIL] Missing README.md with setup instructions.");
}

// 2. Check package.json for unpinned dependencies
const pkgPath = join(TARGET_DIR, "package.json");
if (existsSync(pkgPath)) {
  const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
  const deps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };
  for (const [name, ver] of Object.entries(deps)) {
    if (ver === "*" || ver === "latest") {
      issues++;
      console.log(
        "[FAIL] package.json: Unpinned dependency " + name + " (" + ver + ")",
      );
    }
  }
}

// 3. Check .env vs .env.example parity
const envPath = join(TARGET_DIR, ".env");
const envExamplePath = join(TARGET_DIR, ".env.example");
if (existsSync(envPath) && !existsSync(envExamplePath)) {
  issues++;
  console.log("[FAIL] .env exists without a matching .env.example template.");
}

// 4. Scan code files for TODO/FIXME, truncated stubs & case-sensitive import mismatches
const allFiles = walk(TARGET_DIR);
for (const file of allFiles) {
  if (!CODE_EXTS.has(extname(file))) continue;
  const content = readFileSync(file, "utf8");

  const blockers = content.match(/\b(TODO|FIXME|XXX)\b/g);
  if (blockers) {
    issues += blockers.length;
    console.log(
      "[FAIL] " +
        file +
        ": Unresolved TODO/FIXME markers (" +
        blockers.length +
        "x)",
    );
  }

  const stubs = content.match(
    /\/\/\s*\.\.\.\s*(rest of|existing code|same as before)/gi,
  );
  if (stubs) {
    issues += stubs.length;
    console.log(
      "[FAIL] " +
        file +
        ": Truncated placeholder comment (" +
        stubs.length +
        "x)",
    );
  }

  const importMatches = content.matchAll(/from\s+["'](\.[^"']+)["']/g);
  for (const match of importMatches) {
    const rel = match[1];
    const resolved = resolve(dirname(file), rel);
    const candidates = [
      resolved,
      resolved + ".js",
      resolved + ".mjs",
      resolved + ".ts",
      resolved + ".tsx",
    ];
    const hit = candidates.find((c) => existsSync(c));
    if (hit) {
      const actualName = hit.split(/[\\/]/).pop();
      const expectedName = rel.split("/").pop();
      if (
        expectedName &&
        !actualName.startsWith(expectedName.replace(/\.[a-z]+$/, ""))
      ) {
        issues++;
        console.log(
          "[FAIL] " +
            file +
            ": Case mismatch on import " +
            rel +
            " vs " +
            actualName,
        );
      }
    }
  }
}

if (issues === 0) {
  console.log("[PASS] Pre-ship QA checks passed.");
  process.exit(0);
} else {
  console.log("\nTotal pre-ship issues flagged: " + issues);
  process.exit(1);
}
