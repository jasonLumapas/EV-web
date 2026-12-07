export type KnowledgeDocument = {
  id: string;
  title: string;
  content: string;
  href: string;
};

export type ChatTurn = {
  role: "user" | "assistant";
  content: string;
};

export type KnowledgeSource = Pick<KnowledgeDocument, "id" | "title" | "href">;

export type StoreAnswer = {
  answer: string;
  sources: KnowledgeSource[];
};
