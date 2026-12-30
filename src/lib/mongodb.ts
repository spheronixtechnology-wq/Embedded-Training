import dns from "dns";
import { MongoClient } from "mongodb";

const DB_NAME = process.env.MONGODB_DB_NAME || "spheronix_embedded";

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

async function connectWithFallback(uri: string): Promise<MongoClient> {
  const options = {
    serverSelectionTimeoutMS: 4000,
    connectTimeoutMS: 4000,
  };

  try {
    const client = new MongoClient(uri, options);
    return await client.connect();
  } catch (err) {
    const message = err instanceof Error ? err.message : "";
    // Some local Windows / ISP routers refuse SRV DNS queries required by mongodb+srv://
    if (uri.startsWith("mongodb+srv://") && message.includes("querySrv")) {
      dns.setServers(["8.8.8.8", "1.1.1.1"]);
      const retryClient = new MongoClient(uri, options);
      return await retryClient.connect();
    }
    throw err;
  }
}

export async function getDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI environment variable is not configured.");
  }

  if (!globalThis._mongoClientPromise) {
    globalThis._mongoClientPromise = connectWithFallback(uri).catch((err) => {
      // Clear cached promise so subsequent requests retry cleanly after transient failures
      globalThis._mongoClientPromise = undefined;
      throw err;
    });
  }

  const client = await globalThis._mongoClientPromise;
  return client.db(DB_NAME);
}
