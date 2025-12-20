import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Book, Code, Key, FileCode, Zap, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function DocsPage() {
  const sections = [
    {
      icon: Book,
      title: "Guide de démarrage",
      description: "Apprenez les bases pour commencer rapidement avec AutoFlux",
      href: "/docs/getting-started",
    },
    {
      icon: Code,
      title: "API Reference",
      description: "Documentation complète de l'API REST avec exemples de code",
      href: "/docs/api",
    },
    {
      icon: Key,
      title: "Authentification",
      description: "Guide d'authentification et gestion des tokens JWT",
      href: "/docs/auth",
    },
    {
      icon: FileCode,
      title: "SDKs & Libraries",
      description: "Bibliothèques client pour JavaScript, Python et autres langages",
      href: "/docs/sdks",
    },
    {
      icon: Zap,
      title: "Webhooks",
      description: "Configurez des webhooks pour recevoir des notifications en temps réel",
      href: "/docs/webhooks",
    },
    {
      icon: Book,
      title: "Tutoriels",
      description: "Tutoriels pas à pas pour des cas d'usage courants",
      href: "/docs/tutorials",
    },
  ]

  const quickLinks = [
    { title: "Installation", href: "/docs/installation" },
    { title: "Configuration", href: "/docs/configuration" },
    { title: "Exemples de code", href: "/docs/examples" },
    { title: "Dépannage", href: "/docs/troubleshooting" },
    { title: "Changelog", href: "/docs/changelog" },
    { title: "Support", href: "/docs/support" },
  ]

  return (
    <div className="flex min-h-screen flex-col relative">
      <Navbar />
      
      <main className="flex-1 relative z-10">
        {/* Hero Section */}
        <section className="container py-24 md:py-32">
          <div className="flex flex-col items-center gap-6 text-center max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Documentation{" "}
              <span className="text-gradient">complète</span>
            </h1>
            <p className="text-lg text-gray-400 sm:text-xl">
              Tout ce dont vous avez besoin pour intégrer et utiliser AutoFlux efficacement.
            </p>
          </div>
        </section>

        {/* Documentation Sections */}
        <section className="container py-12 pb-24">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
            {sections.map((section, index) => {
              const Icon = section.icon
              return (
                <Card
                  key={index}
                  className="card-hover group border-2 border-gray-700/50 cursor-pointer"
                  asChild
                >
                  <Link href={section.href}>
                    <CardHeader>
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-800/80 border-2 border-gray-600/50 shadow-[0_4px_12px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.1)] group-hover:scale-110 group-hover:border-gray-500/70 transition-all duration-200 mb-4">
                        <Icon className="h-6 w-6 text-gray-300 group-hover:text-white group-hover:scale-110 transition-all duration-200" />
                      </div>
                      <CardTitle className="group-hover:text-white transition-colors duration-200">
                        {section.title}
                      </CardTitle>
                      <CardDescription className="group-hover:text-gray-300 transition-colors duration-200">
                        {section.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-2 text-sm text-gray-400 group-hover:text-white transition-colors">
                        En savoir plus
                        <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                      </div>
                    </CardContent>
                  </Link>
                </Card>
              )
            })}
          </div>
        </section>

        {/* Quick Links */}
        <section className="container py-12 pb-24 border-t border-gray-800">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">
              Liens rapides
            </h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {quickLinks.map((link, idx) => (
                <Button
                  key={idx}
                  variant="outline"
                  className="justify-start h-auto py-4 px-6 hover:scale-105"
                  asChild
                >
                  <Link href={link.href}>
                    {link.title}
                  </Link>
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="container py-12 pb-24">
          <Card className="max-w-2xl mx-auto border-2 border-gray-700/50 bg-gradient-to-br from-gray-900/50 to-black/50">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl mb-2">Besoin d&apos;aide ?</CardTitle>
              <CardDescription>
                Notre équipe est là pour vous aider à démarrer rapidement.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="gradient" size="lg" asChild>
                <Link href="/contact">Nous contacter</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/register">Commencer gratuitement</Link>
              </Button>
            </CardContent>
          </Card>
        </section>
      </main>

      <Footer />
    </div>
  )
}


