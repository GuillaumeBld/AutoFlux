import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col relative">
      <Navbar />
      
      <main className="flex-1 relative z-10">
        <section className="container py-24 md:py-32">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold tracking-tight mb-6">
              Conditions d&apos;{" "}
              <span className="text-gradient">utilisation</span>
            </h1>
            <p className="text-lg text-gray-400 mb-12">
              Dernière mise à jour : {new Date().toLocaleDateString("fr-FR", { year: "numeric", month: "long", day: "numeric" })}
            </p>

            <div className="space-y-8">
              <Card className="border-2 border-gray-700/50">
                <CardHeader>
                  <CardTitle>1. Acceptation des conditions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-gray-300">
                  <p>
                    En accédant et en utilisant AutoFlux, vous acceptez d&apos;être lié par ces conditions d&apos;utilisation. 
                    Si vous n&apos;acceptez pas ces conditions, veuillez ne pas utiliser nos services.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-gray-700/50">
                <CardHeader>
                  <CardTitle>2. Utilisation du service</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-gray-300">
                  <p>Vous vous engagez à :</p>
                  <ul className="list-disc list-inside space-y-2 text-gray-400 ml-4">
                    <li>Utiliser le service uniquement à des fins légales</li>
                    <li>Ne pas tenter d&apos;accéder à des zones non autorisées</li>
                    <li>Ne pas perturber ou endommager le service</li>
                    <li>Respecter les limites de votre plan d&apos;abonnement</li>
                    <li>Maintenir la confidentialité de vos identifiants</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-2 border-gray-700/50">
                <CardHeader>
                  <CardTitle>3. Propriété intellectuelle</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-gray-300">
                  <p>
                    Le service AutoFlux et son contenu sont protégés par les lois sur la propriété intellectuelle. 
                    Vous conservez tous les droits sur vos fichiers uploadés.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-gray-700/50">
                <CardHeader>
                  <CardTitle>4. Limitation de responsabilité</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-gray-300">
                  <p>
                    AutoFlux est fourni &quot;en l&apos;état&quot;. Nous ne garantissons pas que le service sera 
                    ininterrompu, sécurisé ou exempt d&apos;erreurs. Nous ne serons pas responsables des dommages 
                    indirects ou consécutifs.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-gray-700/50">
                <CardHeader>
                  <CardTitle>5. Facturation et remboursements</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-gray-300">
                  <p>
                    Les abonnements sont facturés à l&apos;avance. Vous pouvez annuler à tout moment, 
                    mais aucun remboursement ne sera effectué pour la période en cours.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-gray-700/50">
                <CardHeader>
                  <CardTitle>6. Modifications</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-gray-300">
                  <p>
                    Nous nous réservons le droit de modifier ces conditions à tout moment. 
                    Les modifications prendront effet dès leur publication sur cette page.
                  </p>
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


