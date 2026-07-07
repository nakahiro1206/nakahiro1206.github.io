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
import {
  techCategory,
  techGrid,
  techItem,
  techItemLabel,
} from "./styles.css";
import { section, sectionLabel } from "@/components/app/styles.css";


export const Skills = () => {
  return (
    <section className={section} data-animate="section">
        <p className={sectionLabel}>Tech Stack</p>

        <p className={techCategory}>Language</p>
        <div className={techGrid}>
          {[
            { icon: <TypescriptOriginalIcon size={28} />, label: "TypeScript" },
            { icon: <PythonOriginalIcon size={28} />, label: "Python" },
            { icon: <CplusplusOriginalIcon size={28} />, label: "C++" },
            { icon: <KotlinOriginalIcon size={28} />, label: "Kotlin" },
            { icon: <DartOriginalIcon size={28} />, label: "Dart" },
            { icon: <RustOriginalIcon size={28} />, label: "Rust" },
          ].map(({ icon, label }) => (
            <div key={label} className={techItem}>
              {icon}
              <span className={techItemLabel}>{label}</span>
            </div>
          ))}
        </div>

        <p className={techCategory}>Framework</p>
        <div className={techGrid}>
          {[
            { icon: <ReactOriginalIcon size={28} />, label: "React" },
            { icon: <ViteOriginalIcon size={28} />, label: "Vite" },
            { icon: <NextjsOriginalIcon size={28} />, label: "Next.js" },
            { icon: <JetpackcomposeOriginalIcon size={28} />, label: "Jetpack Compose" },
            { icon: <TauriOriginalIcon size={28} />, label: "Tauri" },
            { icon: <FlutterOriginalIcon size={28} />, label: "Flutter" },
            { icon: <FastapiOriginalIcon size={28} />, label: "FastAPI" },
          ].map(({ icon, label }) => (
            <div key={label} className={techItem}>
              {icon}
              <span className={techItemLabel}>{label}</span>
            </div>
          ))}
        </div>

        <p className={techCategory}>Network</p>
        <div className={techGrid}>
          {[
            { icon: <TrpcOriginalIcon size={28} />, label: "tRPC" },
            { icon: <OpenapiOriginalIcon size={28} />, label: "OpenAPI" },
            { icon: <GraphqlPlainIcon size={28} />, label: "GraphQL" },
          ].map(({ icon, label }) => (
            <div key={label} className={techItem}>
              {icon}
              <span className={techItemLabel}>{label}</span>
            </div>
          ))}
        </div>

        <p className={techCategory}>AI</p>
        <div className={techGrid}>
          {[
            { src: "https://cdn.prod.website-files.com/65b8cd72835ceeacd4449a53/69a17e4a429d54e956e2a763_favicon.png", label: "LangChain" },
            { src: "https://cdn.prod.website-files.com/65b8cd72835ceeacd4449a53/69983caa0521ea61da792805_Frame%202147254720.svg", label: "LangGraph" },
            { src: "https://milvus.io/favicon.ico", label: "Milvus" },
            { src: "https://www.trychroma.com/img/favicon.ico", label: "Chroma" },
          ].map(({ src, label }) => (
            <div key={label} className={techItem}>
              <img src={src} alt={label} width={28} height={28} style={{ objectFit: "contain" }} />
              <span className={techItemLabel}>{label}</span>
            </div>
          ))}
        </div>

        <p className={techCategory}>Container</p>
        <div className={techGrid}>
          <div className={techItem}>
            <DockerOriginalIcon size={28} />
            <span className={techItemLabel}>Docker</span>
          </div>
        </div>

        <p className={techCategory}>Data Store</p>
        <div className={techGrid}>
          {[
            { icon: <PostgresqlOriginalIcon size={28} />, label: "Postgres" },
            { icon: <SqliteOriginalIcon size={28} />, label: "SQLite" },
            { icon: <PrismaOriginalIcon size={28} />, label: "Prisma" },
            { icon: <SqlalchemyOriginalIcon size={28} />, label: "SQLAlchemy" },
          ].map(({ icon, label }) => (
            <div key={label} className={techItem}>
              {icon}
              <span className={techItemLabel}>{label}</span>
            </div>
          ))}
        </div>

        <p className={techCategory}>Infra</p>
        <div className={techGrid}>
          {[
            { icon: <GooglecloudOriginalIcon size={28} />, label: "GCP" },
            { icon: <FirebaseOriginalIcon size={28} />, label: "Firebase" },
            { icon: <AzureOriginalIcon size={28} />, label: "Azure" },
          ].map(({ icon, label }) => (
            <div key={label} className={techItem}>
              {icon}
              <span className={techItemLabel}>{label}</span>
            </div>
          ))}
        </div>

        <p className={techCategory}>Version Control</p>
        <div className={techGrid}>
          <div className={techItem}>
            <GithubOriginalIcon size={28} />
            <span className={techItemLabel}>GitHub</span>
          </div>
        </div>

        <p className={techCategory}>CI / CD</p>
        <div className={techGrid}>
          {[
            { icon: <GithubactionsOriginalIcon size={28} />, label: "GH Actions" },
            { icon: <VitestOriginalIcon size={28} />, label: "Vitest" },
            { icon: <CypressioOriginalIcon size={28} />, label: "Cypress" },
            { icon: <PytestOriginalIcon size={28} />, label: "Pytest" }
          ].map(({ icon, label }) => (
            <div key={label} className={techItem}>
              {icon}
              <span className={techItemLabel}>{label}</span>
            </div>
          ))}
          <div className={techItem}>
            <svg viewBox="0 0 128 128" width="28" height="28" xmlns="http://www.w3.org/2000/svg">
            <path fill="#60a5fa" d="M64 8.584 35.487 57.967a64.358 64.358 0 0 1 33.735-1.17l9.635 2.27-9.054 38.429-9.665-2.261c-11.855-2.802-23.23 3.421-28.053 13.356l-8.924-4.312C29.964 90.222 46 81.719 62.429 85.6l4.522-19.159A54.419 54.419 0 0 0 20.67 76.736 54.469 54.469 0 0 0 0 119.416h128zm0 0"></path>
            </svg>
            <span className={techItemLabel}>Biome</span>
          </div>
          {[
            { src: "https://docs.astral.sh/ruff/assets/favicon.ico", label: "Ruff" },
          ].map(({ src, label }) => (
            <div key={label} className={techItem}>
              <img src={src} alt={label} width={28} height={28} style={{ objectFit: "contain" }} />
              <span className={techItemLabel}>{label}</span>
            </div>
          ))}
        </div>
      </section>
  )
}