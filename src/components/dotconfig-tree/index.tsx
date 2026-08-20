import { useEffect, useState } from "react";
import {
  widget,
  label,
  treePanel,
  treeScroll,
  row,
  rowActive,
  icon,
  chevron,
  chevronOpen,
  divider,
  fileContent,
  filePath,
  pre,
  loadingText,
} from "./styles.css";

type FileNode = { name: string; type: "file"; path: string };
type DirNode = { name: string; type: "dir"; path: string; children: TreeNode[] };
type TreeNode = FileNode | DirNode;

type Manifest = DirNode;

function FolderIcon() {
  return (
    <svg className={icon} viewBox="0 0 16 16" fill="currentColor">
      <path d="M1.75 1A1.75 1.75 0 0 0 0 2.75v10.5C0 14.216.784 15 1.75 15h12.5A1.75 1.75 0 0 0 16 13.25v-8.5A1.75 1.75 0 0 0 14.25 3H7.5a.25.25 0 0 1-.2-.1l-.9-1.2C6.07 1.26 5.55 1 5 1H1.75Z" />
    </svg>
  );
}

function FileIcon() {
  return (
    <svg className={icon} viewBox="0 0 16 16" fill="currentColor">
      <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688Z" />
    </svg>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      className={`${chevron}${open ? ` ${chevronOpen}` : ""}`}
      viewBox="0 0 16 16"
      fill="currentColor"
    >
      <path d="M6.22 3.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.749.749 0 0 1-1.275-.326.749.749 0 0 1 .215-.734L9.94 8 6.22 4.28a.75.75 0 0 1 0-1.06Z" />
    </svg>
  );
}

function TreeNode({
  node,
  depth,
  selectedPath,
  onSelect,
}: {
  node: TreeNode;
  depth: number;
  selectedPath: string | null;
  onSelect: (path: string) => void;
}) {
  const [open, setOpen] = useState(depth === 0);
  const indent = depth * 16;

  if (node.type === "file") {
    const active = node.path === selectedPath;
    return (
      <button
        className={`${row}${active ? ` ${rowActive}` : ""}`}
        style={{ paddingLeft: `${16 + indent}px` }}
        onClick={() => onSelect(node.path)}
      >
        <FileIcon />
        {node.name}
      </button>
    );
  }

  return (
    <>
      <button
        className={row}
        style={{ paddingLeft: `${16 + indent}px` }}
        onClick={() => setOpen((o) => !o)}
      >
        <ChevronIcon open={open} />
        <FolderIcon />
        {node.name}
      </button>
      {open &&
        node.children.map((child) => (
          <TreeNode
            key={child.path}
            node={child}
            depth={depth + 1}
            selectedPath={selectedPath}
            onSelect={onSelect}
          />
        ))}
    </>
  );
}

export function DotconfigTree() {
  const [manifest, setManifest] = useState<Manifest | null>(null);
  const [selectedPath, setSelectedPath] = useState<string | null>(null);
  const [fileText, setFileText] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/dotconfig-manifest.json")
      .then((r) => r.json())
      .then((data: Manifest) => {
        setManifest(data);
        // Auto-select the first interesting file
        const first = findFirstFile(data);
        if (first) setSelectedPath(first);
      });
  }, []);

  useEffect(() => {
    if (!selectedPath) return;
    setLoading(true);
    setFileText(null);
    fetch(`/dotconfig/${selectedPath}`)
      .then((r) => r.text())
      .then((text) => {
        setFileText(text);
        setLoading(false);
      });
  }, [selectedPath]);

  if (!manifest) return null;

  return (
    <div className={widget}>
      <p className={label}>dotfiles</p>
      <div className={treePanel}>
        <div className={treeScroll}>
          {manifest.children.map((node) => (
            <TreeNode
              key={node.path}
              node={node}
              depth={0}
              selectedPath={selectedPath}
              onSelect={setSelectedPath}
            />
          ))}
        </div>
        {selectedPath && (
          <>
            <div className={divider} />
            <div className={fileContent}>
              <p className={filePath}>~/.config/{selectedPath}</p>
              {loading ? (
                <p className={loadingText}>Loading…</p>
              ) : (
                <pre className={pre}>{fileText}</pre>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function findFirstFile(node: TreeNode): string | null {
  if (node.type === "file") return node.path;
  for (const child of node.children) {
    const found = findFirstFile(child);
    if (found) return found;
  }
  return null;
}
