// Opens the sample folder in VS Code with this checkout of the extension: npm run open
// The path must be absolute. With a relative one VS Code finds no extension there and
// silently runs the installed Lectern instead.
import { execSync } from "child_process";
import path from "path";

const root = path.resolve(import.meta.dirname, "..");
execSync(`code "--extensionDevelopmentPath=${root}" "${path.join(root, "sample")}"`, { stdio: "inherit" });
