import { useEffect, useState } from "react";
import Image from "next/image";

type NoApiResponse = {
  reason: string;
  index: number;
  total: number;
};

export default function Home() {
  const [data, setData] = useState<NoApiResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function fetchNo() {
    try {
      setLoading(true);
      setError(null);

      const res = await fetch("/api/no", { cache: "no-store" });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);

      const json = (await res.json()) as NoApiResponse;
      setData(json);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchNo();
  }, []);

  return (
    <main style={s.page}>
      <div style={s.card}>
        <div style={s.top}>
          <div style={s.titleWrap}>
            <h1 style={s.title} title="It’s literally Math.random()">
              No as a Service
            </h1>

            <p style={s.sub}>AI-powered multi-agent refusal engine (probably).</p>
          </div>

          <div style={s.imgWrap}>
            <Image
              src="/no-rabbit.png"
              alt="Cartoon rabbit saying no"
              width={140}
              height={140}
              priority
              style={s.img as any}
            />
          </div>
        </div>

        <div style={s.reasonBox}>
          {error ? (
            <p style={s.reasonText}>❌ {error}</p>
          ) : loading && !data ? (
            <p style={s.reasonText}>Summoning a premium “no”…</p>
          ) : (
            <p style={s.reasonText}>{data?.reason}</p>
          )}
        </div>

        <div style={s.actions}>
          <button
            onClick={fetchNo}
            disabled={loading}
            style={{ ...s.btn, ...(loading ? s.btnDisabled : {}) }}
            title="Get another no"
          >
            {loading ? "…" : "NO"}
          </button>
        </div>

        <p style={s.footnote}>*No GPUs were harmed during inference.</p>
      </div>
    </main>
  );
}

const s: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    display: "grid",
    placeItems: "center",
    padding: 20,
    background:
      "radial-gradient(900px 600px at 15% 20%, rgba(255, 0, 120, 0.20), transparent 60%)," +
      "radial-gradient(900px 600px at 85% 30%, rgba(0, 180, 255, 0.16), transparent 55%)," +
      "linear-gradient(180deg, #0B0F14, #070A0F)"
  },
  card: {
    width: "min(820px, 100%)",
    borderRadius: 18,
    padding: 18,
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.10)",
    boxShadow: "0 18px 60px rgba(0,0,0,0.55)"
  },
  top: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 14
  },
  titleWrap: {
    display: "flex",
    flexDirection: "column",
    gap: 6
  },
  title: {
    margin: 0,
    fontSize: 28,
    letterSpacing: -0.4,
    color: "rgba(255,255,255,0.92)"
  },
  sub: {
    margin: 0,
    fontSize: 13,
    color: "rgba(255,255,255,0.62)"
  },
  imgWrap: {
    width: 140,
    height: 140,
    borderRadius: 16,
    overflow: "hidden",
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(0,0,0,0.25)"
  },
  img: {
    width: "100%",
    height: "100%",
    objectFit: "cover"
  },
  reasonBox: {
    marginTop: 14,
    padding: 16,
    borderRadius: 16,
    background: "rgba(0,0,0,0.30)",
    border: "1px solid rgba(255,255,255,0.10)",
    minHeight: 88,
    display: "flex",
    alignItems: "center"
  },
  reasonText: {
    margin: 0,
    fontSize: 18,
    lineHeight: 1.35,
    color: "rgba(255,255,255,0.90)"
  },
  actions: {
    marginTop: 14,
    display: "flex",
    justifyContent: "flex-end"
  },
  btn: {
    width: 52,
    height: 40,
    borderRadius: 12,
    border: "1px solid rgba(255,255,255,0.14)",
    background:
      "linear-gradient(135deg, rgba(255, 0, 120, 0.90), rgba(120, 70, 255, 0.85))",
    color: "white",
    fontWeight: 800,
    cursor: "pointer",
    boxShadow: "0 12px 26px rgba(255, 0, 120, 0.18)",
    transition: "transform 120ms ease, filter 120ms ease"
  },
  btnDisabled: {
    cursor: "not-allowed",
    filter: "grayscale(0.2) opacity(0.8)"
  },
  footnote: {
    marginTop: 12,
    marginBottom: 0,
    fontSize: 11,
    opacity: 0.5,
    textAlign: "center",
    color: "rgba(255,255,255,0.75)"
  }
};
