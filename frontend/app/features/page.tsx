import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Clock, Shield, Zap, Layers, Cloud, Lock, BarChart3, Settings, Download } from "lucide-react"

export default function FeaturesPage() {
  const features = [
    {
      icon: FileText,
      title: "Traitement par lots",
      description: "Traitez des centaines de fichiers DWG simultanément avec notre système de file d'attente performant et scalable.",
    },
    {
      icon: Clock,
      title: "Temps réel",
      description: "Suivez la progression de vos jobs en temps réel avec des mises à jour instantanées via WebSocket.",
    },
    {
      icon: Shield,
      title: "Sécurité maximale",
      description: "Vos fichiers sont chiffrés et stockés de manière sécurisée. Conformité GDPR garantie.",
    },
    {
      icon: Zap,
      title: "Performance optimale",
      description: "Traitement ultra-rapide grâce à notre infrastructure optimisée et notre système de cache intelligent.",
    },
    {
      icon: Layers,
      title: "Multi-formats",
      description: "Conversion vers PDF, PNG, JPEG avec des options de qualité personnalisables.",
    },
    {
      icon: Cloud,
      title: "Stockage cloud",
      description: "Stockage sécurisé sur AWS S3 avec accès rapide et fiable à vos fichiers convertis.",
    },
    {
      icon: Lock,
      title: "API sécurisée",
      description: "API REST complète avec authentification JWT et rate limiting pour une intégration sécurisée.",
    },
    {
      icon: BarChart3,
      title: "Analytics",
      description: "Suivez vos statistiques de traitement, quotas d'utilisation et performances en temps réel.",
    },
    {
      icon: Settings,
      title: "Templates réutilisables",
      description: "Créez et réutilisez des configurations de traitement pour automatiser vos workflows.",
    },
    {
      icon: Download,
      title: "Téléchargement batch",
      description: "Téléchargez tous vos fichiers convertis en une seule archive ZIP pour un gain de temps.",
    },
  ]

  return (
    <div className="flex min-h-screen flex-col relative">
      <Navbar />
      
      <main className="flex-1 relative z-10">
        {/* Hero Section */}
        <section className="container py-24 md:py-32">
          <div className="flex flex-col items-center gap-6 text-center max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Fonctionnalités{" "}
              <span className="text-gradient">puissantes</span>
            </h1>
            <p className="text-lg text-gray-400 sm:text-xl">
              Découvrez toutes les fonctionnalités qui font d&apos;AutoFlux la solution idéale pour vos besoins de traitement DWG.
            </p>
          </div>
        </section>

        {/* Features Grid */}
        <section className="container py-12 pb-24">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card
                  key={index}
                  className="card-hover group border-2 border-gray-700/50 cursor-pointer"
                >
                  <CardHeader>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-800/80 border-2 border-gray-600/50 shadow-[0_4px_12px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.1)] group-hover:scale-110 group-hover:border-gray-500/70 transition-all duration-200 mb-4">
                      <Icon className="h-6 w-6 text-gray-300 group-hover:text-white group-hover:scale-110 transition-all duration-200" />
                    </div>
                    <CardTitle className="group-hover:text-white transition-colors duration-200">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="group-hover:text-gray-300 transition-colors duration-200">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}


