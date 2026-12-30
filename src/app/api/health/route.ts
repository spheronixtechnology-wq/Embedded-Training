import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

async function pingDatabase(): Promise<"connected" | "not_configured" | "unreachable"> {
  if (!process.env.MONGODB_URI) return "not_configured";

  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const timeout = new Promise<never>((_, reject) => {
      timer = setTimeout(() => reject(new Error("Health ping timeout")), 4500);
    });

    const ping = (async () => {
      const db = await getDb();
      await db.command({ ping: 1 });
      return "connected" as const;
    })();

    return await Promise.race([ping, timeout]);
  } catch {
    return "unreachable";
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const strictDb = url.searchParams.get("check") === "db";

  const dbStatus = await pingDatabase();
  const healthy = !strictDb || dbStatus === "connected";

  return NextResponse.json(
    {
      status: healthy ? "ok" : "degraded",
      service: "spheronix-embedded-academy",
      uptimeSeconds: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
      db: dbStatus,
    },
    { status: healthy ? 200 : 503 }
  );
}
