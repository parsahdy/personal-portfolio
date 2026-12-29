import type { Project } from "@/types";

type ProjectPlateProps = {
  plate: NonNullable<Project["plate"]>;
};

const mono = "var(--font-jetbrains)";

function Node({
  x,
  y,
  label,
  sub,
  accent = false,
  width = 168,
}: {
  x: number;
  y: number;
  label: string;
  sub: string;
  accent?: boolean;
  width?: number;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height="66"
        fill={accent ? "var(--color-accent)" : "var(--color-ink)"}
        stroke={accent ? "var(--color-accent)" : "var(--color-line-strong)"}
        strokeWidth="1"
      />
      <text
        x={x + 14}
        y={y + 27}
        fill={accent ? "var(--color-ink)" : "var(--color-bone)"}
        fontFamily={mono}
        fontSize="12"
        letterSpacing="1.5"
      >
        {label}
      </text>
      <text
        x={x + 14}
        y={y + 47}
        fill={accent ? "rgba(10,11,13,0.65)" : "var(--color-muted)"}
        fontFamily={mono}
        fontSize="9"
        letterSpacing="1"
      >
        {sub}
      </text>
    </g>
  );
}

function DocForgePlate() {
  return (
    <svg
      viewBox="0 0 800 600"
      aria-hidden="true"
      className="plate-svg"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern id="docforge-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path
            d="M40 0H0V40"
            fill="none"
            stroke="rgba(242,239,233,0.055)"
            strokeWidth="1"
          />
        </pattern>
      </defs>

      <rect width="800" height="600" fill="var(--color-surface)" />
      <rect width="800" height="600" fill="url(#docforge-grid)" />

      <text
        x="40"
        y="48"
        fill="var(--color-bone)"
        fontFamily={mono}
        fontSize="13"
        letterSpacing="2"
      >
        DOCFORGE
      </text>
      <text
        x="760"
        y="48"
        fill="var(--color-muted)"
        fontFamily={mono}
        fontSize="10"
        letterSpacing="1.5"
        textAnchor="end"
      >
        MULTI-TENANT INGESTION
      </text>
      <line x1="40" y1="64" x2="760" y2="64" stroke="var(--color-line)" />
      <text
        x="40"
        y="88"
        fill="var(--color-muted)"
        fontFamily={mono}
        fontSize="9"
        letterSpacing="1.5"
      >
        CONTROL PLANE / DATA PLANE
      </text>

      <g stroke="var(--color-line-strong)" strokeWidth="1" fill="none">
        <path d="M208 183H300" />
        <path d="M468 183H560" />
        <path d="M124 216V400" />
        <path d="M644 216V400" />
        <path d="M560 433H468" strokeDasharray="4 5" />
        <path d="M300 433H208" />
        <path d="M300 183V330H380V490" stroke="var(--color-accent)" strokeDasharray="4 5" />
      </g>

      <g fill="var(--color-accent)">
        <circle cx="208" cy="183" r="2.5" />
        <circle cx="468" cy="183" r="2.5" />
        <circle cx="644" cy="400" r="2.5" />
        <circle cx="380" cy="490" r="2.5" />
      </g>

      <text
        x="254"
        y="174"
        fill="var(--color-muted)"
        fontFamily={mono}
        fontSize="8"
        letterSpacing="1"
        textAnchor="middle"
      >
        ID-ONLY
      </text>
      <text
        x="514"
        y="174"
        fill="var(--color-muted)"
        fontFamily={mono}
        fontSize="8"
        letterSpacing="1"
        textAnchor="middle"
      >
        SIZE ROUTING
      </text>
      <text
        x="136"
        y="310"
        fill="var(--color-muted)"
        fontFamily={mono}
        fontSize="8"
        letterSpacing="1"
      >
        CAS STATE
      </text>
      <text
        x="656"
        y="310"
        fill="var(--color-muted)"
        fontFamily={mono}
        fontSize="8"
        letterSpacing="1"
      >
        VECTORS
      </text>
      <text
        x="514"
        y="424"
        fill="var(--color-muted)"
        fontFamily={mono}
        fontSize="8"
        letterSpacing="1"
        textAnchor="middle"
      >
        RECONCILE
      </text>
      <text
        x="404"
        y="516"
        fill="var(--color-accent)"
        fontFamily={mono}
        fontSize="8"
        letterSpacing="1"
      >
        DLQ
      </text>

      <Node x={40} y={150} label="FASTAPI" sub="PRESIGNED UPLOAD" />
      <Node x={300} y={150} label="RABBITMQ" sub="QUORUM QUEUES" accent />
      <Node x={560} y={150} label="CELERY" sub="PARSE / CHUNK / EMBED" />
      <Node x={40} y={400} label="POSTGRES" sub="SOURCE OF TRUTH" />
      <Node x={300} y={400} label="REDIS" sub="TENANT LIMITS" />
      <Node x={560} y={400} label="QDRANT" sub="TENANT-PARTITIONED" />

      <g>
        <rect
          x="560"
          y="490"
          width="168"
          height="42"
          fill="none"
          stroke="var(--color-accent)"
          strokeDasharray="3 4"
        />
        <text
          x="574"
          y="516"
          fill="var(--color-accent)"
          fontFamily={mono}
          fontSize="9"
          letterSpacing="1.5"
        >
          DEAD LETTER
        </text>
      </g>

      <text
        x="760"
        y="574"
        fill="var(--color-bone)"
        fillOpacity="0.05"
        fontFamily={mono}
        fontSize="120"
        letterSpacing="-6"
        textAnchor="end"
      >
        01
      </text>
    </svg>
  );
}

function SupportMindPlate() {
  const rows = [
    { label: "DATASET ENGINEERING", sub: "SYNTHETIC / STRUCTURED", width: 300 },
    { label: "CHAT TEMPLATE", sub: "TOKENIZER-AWARE", width: 340 },
    { label: "4-BIT QLORA", sub: "NF4 / LORA ADAPTERS", width: 260 },
    { label: "SFT / TRL", sub: "SUPERVISED TRAINING", width: 320 },
    { label: "EVALUATION", sub: "JSON / INTENT / CLARIFY", width: 230 },
  ];

  return (
    <svg
      viewBox="0 0 800 600"
      aria-hidden="true"
      className="plate-svg"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="800" height="600" fill="#e9e4d8" />

      <g stroke="rgba(10,11,13,0.08)" strokeWidth="1">
        <path d="M0 100H800M0 200H800M0 300H800M0 400H800M0 500H800" />
        <path d="M100 0V600M200 0V600M300 0V600M400 0V600M500 0V600M600 0V600M700 0V600" />
      </g>

      <text
        x="40"
        y="48"
        fill="#0a0b0d"
        fontFamily={mono}
        fontSize="13"
        letterSpacing="2"
      >
        SUPPORTMIND
      </text>
      <text
        x="760"
        y="48"
        fill="rgba(10,11,13,0.55)"
        fontFamily={mono}
        fontSize="10"
        letterSpacing="1.5"
        textAnchor="end"
      >
        QWEN3-4B / UNSLOTH
      </text>
      <line x1="40" y1="64" x2="760" y2="64" stroke="rgba(10,11,13,0.25)" />

      <text
        x="40"
        y="104"
        fill="rgba(10,11,13,0.55)"
        fontFamily={mono}
        fontSize="9"
        letterSpacing="1.5"
      >
        FINE-TUNING WORKFLOW
      </text>

      {rows.map((row, index) => {
        const y = 150 + index * 72;
        return (
          <g key={row.label}>
            <text
              x="40"
              y={y}
              fill="#ff5a1f"
              fontFamily={mono}
              fontSize="10"
              letterSpacing="1"
            >
              0{index + 1}
            </text>
            <text
              x="80"
              y={y}
              fill="#0a0b0d"
              fontFamily={mono}
              fontSize="12"
              letterSpacing="1.2"
            >
              {row.label}
            </text>
            <text
              x="80"
              y={y + 16}
              fill="rgba(10,11,13,0.5)"
              fontFamily={mono}
              fontSize="8"
              letterSpacing="1"
            >
              {row.sub}
            </text>
            <rect x="330" y={y - 10} width="250" height="8" fill="rgba(10,11,13,0.1)" />
            <rect x="330" y={y - 10} width={row.width * 0.75} height="8" fill="#0a0b0d" />
            <circle cx="596" cy={y - 6} r="3" fill="#ff5a1f" />
            <line
              x1="40"
              y1={y + 30}
              x2="620"
              y2={y + 30}
              stroke="rgba(10,11,13,0.12)"
            />
          </g>
        );
      })}

      <g>
        <rect
          x="648"
          y="140"
          width="112"
          height="330"
          fill="none"
          stroke="rgba(10,11,13,0.35)"
        />
        <text
          x="664"
          y="170"
          fill="rgba(10,11,13,0.5)"
          fontFamily={mono}
          fontSize="8"
          letterSpacing="1.5"
        >
          OUTPUT
        </text>
        <text
          x="664"
          y="196"
          fill="#0a0b0d"
          fontFamily={mono}
          fontSize="11"
          letterSpacing="1"
        >
          ADAPTER
        </text>
        <text
          x="664"
          y="212"
          fill="#0a0b0d"
          fontFamily={mono}
          fontSize="11"
          letterSpacing="1"
        >
          EXPORT
        </text>
        <line x1="664" y1="232" x2="744" y2="232" stroke="rgba(10,11,13,0.25)" />
        <text
          x="664"
          y="256"
          fill="rgba(10,11,13,0.55)"
          fontFamily={mono}
          fontSize="8"
          letterSpacing="1"
        >
          JSON VALID
        </text>
        <text
          x="664"
          y="274"
          fill="rgba(10,11,13,0.55)"
          fontFamily={mono}
          fontSize="8"
          letterSpacing="1"
        >
          INTENT
        </text>
        <text
          x="664"
          y="292"
          fill="rgba(10,11,13,0.55)"
          fontFamily={mono}
          fontSize="8"
          letterSpacing="1"
        >
          CLARIFY
        </text>
        <path d="M704 316v54" stroke="#ff5a1f" strokeWidth="1" />
        <path d="M698 364l6 8 6-8" fill="none" stroke="#ff5a1f" strokeWidth="1" />
        <circle cx="704" cy="400" r="14" fill="#ff5a1f" />
        <path d="M699 400h10M704 395v10" stroke="#0a0b0d" strokeWidth="1" />
      </g>

      <text
        x="40"
        y="574"
        fill="#0a0b0d"
        fillOpacity="0.06"
        fontFamily={mono}
        fontSize="96"
        letterSpacing="-5"
      >
        QLoRA
      </text>
    </svg>
  );
}

export function ProjectPlate({ plate }: ProjectPlateProps) {
  return plate === "docforge" ? <DocForgePlate /> : <SupportMindPlate />;
}
