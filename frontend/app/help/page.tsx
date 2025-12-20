import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, HelpCircle, BookOpen, MessageSquare } from "lucide-react"
import Link from "next/link"

export default function HelpPage() {
  const categories = [
    {
      title: "Premiers pas",
      articles: [
        "Comment créer mon premier job ?",
        "Comment uploader des fichiers DWG ?",
        "Quels formats sont supportés ?",
        "Comment télécharger les résultats ?",
      ],
    },
    {
      title: "Gestion des jobs",
      articles: [
        "Suivre la progression d'un job",
        "Annuler un job en cours",
        "Gérer l'historique des jobs",
        "Comprendre les statuts de jobs",
      ],
    },
    {
      title: "Templates",
      articles: [
        "Créer un template",
        "Utiliser un template existant",
        "Modifier un template",
        "Partager des templates",
      ],
    },
    {
      title: "API & Intégration",
      articles: [
        "Authentification API",
        "Créer un job via API",
        "Webhooks et notifications",
        "Exemples de code",
      ],
    },
    {
      title: "Facturation",
      articles: [
        "Changer de plan",
        "Comprendre ma facture",
        "Gérer le paiement",
        "Annuler mon abonnement",
      ],
    },
    {
      title: "Dépannage",
      articles: [
        "Mon job est bloqué",
        "Erreur de conversion",
        "Problème de téléchargement",
        "Contacter le support",
      ],
    },
  ]

  return (
    <div className="flex min-h-screen flex-col relative">
      <Navbar />
      
      <main className="flex-1 relative z-10">
        {/* Hero Section */}
        <section className="container py-24 md:py-32">
          <div className="flex flex-col items-center gap-6 text-center max-w-3xl mx-auto">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-800/80 border-2 border-gray-600/50">
              <HelpCircle className="h-8 w-8 text-gray-300" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Centre d&apos;aide
            </h1>
            <p className="text-lg text-gray-400 sm:text-xl">
              Trouvez rapidement les réponses à vos questions
            </p>
            
            {/* Search Bar */}
            <div className="w-full max-w-2xl mt-8">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  type="search"
                  placeholder="Rechercher dans l'aide..."
                  className="pl-12 h-12 text-base"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="container py-12 pb-24">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, index) => (
              <Card
                key={index}
                className="card-hover group border-2 border-gray-700/50 cursor-pointer"
              >
                <CardHeader>
                  <CardTitle className="group-hover:text-white transition-colors duration-200">
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {category.articles.map((article, idx) => (
                      <li key={idx}>
                        <Link
                          href={`/help/${category.title.toLowerCase().replace(/\s+/g, "-")}/${idx}`}
                          className="text-sm text-gray-400 hover:text-white transition-colors duration-150 flex items-center gap-2 group/link"
                        >
                          <BookOpen className="h-3 w-3 opacity-0 group-hover/link:opacity-100 transition-opacity" />
                          {article}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Contact Support */}
        <section className="container py-12 pb-24 border-t border-gray-800">
          <Card className="max-w-2xl mx-auto border-2 border-gray-700/50 bg-gradient-to-br from-gray-900/50 to-black/50">
            <CardHeader className="text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-800/80 border-2 border-gray-600/50 mx-auto mb-4">
                <MessageSquare className="h-6 w-6 text-gray-300" />
              </div>
              <CardTitle className="text-2xl mb-2">Besoin d&apos;aide supplémentaire ?</CardTitle>
              <CardDescription>
                Notre équipe de support est là pour vous aider
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="gradient" size="lg" asChild>
                <Link href="/contact">Contacter le support</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/docs">Voir la documentation</Link>
              </Button>
            </CardContent>
          </Card>
        </section>
      </main>

      <Footer />
    </div>
  )
}

