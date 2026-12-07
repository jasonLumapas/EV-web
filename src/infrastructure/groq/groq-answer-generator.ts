import type { ChatTurn } from "@/domain/knowledge-document";
import type {
  AnswerGenerator,
  RetrievedDocument,
} from "@/application/store-assistant";
import type { GroqClient } from "@/infrastructure/groq/groq-client";

export class GroqAnswerGenerator implements AnswerGenerator {
  constructor(private readonly client: GroqClient) {}

  generate(input: {
    question: string;
    history: ChatTurn[];
    references: RetrievedDocument[];
  }): Promise<string> {
    return this.client.generateAnswer(input);
  }
}
