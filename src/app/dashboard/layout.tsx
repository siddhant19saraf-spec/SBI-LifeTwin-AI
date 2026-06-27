import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import AIChatAssistant from "@/components/AIChatAssistant"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-navy">
      <Navbar />
      <main className="pt-24 pb-16 px-4 md:px-8 lg:px-12 max-w-7xl mx-auto">
        {children}
      </main>
      <Footer />
      <AIChatAssistant />
    </div>
  )
}
