import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Check } from "lucide-react"
import Link from "next/link"

export default function PricingPage() {
  const plans = [
    {
      name: "Free",
      price: "0",
      period: "€/mois",
      description: "Parfait pour tester et petits projets",
      features: [
        "10 jobs par mois",
        "100MB de stockage",
        "Format PDF uniquement",
        "Support par email",
        "API basique",
      ],
      cta: "Commencer gratuitement",
      popular: false,
    },
    {
      name: "Pro",
      price: "29",
      period: "€/mois",
      description: "Pour les professionnels et équipes",
      features: [
        "100 jobs par mois",
        "10GB de stockage",
        "Tous les formats (PDF, PNG, JPEG)",
        "Support prioritaire",
        "API complète",
        "Templates illimités",
        "Webhooks",
        "Analytics avancés",
      ],
      cta: "Essayer Pro",
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Sur mesure",
      period: "",
      description: "Pour les grandes organisations",
      features: [
        "Jobs illimités",
        "Stockage illimité",
        "Tous les formats",
        "Support dédié 24/7",
        "API personnalisée",
        "SLA garanti",
        "Intégration sur site",
        "Formation équipe",
        "Gestion des utilisateurs",
      ],
      cta: "Nous contacter",
      popular: false,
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
              Tarification{" "}
              <span className="text-gradient">simple</span>
            </h1>
            <p className="text-lg text-gray-400 sm:text-xl">
              Choisissez le plan qui correspond à vos besoins. Changez ou annulez à tout moment.
            </p>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="container py-12 pb-24">
          <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <Card
                key={index}
                className={cn(
                  "card-hover border-2 border-gray-700/50 relative",
                  plan.popular && "border-gray-500/80 shadow-[0_8px_32px_rgba(0,0,0,0.6)] scale-105"
                )}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-gradient-to-r from-gray-400 via-gray-300 to-white text-black px-4 py-1 rounded-full text-xs font-semibold shadow-lg">
                      Populaire
                    </span>
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold">
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span className="text-gray-400 text-lg">{plan.period}</span>
                    )}
                  </div>
                  <CardDescription className="mt-2">{plan.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-3">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-gray-800/80 border border-gray-600/50 mt-0.5 flex-shrink-0">
                          <Check className="h-3 w-3 text-gray-300" />
                        </div>
                        <span className="text-sm text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button
                    variant={plan.popular ? "gradient" : "outline"}
                    className="w-full"
                    size="lg"
                    asChild
                  >
                    <Link href={plan.name === "Enterprise" ? "/contact" : "/register"}>
                      {plan.cta}
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>

        {/* FAQ Section */}
        <section className="container py-12 pb-24 border-t border-gray-800">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">
              Questions fréquentes
            </h2>
            <div className="space-y-6">
              {[
                {
                  q: "Puis-je changer de plan à tout moment ?",
                  a: "Oui, vous pouvez upgrader ou downgrader votre plan à tout moment. Les changements prennent effet immédiatement.",
                },
                {
                  q: "Y a-t-il un engagement ?",
                  a: "Non, tous nos plans sont sans engagement. Vous pouvez annuler à tout moment.",
                },
                {
                  q: "Que se passe-t-il si je dépasse mes limites ?",
                  a: "Nous vous enverrons une notification. Vous pourrez soit upgrader votre plan, soit attendre le prochain cycle de facturation.",
                },
                {
                  q: "Les données sont-elles sécurisées ?",
                  a: "Absolument. Tous les fichiers sont chiffrés et stockés de manière sécurisée sur AWS S3. Nous respectons le RGPD.",
                },
              ].map((faq, idx) => (
                <Card key={idx} className="border-2 border-gray-700/50">
                  <CardHeader>
                    <CardTitle className="text-lg">{faq.q}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-400">{faq.a}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

function cn(...classes: (string | undefined)[]): string {
  return classes.filter(Boolean).join(" ")
}


