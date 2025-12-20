import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Logo } from "@/components/ui/Logo"
import { FileText, Clock, Shield, ArrowRight } from "lucide-react"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col relative">
      <Navbar />
      
      <main className="flex-1 relative z-10">
        {/* Hero Section */}
        <section className="container py-24 md:py-32">
          <div className="flex flex-col items-center gap-8 text-center">
            <Logo size="lg" showText={false} className="mb-4" />
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl md:text-7xl">
              Automatisez vos{" "}
              <span className="text-gradient">fichiers AutoCAD</span>
            </h1>
            <p className="max-w-[700px] text-lg text-gray-400 sm:text-xl">
              Traitez des centaines de fichiers DWG en quelques clics. 
              Conversion, extraction de métadonnées, et bien plus encore.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button size="lg" variant="gradient" asChild>
                <Link href="/register">
                  Commencer gratuitement
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/docs">Documentation</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="container py-24 border-t border-gray-800">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="flex flex-col gap-4 p-6 rounded-xl border-2 border-gray-700/50 bg-black/60 backdrop-blur-sm hover:border-gray-500/80 hover:shadow-[0_12px_32px_rgba(0,0,0,0.7)] hover:scale-[1.02] hover:-translate-y-1 transition-all duration-200 ease-out shadow-[0_4px_16px_rgba(0,0,0,0.4)] cursor-pointer group">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-800/80 border-2 border-gray-600/50 shadow-[0_4px_12px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.1)] group-hover:scale-110 group-hover:border-gray-500/70 transition-all duration-200">
                <FileText className="h-6 w-6 text-gray-300 group-hover:text-white group-hover:scale-110 transition-all duration-200" />
              </div>
              <h3 className="text-xl font-semibold group-hover:text-white transition-colors duration-200">Traitement par lots</h3>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-200">
                Traitez des centaines de fichiers DWG simultanément avec notre système de file d&apos;attente performant.
              </p>
            </div>
            <div className="flex flex-col gap-4 p-6 rounded-xl border-2 border-gray-700/50 bg-black/60 backdrop-blur-sm hover:border-gray-600/70 hover:shadow-[0_8px_24px_rgba(0,0,0,0.6)] transition-all duration-300 shadow-[0_4px_16px_rgba(0,0,0,0.4)]">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-800/80 border-2 border-gray-600/50 shadow-[0_4px_12px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.1)] group-hover:scale-110 group-hover:border-gray-500/70 transition-all duration-200">
                <Clock className="h-6 w-6 text-gray-300 group-hover:text-white group-hover:scale-110 transition-all duration-200" />
              </div>
              <h3 className="text-xl font-semibold group-hover:text-white transition-colors duration-200">Temps réel</h3>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-200">
                Suivez la progression de vos jobs en temps réel avec des mises à jour instantanées.
              </p>
            </div>
            <div className="flex flex-col gap-4 p-6 rounded-xl border-2 border-gray-700/50 bg-black/60 backdrop-blur-sm hover:border-gray-500/80 hover:shadow-[0_12px_32px_rgba(0,0,0,0.7)] hover:scale-[1.02] hover:-translate-y-1 transition-all duration-200 ease-out shadow-[0_4px_16px_rgba(0,0,0,0.4)] cursor-pointer group">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-800/80 border-2 border-gray-600/50 shadow-[0_4px_12px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.1)] group-hover:scale-110 group-hover:border-gray-500/70 transition-all duration-200">
                <Shield className="h-6 w-6 text-gray-300 group-hover:text-white group-hover:scale-110 transition-all duration-200" />
              </div>
              <h3 className="text-xl font-semibold group-hover:text-white transition-colors duration-200">Sécurisé</h3>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-200">
                Vos fichiers sont chiffrés et stockés de manière sécurisée. Conformité GDPR garantie.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

