"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Icon } from "@/components/icons";
import type { ChatTurn, KnowledgeSource } from "@/domain/knowledge-document";
import { storeProfile } from "@/domain/store";

type ChatMessage = ChatTurn & {
  id: string;
  sources?: KnowledgeSource[];
};

type ChatApiResponse = {
  answer?: string;
  sources?: KnowledgeSource[];
  error?: string;
};

const starterMessage: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content: "Hi! I can help with our electric cars, store details, and current offers. What are you curious about?",
};

const suggestedQuestions = [
  "Which car has the longest range?",
  "What offers are available?",
  "Where is the store?",
];

export function StoreChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([starterMessage]);
  const [draft, setDraft] = useState("");
  const [isSending, setIsSending] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [isOpen, messages, isSending]);

  async function sendMessage(rawMessage: string) {
    const message = rawMessage.trim();
    if (!message || isSending) return;

    const history = messages
      .filter((item) => item.id !== "welcome")
      .slice(-6)
      .map(({ role, content }) => ({ role, content }));
    const userMessage: ChatMessage = {
      id: createMessageId(),
      role: "user",
      content: message,
    };

    setMessages((current) => [...current, userMessage]);
    setDraft("");
    setIsSending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, history }),
      });
      const responseText = await response.text();
      let payload: ChatApiResponse;
      try {
        payload = JSON.parse(responseText) as ChatApiResponse;
      } catch {
        console.error("Store chat API returned a non-JSON response", {
          status: response.status,
          requestId: response.headers.get("x-vercel-id"),
        });
        throw new Error(
          "The assistant is temporarily unavailable. Please try again in a moment.",
        );
      }

      if (!response.ok) {
        throw new Error(payload.error || "The assistant could not answer right now.");
      }

      setMessages((current) => [
        ...current,
        {
          id: createMessageId(),
          role: "assistant",
          content: payload.answer || "I couldn't create an answer. Please try again.",
          sources: payload.sources ?? [],
        },
      ]);
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          id: createMessageId(),
          role: "assistant",
          content:
            error instanceof Error
              ? error.message
              : `I can't reach the assistant right now. You can email ${storeProfile.email} or call ${storeProfile.phone}.`,
        },
      ]);
    } finally {
      setIsSending(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage(draft);
  }

  function closeChat() {
    setIsOpen(false);
    launcherRef.current?.focus();
  }

  return (
    <aside className="store-chat" aria-label="Arc Motors assistant">
      {isOpen && (
        <section className="chat-panel" role="dialog" aria-labelledby="chat-title">
          <header className="chat-header">
            <span className="chat-avatar"><Icon name="spark" /></span>
            <div className="chat-header-copy">
              <strong id="chat-title">A little help, right here.</strong>
              <span><i /> Arc Motors assistant</span>
            </div>
            <button className="chat-close" type="button" onClick={closeChat} aria-label="Close chat">
              <Icon name="x" />
            </button>
          </header>

          <div className="chat-messages" aria-live="polite" aria-relevant="additions text">
            {messages.map((item) => (
              <article className={`chat-message chat-message-${item.role}`} key={item.id}>
                <p>{item.content}</p>
                {item.sources && item.sources.length > 0 && (
                  <div className="chat-sources" aria-label="Answer sources">
                    {item.sources.map((source) => (
                      <Link href={source.href} key={source.id} onClick={() => setIsOpen(false)}>
                        {source.title}
                      </Link>
                    ))}
                  </div>
                )}
              </article>
            ))}
            {messages.length === 1 && (
              <div className="chat-suggestions" aria-label="Suggested questions">
                {suggestedQuestions.map((question) => (
                  <button key={question} type="button" onClick={() => void sendMessage(question)}>
                    {question}<Icon name="arrowUpRight" />
                  </button>
                ))}
              </div>
            )}
            {isSending && (
              <p className="chat-thinking" role="status"><span /> Looking through our store info…</p>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form className="chat-compose" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="store-chat-input">Ask Arc Motors a question</label>
            <input
              id="store-chat-input"
              ref={inputRef}
              type="text"
              maxLength={600}
              placeholder="Ask us anything…"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              disabled={isSending}
            />
            <button type="submit" disabled={!draft.trim() || isSending} aria-label="Send message">
              <Icon name="arrow" />
            </button>
          </form>
          <p className="chat-footnote">Answers are based on the store information shown on this site.</p>
        </section>
      )}

      <button
        className="chat-launcher"
        type="button"
        ref={launcherRef}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className="chat-launcher-icon"><Icon name={isOpen ? "x" : "spark"} /></span>
        <span>{isOpen ? "Close chat" : "Ask Arc"}</span>
        {!isOpen && <span className="chat-launcher-dot" />}
      </button>
    </aside>
  );
}

function createMessageId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}
