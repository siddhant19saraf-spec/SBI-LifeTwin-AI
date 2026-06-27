"use client";
import Navbar from "@/components/Navbar";
import AIChatAssistant from "@/components/AIChatAssistant";

export default function DemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-16">{children}</main>
      <AIChatAssistant />
    </>
  );
}
