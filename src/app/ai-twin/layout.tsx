import Navbar from "@/components/Navbar";
import AIChatAssistant from "@/components/AIChatAssistant";

export default function AITwinLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <AIChatAssistant />
    </>
  );
}
