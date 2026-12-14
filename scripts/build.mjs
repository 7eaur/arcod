import { cpSync, rmSync } from "node:fs";

// Preserve ESM boundaries and the filenames used by the lazy animation imports.
rmSync("dist", { recursive: true, force: true });
for (const folder of ["public", "src"]) {
  cpSync(folder, "dist", { recursive: true });
}
