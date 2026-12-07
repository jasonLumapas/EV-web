import { AskStoreAssistant } from "@/application/store-assistant";
import { vehicleRepository } from "@/infrastructure/dependencies";
import { StoreKnowledgeBase } from "@/infrastructure/store-knowledge-repository";
import { QdrantVectorKnowledgeRetriever } from "@/infrastructure/qdrant-vector-knowledge-retriever";
import { GroqAnswerGenerator } from "@/infrastructure/groq/groq-answer-generator";
import { GroqClient } from "@/infrastructure/groq/groq-client";

const groqClient = new GroqClient();
const knowledgeBase = new StoreKnowledgeBase(vehicleRepository);
const knowledgeRetriever = new QdrantVectorKnowledgeRetriever();
const answerGenerator = new GroqAnswerGenerator(groqClient);

export const askStoreAssistant = new AskStoreAssistant(
  knowledgeBase,
  knowledgeRetriever,
  answerGenerator,
);
