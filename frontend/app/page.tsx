import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Zap, FileText, Clock, Shield, ArrowRight } from "lucide-react"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="container py-24 md:py-32">
          <div className="flex flex-col items-center gap-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-green-600 to-emerald-600 shadow-lg shadow-green-900/50">
              <Zap className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl md:text-7xl">
              Automatisez vos{" "}
              <span className="text-gradient">fichiers AutoCAD</span>
            </h1>
            <p className="max-w-[700px] text-lg text-muted-foreground sm:text-xl">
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
        <section className="container py-24 border-t">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="flex flex-col gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Traitement par lots</h3>
              <p className="text-muted-foreground">
                Traitez des centaines de fichiers DWG simultanément avec notre système de file d&apos;attente performant.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Temps réel</h3>
              <p className="text-muted-foreground">
                Suivez la progression de vos jobs en temps réel avec des mises à jour instantanées.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Sécurisé</h3>
              <p className="text-muted-foreground">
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

