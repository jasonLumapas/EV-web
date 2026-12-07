import type {
  ChatTurn,
  KnowledgeDocument,
  KnowledgeSource,
  StoreAnswer,
} from "@/domain/knowledge-document";
import { storeProfile } from "@/domain/store";

export type RetrievedDocument = {
  document: KnowledgeDocument;
  score: number;
};

export interface StoreKnowledgeRepository {
  getAll(): Promise<KnowledgeDocument[]>;
}

export interface KnowledgeRetriever {
  retrieve(
    query: string,
    documents: KnowledgeDocument[],
    limit: number,
  ): Promise<RetrievedDocument[]>;
}

export interface AnswerGenerator {
  generate(input: {
    question: string;
    history: ChatTurn[];
    references: RetrievedDocument[];
  }): Promise<string>;
}

export class AskStoreAssistant {
  constructor(
    private readonly knowledge: StoreKnowledgeRepository,
    private readonly retriever: KnowledgeRetriever,
    private readonly answerGenerator: AnswerGenerator,
  ) {}

  async execute(question: string, history: ChatTurn[]): Promise<StoreAnswer> {
    const documents = await this.knowledge.getAll();
    const references = await this.retriever.retrieve(question, documents, 4);

    if (references.length === 0) {
      return {
        answer: `I couldn't find that in the store information I have. You can reach ${storeProfile.name} at ${storeProfile.email} or ${storeProfile.phone}.`,
        sources: [],
      };
    }

    const answer = await this.answerGenerator.generate({
      question,
      history,
      references,
    });

    const sources: KnowledgeSource[] = references.map(({ document }) => ({
      id: document.id,
      title: document.title,
      href: document.href,
    }));

    return { answer, sources };
  }
}
