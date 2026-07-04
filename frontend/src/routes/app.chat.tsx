import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Send, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { analysisService } from "@/services/analysis";

export const Route = createFileRoute("/app/chat")({
  head: () => ({ meta: [{ title: "AI Chat — Veritas" }] }),
  component: ChatPage,
});

type Msg = { role: "user" | "assistant"; content: string };

const suggestions = ["What claims are unsupported?", "Summarize this article.", "Show contradictions.", "What are the sources?"];

function ChatPage() {
  const [messages, setMessages] = useState<Msg[]>([
    { role: "assistant", content: "Hi! I've loaded your last analyzed article. Ask me anything about its claims, sources, or contradictions." },
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const mutation = useMutation({
    mutationFn: (msgs: Msg[]) => analysisService.chat(msgs),
    onSuccess: (r) => setMessages((m) => [...m, r]),
  });

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, mutation.isPending]);

  const send = (content: string) => {
    if (!content.trim()) return;
    const next = [...messages, { role: "user" as const, content }];
    setMessages(next);
    setInput("");
    mutation.mutate(next);
  };

  return (
    <div className="mx-auto flex h-[calc(100vh-8rem)] max-w-4xl flex-col">
      <div>
        <h1 className="font-display text-3xl font-semibold">AI Chat</h1>
        <p className="text-sm text-muted-foreground">Interrogate the article. Get sourced answers.</p>
      </div>

      <Card className="glass mt-4 flex flex-1 flex-col overflow-hidden border-0">
        <CardContent ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-6">
          {messages.map((m, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${m.role === "user" ? "bg-gradient-primary text-primary-foreground" : "glass"}`}>
                <div className="whitespace-pre-wrap">{m.content}</div>
              </div>
            </motion.div>
          ))}
          {mutation.isPending && (
            <div className="flex justify-start">
              <div className="glass flex items-center gap-2 rounded-2xl px-4 py-3 text-sm">
                <Sparkles className="h-4 w-4 animate-pulse text-accent" /> Thinking…
              </div>
            </div>
          )}
        </CardContent>

        <div className="border-t border-border p-4">
          {messages.length <= 1 && (
            <div className="mb-3 flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <button key={s} onClick={() => send(s)} className="glass rounded-full px-3 py-1 text-xs hover:bg-accent/10">{s}</button>
              ))}
            </div>
          )}
          <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex gap-2">
            <Input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about the article…" className="bg-muted/40" />
            <Button type="submit" disabled={!input.trim() || mutation.isPending} className="bg-gradient-primary shadow-glow"><Send className="h-4 w-4" /></Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
