import { readdirSync, statSync, writeFileSync } from "fs";
import { join } from "path";
import { fileURLToPath } from "url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));

const ROOT = join(__dirname, "../public/dotconfig");
const OUT = join(__dirname, "../public/dotconfig-manifest.json");

const IGNORE = new Set([".git"]);

type FileNode = { name: string; type: "file"; path: string };
type DirNode = { name: string; type: "dir"; path: string; children: TreeNode[] };
type TreeNode = FileNode | DirNode;

function buildTree(dir: string, urlPath = ""): TreeNode[] {
  const entries = readdirSync(dir).sort();
  const children: TreeNode[] = [];

  for (const name of entries) {
    if (IGNORE.has(name)) continue;
    const fullPath = join(dir, name);
    const childUrlPath = urlPath ? `${urlPath}/${name}` : name;
    const stat = statSync(fullPath);

    if (stat.isDirectory()) {
      children.push({
        name,
        type: "dir",
        path: childUrlPath,
        children: buildTree(fullPath, childUrlPath),
      });
    } else {
      children.push({ name, type: "file", path: childUrlPath });
    }
  }

  return children;
}

const manifest: DirNode = {
  name: "dotconfig",
  type: "dir",
  path: "",
  children: buildTree(ROOT),
};

writeFileSync(OUT, JSON.stringify(manifest, null, 2));
console.log("Generated public/dotconfig-manifest.json");
