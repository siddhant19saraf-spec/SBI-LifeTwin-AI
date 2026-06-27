"use client";

import { useState, useRef, useEffect } from "react";
import {
  Brain,
  ChevronDown,
  MessageSquare,
  Send,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { mockChatHistory } from "@/lib/mock-data";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export function AIChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages] = useState<Message[]>(mockChatHistory);
  const [isTyping] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <>
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-[380px] max-w-[calc(100vw-48px)] glass-card overflow-hidden animate-scale-in">
          <div className="navy-gradient px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                <Brain className="w-4 h-4 text-sbi" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">AI Financial Twin</p>
                <p className="text-xs text-white/50">Always monitoring</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              className="text-white/50 hover:text-white hover:bg-white/10 h-8 w-8"
            >
              <ChevronDown className="h-4 w-4" />
            </Button>
          </div>

          <div className="h-[400px] overflow-y-auto p-4 space-y-3 bg-gradient-to-b from-transparent via-transparent to-white/50 dark:to-black/20">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={cn(
                  "flex",
                  msg.role === "user" ? "justify-end" : "justify-start"
                )}
              >
                <div
                  className={cn(
                    "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                    msg.role === "user"
                      ? "bg-sbi text-white rounded-br-md shadow-md shadow-sbi/20"
                      : "glass text-foreground rounded-bl-md"
                  )}
                >
                  {msg.content.split("\n").map((line, j) => (
                    <span key={j}>
                      {line}
                      {j < msg.content.split("\n").length - 1 && <br />}
                    </span>
                  ))}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="glass rounded-2xl rounded-bl-md px-4 py-3">
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-sbi/60 animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 rounded-full bg-sbi/60 animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 rounded-full bg-sbi/60 animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-3 border-t border-gray-100 dark:border-white/10">
            <div className="flex items-center gap-2">
              <Input
                placeholder="AI chat in demo mode"
                disabled
                className="bg-gray-50 dark:bg-white/5 border-gray-200 dark:border-white/10 text-sm"
              />
              <Button
                size="icon"
                disabled
                className="bg-sbi/30 text-white/50 h-9 w-9 rounded-lg shrink-0"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}

      <Button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full shadow-xl transition-all duration-300",
          isOpen
            ? "bg-navy hover:bg-navy-light scale-90"
            : "bg-gradient-to-br from-sbi to-blue-500 hover:shadow-2xl hover:shadow-sbi/30 hover:scale-105 sbi-glow"
        )}
      >
        {isOpen ? (
          <X className="h-6 w-6 text-white" />
        ) : (
          <MessageSquare className="h-6 w-6 text-white" />
        )}
      </Button>
    </>
  );
}
export default AIChatAssistant;
