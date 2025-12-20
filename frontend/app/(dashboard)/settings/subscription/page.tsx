"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, Crown, Zap } from "lucide-react"
import Link from "next/link"

export default function SubscriptionPage() {
  const currentPlan = {
    name: "Free",
    price: "0",
    features: [
      "10 jobs par mois",
      "100MB de stockage",
      "Format PDF uniquement",
      "Support par email",
    ],
  }

  const availablePlans = [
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
      ],
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Abonnement</h1>
        <p className="text-muted-foreground mt-1">
          Gérez votre plan d&apos;abonnement et vos factures
        </p>
      </div>

      {/* Current Plan */}
      <Card className="border-2 border-gray-700/50">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl mb-2">Plan actuel</CardTitle>
              <CardDescription>Votre plan d&apos;abonnement actuel</CardDescription>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-800/80 border-2 border-gray-600/50">
              <Zap className="h-6 w-6 text-gray-300" />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-4xl font-bold">{currentPlan.name}</span>
                <span className="text-gray-400 text-lg">- {currentPlan.price}€/mois</span>
              </div>
              <ul className="space-y-2">
                {currentPlan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-gray-800/80 border border-gray-600/50">
                      <Check className="h-3 w-3 text-gray-300" />
                    </div>
                    <span className="text-sm text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Available Plans */}
      <div>
        <h2 className="text-2xl font-semibold mb-6">Plans disponibles</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {availablePlans.map((plan, index) => (
            <Card
              key={index}
              className={cn(
                "card-hover border-2 border-gray-700/50 relative",
                plan.popular && "border-gray-500/80 shadow-[0_8px_32px_rgba(0,0,0,0.6)]"
              )}
            >
              {plan.popular && (
                <div className="absolute -top-4 right-4">
                  <span className="bg-gradient-to-r from-gray-400 via-gray-300 to-white text-black px-3 py-1 rounded-full text-xs font-semibold shadow-lg flex items-center gap-1">
                    <Crown className="h-3 w-3" />
                    Recommandé
                  </span>
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold">{plan.price}</span>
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
              <CardContent>
                <Button
                  variant={plan.popular ? "gradient" : "outline"}
                  className="w-full"
                  size="lg"
                  asChild
                >
                  <Link href={plan.name === "Enterprise" ? "/contact" : "#"}>
                    {plan.name === "Enterprise" ? "Nous contacter" : "Upgrader"}
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Billing History */}
      <Card className="border-2 border-gray-700/50">
        <CardHeader>
          <CardTitle>Historique de facturation</CardTitle>
          <CardDescription>Vos factures et reçus</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-gray-400">
            <p>Aucune facture pour le moment</p>
            <p className="text-sm mt-2">Les factures apparaîtront ici une fois que vous aurez souscrit à un plan payant.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function cn(...classes: (string | undefined)[]): string {
  return classes.filter(Boolean).join(" ")
}

