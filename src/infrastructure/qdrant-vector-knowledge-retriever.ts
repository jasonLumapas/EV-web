import { createHash } from "node:crypto";
import {
  env as transformersEnvironment,
  pipeline,
  type FeatureExtractionPipelineType,
} from "@huggingface/transformers";
import type { KnowledgeDocument } from "@/domain/knowledge-document";
import type {
  KnowledgeRetriever,
  RetrievedDocument,
} from "@/application/store-assistant";

const COLLECTION_NAME = "arc-motors-store";
const EMBEDDING_MODEL = "Xenova/all-MiniLM-L6-v2";
const EMBEDDING_DIMENSIONS = 384;
const VEHICLE_COMPARISON_QUERY =
  /\b(which|compare|comparison|all|each|longest|shortest|longer|cheapest|lowest|most|highest|fastest|farthest|furthest|best value)\b/i;
const VEHICLE_ATTRIBUTE_QUERY =
  /\b(range|price|cost|battery|seats|speed|acceleration)\b/i;
const VEHICLE_CATALOG_QUERY =
  /\b(vehicles?|cars?|products?|inventory|catalog|lineup|models?)\b/i;
const SPECIFIC_VEHICLE_QUERY =
  /\b(volvo|ex30|polestar|bmw|ix1|tesla|model\s*3|audi|q4|porsche|taycan)\b/i;
const STORE_OVERVIEW_QUERY =
  /\b(?:tell me about|describe|overview of|nature of|what (?:kind|type|sort) of|what does|what is|who are you)\b.{0,50}\b(?:store|business|company|shop|dealership|dealer|retailer|ev motors)\b/i;
const createFeatureExtractionPipeline = pipeline as unknown as (
  task: "feature-extraction",
  model: string,
  options: { dtype: "q8" },
) => Promise<FeatureExtractionPipelineType>;

transformersEnvironment.cacheDir = process.env.VERCEL
  ? "/tmp/arc-motors-embeddings"
  : "./.cache/arc-motors-embeddings";
transformersEnvironment.backends.onnx.backend = "wasm";

export class QdrantConfigurationError extends Error {
  constructor() {
    super("Qdrant server URL is not configured or is invalid.");
    this.name = "QdrantConfigurationError";
  }
}

type QdrantConnection = {
  baseUrl: string;
  headers: Record<string, string>;
};

type QdrantPointId = string | number;
type QdrantPoint = {
  id: QdrantPointId;
  score?: number;
  payload?: Record<string, unknown>;
};
type QdrantScrollResponse = {
  result?: {
    points?: QdrantPoint[];
  };
};
type QdrantQueryResponse = {
  result?: {
    points?: QdrantPoint[];
  };
};

export class QdrantVectorKnowledgeRetriever implements KnowledgeRetriever {
  private connection: QdrantConnection | null = null;
  private collectionPromise: Promise<void> | null = null;
  private embeddingPipelinePromise: Promise<FeatureExtractionPipelineType> | null =
    null;

  async retrieve(
    query: string,
    documents: KnowledgeDocument[],
    limit: number,
  ): Promise<RetrievedDocument[]> {
    if (documents.length === 0) return [];

    await this.ensureCollection();
    await this.syncDocuments(documents);

    const documentsById = new Map(
      documents.map((document) => [document.id, document]),
    );
    if (STORE_OVERVIEW_QUERY.test(query)) {
      return ["store-about", "store-buying-process", "ev-help"]
        .flatMap((id) => {
          const document = documentsById.get(id);
          return document ? [{ document, score: 1 }] : [];
        })
        .slice(0, limit);
    }

    const asksForComparison =
      VEHICLE_COMPARISON_QUERY.test(query) &&
      VEHICLE_ATTRIBUTE_QUERY.test(query);
    const asksForCatalog =
      VEHICLE_CATALOG_QUERY.test(query) && !SPECIFIC_VEHICLE_QUERY.test(query);

    if (asksForComparison || asksForCatalog) {
      const response = await this.request<QdrantScrollResponse>(
        `${this.collectionPath()}/points/scroll`,
        {
          method: "POST",
          body: JSON.stringify({
            limit: Math.max(documents.length, 1),
            with_payload: ["documentId", "documentType"],
            with_vector: false,
          }),
        },
      );

      return (response.result?.points ?? []).flatMap((point) => {
        if (point.payload?.documentType !== "vehicle") return [];

        const documentId = point.payload.documentId;
        const document =
          typeof documentId === "string"
            ? documentsById.get(documentId)
            : undefined;
        return document ? [{ document, score: 1 }] : [];
      });
    }

    const [queryEmbedding] = await this.generateEmbeddings([query]);
    if (!queryEmbedding) return [];

    const response = await this.request<QdrantQueryResponse>(
      `${this.collectionPath()}/points/query`,
      {
        method: "POST",
        body: JSON.stringify({
          query: queryEmbedding,
          limit: Math.min(Math.max(limit, 1), documents.length),
          with_payload: ["documentId"],
        }),
      },
    );

    return (response.result?.points ?? []).flatMap((point) => {
      const documentId = point.payload?.documentId;
      const document =
        typeof documentId === "string"
          ? documentsById.get(documentId)
          : undefined;
      return document
        ? [{ document, score: typeof point.score === "number" ? point.score : 0 }]
        : [];
    });
  }

  private getConnection(): QdrantConnection {
    if (this.connection) return this.connection;

    const configuredUrl = process.env.QDRANT_URL?.trim();
    if (!configuredUrl) throw new QdrantConfigurationError();

    let url: URL;
    try {
      url = new URL(configuredUrl);
    } catch {
      throw new QdrantConfigurationError();
    }

    if (url.protocol !== "http:" && url.protocol !== "https:") {
      throw new QdrantConfigurationError();
    }

    const apiKey = process.env.QDRANT_API_KEY?.trim();
    this.connection = {
      baseUrl: `${url.origin}${url.pathname.replace(/\/+$/, "")}`,
      headers: {
        "Content-Type": "application/json",
        ...(apiKey ? { "api-key": apiKey } : {}),
      },
    };

    return this.connection;
  }

  private collectionPath(): string {
    const name = process.env.QDRANT_COLLECTION?.trim() || COLLECTION_NAME;
    return `/collections/${encodeURIComponent(name)}`;
  }

  private async ensureCollection(): Promise<void> {
    if (!this.collectionPromise) {
      this.collectionPromise = this.createCollectionIfMissing();
    }

    try {
      await this.collectionPromise;
    } catch (error) {
      this.collectionPromise = null;
      throw error;
    }
  }

  private async createCollectionIfMissing(): Promise<void> {
    const path = this.collectionPath();
    const existing = await this.send(path, { method: "GET" });
    if (existing.ok) return;
    if (existing.status !== 404) {
      throw new Error(`Qdrant returned status ${existing.status}.`);
    }

    const created = await this.send(path, {
      method: "PUT",
      body: JSON.stringify({
        vectors: {
          size: EMBEDDING_DIMENSIONS,
          distance: "Cosine",
        },
      }),
    });
    if (!created.ok && created.status !== 409) {
      throw new Error(`Qdrant returned status ${created.status}.`);
    }
  }

  private async syncDocuments(documents: KnowledgeDocument[]): Promise<void> {
    const existing = await this.request<QdrantScrollResponse>(
      `${this.collectionPath()}/points/scroll`,
      {
        method: "POST",
        body: JSON.stringify({
          limit: 10_000,
          with_payload: ["documentId", "contentHash"],
          with_vector: false,
        }),
      },
    );
    const existingPoints = existing.result?.points ?? [];
    const existingHashes = new Map(
      existingPoints.flatMap((point) => {
        const documentId = point.payload?.documentId;
        if (typeof documentId !== "string") return [];
        return [[documentId, String(point.payload?.contentHash ?? "")] as const];
      }),
    );
    const currentIds = new Set(documents.map(({ id }) => id));
    const toUpsert = documents.filter(
      (document) => existingHashes.get(document.id) !== contentHash(document),
    );
    const stalePointIds = existingPoints
      .filter((point) => {
        const documentId = point.payload?.documentId;
        return typeof documentId !== "string" || !currentIds.has(documentId);
      })
      .map((point) => point.id);

    if (toUpsert.length > 0) {
      const texts = toUpsert.map(({ title, content }) => `${title}\n${content}`);
      const embeddings = await this.generateEmbeddings(texts);

      await this.request(`${this.collectionPath()}/points?wait=true`, {
        method: "PUT",
        body: JSON.stringify({
          points: toUpsert.map((document, index) => ({
            id: pointIdFor(document.id),
            vector: embeddings[index],
            payload: {
              documentId: document.id,
              title: document.title,
              href: document.href,
              documentType: document.id.startsWith("vehicle-")
                ? "vehicle"
                : "store",
              contentHash: contentHash(document),
            },
          })),
        }),
      });
    }

    if (stalePointIds.length > 0) {
      await this.request(`${this.collectionPath()}/points/delete?wait=true`, {
        method: "POST",
        body: JSON.stringify({ points: stalePointIds }),
      });
    }
  }

  private async generateEmbeddings(texts: string[]): Promise<number[][]> {
    if (!this.embeddingPipelinePromise) {
      this.embeddingPipelinePromise = createFeatureExtractionPipeline(
        "feature-extraction",
        EMBEDDING_MODEL,
        { dtype: "q8" },
      );
    }

    const embeddingPipeline = await this.embeddingPipelinePromise;
    const output = await embeddingPipeline(texts, {
      pooling: "mean",
      normalize: true,
    });
    return output.tolist() as number[][];
  }

  private async request<T>(
    path: string,
    init: { method: string; body?: string },
  ): Promise<T> {
    const response = await this.send(path, init);
    if (!response.ok) {
      const errorDetails = (await response.text())
        .replace(/\s+/g, " ")
        .slice(0, 300);
      throw new Error(
        `Qdrant returned status ${response.status}${errorDetails ? `: ${errorDetails}` : "."}`,
      );
    }

    return (await response.json()) as T;
  }

  private async send(
    path: string,
    init: { method: string; body?: string },
  ): Promise<Response> {
    const { baseUrl, headers } = this.getConnection();

    try {
      return await fetch(`${baseUrl}${path}`, {
        ...init,
        headers,
        cache: "no-store",
      });
    } catch {
      throw new Error("Could not reach the Qdrant server.");
    }
  }
}

function pointIdFor(documentId: string): string {
  const bytes = createHash("sha256")
    .update(`arc-motors-store:${documentId}`)
    .digest();
  bytes[6] = (bytes[6] & 0x0f) | 0x50;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = bytes.subarray(0, 16).toString("hex");

  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

function contentHash(document: KnowledgeDocument): string {
  const value = `${document.title}\n${document.content}\n${document.href}`;
  let hash = 2166136261;

  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }

  return (hash >>> 0).toString(36);
}
