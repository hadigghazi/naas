import type { NextApiRequest, NextApiResponse } from "next";
import responses from "../../data/responses.json";

type Data =
  | { reason: string; index: number; total: number }
  | { error: string };

export default function handler(req: NextApiRequest, res: NextApiResponse<Data>) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const total = responses.length;

  const raw = req.query.index;
  const rawStr = Array.isArray(raw) ? raw[0] : raw;

  let index: number;
  if (rawStr !== undefined && rawStr !== "" && !Number.isNaN(Number(rawStr))) {
    index = Math.max(0, Math.min(total - 1, Number(rawStr)));
  } else {
    index = Math.floor(Math.random() * total);
  }

  const reason = responses[index] ?? "No.";

  res.setHeader("Cache-Control", "no-store");
  return res.status(200).json({ reason, index, total });
}
