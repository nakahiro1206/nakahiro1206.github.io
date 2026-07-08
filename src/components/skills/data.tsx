import type { ReactNode } from "react";
import {
  TypescriptOriginalIcon,
  PythonOriginalIcon,
  CplusplusOriginalIcon,
  KotlinOriginalIcon,
  DartOriginalIcon,
  RustOriginalIcon,
  ReactOriginalIcon,
  ViteOriginalIcon,
  NextjsOriginalIcon,
  JetpackcomposeOriginalIcon,
  TauriOriginalIcon,
  FlutterOriginalIcon,
  FastapiOriginalIcon,
  TrpcOriginalIcon,
  OpenapiOriginalIcon,
  GraphqlPlainIcon,
  DockerOriginalIcon,
  PostgresqlOriginalIcon,
  SqliteOriginalIcon,
  PrismaOriginalIcon,
  SqlalchemyOriginalIcon,
  GooglecloudOriginalIcon,
  FirebaseOriginalIcon,
  AzureOriginalIcon,
  GithubOriginalIcon,
  GithubactionsOriginalIcon,
  VitestOriginalIcon,
  CypressioOriginalIcon,
  PytestOriginalIcon,
} from "@devicon/react";

export type TechEntry = {
  label: string;
  icon: ReactNode;
};

const ICON_SIZE = 28;

const remoteIcon = (src: string, label: string) => (
  <img
    src={src}
    alt={label}
    width={ICON_SIZE}
    height={ICON_SIZE}
    style={{ objectFit: "contain" }}
  />
);

export const techEntries: TechEntry[] = [
  // Language
  { label: "TypeScript", icon: <TypescriptOriginalIcon size={ICON_SIZE} /> },
  { label: "Python", icon: <PythonOriginalIcon size={ICON_SIZE} /> },
  { label: "C++", icon: <CplusplusOriginalIcon size={ICON_SIZE} /> },
  { label: "Kotlin", icon: <KotlinOriginalIcon size={ICON_SIZE} /> },
  { label: "Dart", icon: <DartOriginalIcon size={ICON_SIZE} /> },
  { label: "Rust", icon: <RustOriginalIcon size={ICON_SIZE} /> },

  // Framework
  { label: "React", icon: <ReactOriginalIcon size={ICON_SIZE} /> },
  { label: "Vite", icon: <ViteOriginalIcon size={ICON_SIZE} /> },
  { label: "Next.js", icon: <NextjsOriginalIcon size={ICON_SIZE} /> },
  { label: "Jetpack Compose", icon: <JetpackcomposeOriginalIcon size={ICON_SIZE} /> },
  { label: "Tauri", icon: <TauriOriginalIcon size={ICON_SIZE} /> },
  { label: "Flutter", icon: <FlutterOriginalIcon size={ICON_SIZE} /> },
  { label: "FastAPI", icon: <FastapiOriginalIcon size={ICON_SIZE} /> },

  // Network
  { label: "tRPC", icon: <TrpcOriginalIcon size={ICON_SIZE} /> },
  { label: "OpenAPI", icon: <OpenapiOriginalIcon size={ICON_SIZE} /> },
  { label: "GraphQL", icon: <GraphqlPlainIcon size={ICON_SIZE} /> },

  // AI
  {
    label: "LangChain",
    icon: remoteIcon(
      "https://cdn.prod.website-files.com/65b8cd72835ceeacd4449a53/69a17e4a429d54e956e2a763_favicon.png",
      "LangChain"
    ),
  },
  {
    label: "LangGraph",
    icon: remoteIcon(
      "https://cdn.prod.website-files.com/65b8cd72835ceeacd4449a53/69983caa0521ea61da792805_Frame%202147254720.svg",
      "LangGraph"
    ),
  },
  { label: "Milvus", icon: remoteIcon("https://milvus.io/favicon.ico", "Milvus") },
  { label: "Chroma", icon: remoteIcon("https://www.trychroma.com/img/favicon.ico", "Chroma") },

  // Container
  { label: "Docker", icon: <DockerOriginalIcon size={ICON_SIZE} /> },

  // Data Store
  { label: "Postgres", icon: <PostgresqlOriginalIcon size={ICON_SIZE} /> },
  { label: "SQLite", icon: <SqliteOriginalIcon size={ICON_SIZE} /> },
  { label: "Prisma", icon: <PrismaOriginalIcon size={ICON_SIZE} /> },
  { label: "SQLAlchemy", icon: <SqlalchemyOriginalIcon size={ICON_SIZE} /> },

  // Infra
  { label: "GCP", icon: <GooglecloudOriginalIcon size={ICON_SIZE} /> },
  { label: "Firebase", icon: <FirebaseOriginalIcon size={ICON_SIZE} /> },
  { label: "Azure", icon: <AzureOriginalIcon size={ICON_SIZE} /> },

  // Version Control
  { label: "GitHub", icon: <GithubOriginalIcon size={ICON_SIZE} /> },

  // CI / CD
  { label: "GH Actions", icon: <GithubactionsOriginalIcon size={ICON_SIZE} /> },
  { label: "Vitest", icon: <VitestOriginalIcon size={ICON_SIZE} /> },
  { label: "Cypress", icon: <CypressioOriginalIcon size={ICON_SIZE} /> },
  { label: "Pytest", icon: <PytestOriginalIcon size={ICON_SIZE} /> },
  {
    label: "Biome",
    icon: (
      <svg viewBox="0 0 128 128" width={ICON_SIZE} height={ICON_SIZE} xmlns="http://www.w3.org/2000/svg">
        <path
          fill="#60a5fa"
          d="M64 8.584 35.487 57.967a64.358 64.358 0 0 1 33.735-1.17l9.635 2.27-9.054 38.429-9.665-2.261c-11.855-2.802-23.23 3.421-28.053 13.356l-8.924-4.312C29.964 90.222 46 81.719 62.429 85.6l4.522-19.159A54.419 54.419 0 0 0 20.67 76.736 54.469 54.469 0 0 0 0 119.416h128zm0 0"
        />
      </svg>
    ),
  },
  { label: "Ruff", icon: remoteIcon("https://docs.astral.sh/ruff/assets/favicon.ico", "Ruff") },
];
