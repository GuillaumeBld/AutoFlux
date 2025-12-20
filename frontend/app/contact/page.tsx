import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail, MessageSquare, Phone } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col relative">
      <Navbar />
      
      <main className="flex-1 relative z-10">
        {/* Hero Section */}
        <section className="container py-24 md:py-32">
          <div className="flex flex-col items-center gap-6 text-center max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Contactez{" "}
              <span className="text-gradient">notre équipe</span>
            </h1>
            <p className="text-lg text-gray-400 sm:text-xl">
              Nous sommes là pour répondre à toutes vos questions et vous aider à démarrer.
            </p>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="container py-12 pb-24">
          <div className="grid gap-8 lg:grid-cols-2 max-w-6xl mx-auto">
            {/* Contact Form */}
            <Card className="border-2 border-gray-700/50">
              <CardHeader>
                <CardTitle className="text-2xl">Envoyez-nous un message</CardTitle>
                <CardDescription>
                  Remplissez le formulaire et nous vous répondrons dans les plus brefs délais.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium">
                      Nom complet
                    </label>
                    <Input id="name" placeholder="Jean Dupont" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium">
                      Email
                    </label>
                    <Input id="email" type="email" placeholder="votre@email.com" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium">
                      Sujet
                    </label>
                    <Input id="subject" placeholder="Question sur..." />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium">
                      Message
                    </label>
                    <textarea
                      id="message"
                      className="flex min-h-[120px] w-full rounded-lg border-2 border-gray-700/50 bg-black/60 backdrop-blur-sm px-4 py-2.5 text-sm placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black transition-all duration-150 ease-out focus:border-gray-500/80 hover:border-gray-600/80 hover:bg-black/70"
                      placeholder="Votre message..."
                    />
                  </div>
                  <Button variant="gradient" className="w-full" size="lg">
                    Envoyer le message
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <div className="space-y-6">
              <Card className="border-2 border-gray-700/50">
                <CardHeader>
                  <CardTitle>Informations de contact</CardTitle>
                  <CardDescription>
                    Autres moyens de nous joindre
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-800/80 border-2 border-gray-600/50">
                      <Mail className="h-5 w-5 text-gray-300" />
                    </div>
                    <div>
                      <p className="font-medium mb-1">Email</p>
                      <p className="text-sm text-gray-400">support@autoflux.fr</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-800/80 border-2 border-gray-600/50">
                      <MessageSquare className="h-5 w-5 text-gray-300" />
                    </div>
                    <div>
                      <p className="font-medium mb-1">Support</p>
                      <p className="text-sm text-gray-400">Réponse sous 24h</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-800/80 border-2 border-gray-600/50">
                      <Phone className="h-5 w-5 text-gray-300" />
                    </div>
                    <div>
                      <p className="font-medium mb-1">Téléphone</p>
                      <p className="text-sm text-gray-400">Disponible pour Enterprise</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-gray-700/50">
                <CardHeader>
                  <CardTitle>Horaires de support</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Lundi - Vendredi</span>
                      <span className="text-gray-300">9h - 18h CET</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Samedi - Dimanche</span>
                      <span className="text-gray-300">Fermé</span>
                    </div>
                    <div className="pt-4 border-t border-gray-800">
                      <p className="text-gray-400 text-xs">
                        Support 24/7 disponible pour les clients Enterprise
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}


