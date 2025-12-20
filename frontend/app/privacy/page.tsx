import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col relative">
      <Navbar />
      
      <main className="flex-1 relative z-10">
        <section className="container py-24 md:py-32">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold tracking-tight mb-6">
              Politique de{" "}
              <span className="text-gradient">confidentialité</span>
            </h1>
            <p className="text-lg text-gray-400 mb-12">
              Dernière mise à jour : {new Date().toLocaleDateString("fr-FR", { year: "numeric", month: "long", day: "numeric" })}
            </p>

            <div className="space-y-8">
              <Card className="border-2 border-gray-700/50">
                <CardHeader>
                  <CardTitle>1. Collecte des données</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-gray-300">
                  <p>
                    Nous collectons les informations que vous nous fournissez directement lorsque vous créez un compte, 
                    utilisez nos services ou nous contactez.
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-gray-400 ml-4">
                    <li>Nom et adresse email</li>
                    <li>Fichiers DWG que vous uploadez</li>
                    <li>Informations de paiement (traitées par Stripe)</li>
                    <li>Données d&apos;utilisation et logs</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-2 border-gray-700/50">
                <CardHeader>
                  <CardTitle>2. Utilisation des données</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-gray-300">
                  <p>Nous utilisons vos données pour :</p>
                  <ul className="list-disc list-inside space-y-2 text-gray-400 ml-4">
                    <li>Fournir et améliorer nos services</li>
                    <li>Traiter vos fichiers DWG</li>
                    <li>Vous envoyer des notifications importantes</li>
                    <li>Gérer votre compte et facturation</li>
                    <li>Assurer la sécurité de nos services</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-2 border-gray-700/50">
                <CardHeader>
                  <CardTitle>3. Protection des données</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-gray-300">
                  <p>
                    Nous mettons en œuvre des mesures de sécurité appropriées pour protéger vos données personnelles 
                    contre tout accès non autorisé, altération, divulgation ou destruction.
                  </p>
                  <p className="text-gray-400">
                    Vos fichiers sont chiffrés en transit et au repos. Nous utilisons AWS S3 pour le stockage sécurisé.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-gray-700/50">
                <CardHeader>
                  <CardTitle>4. Vos droits</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-gray-300">
                  <p>Conformément au RGPD, vous avez le droit de :</p>
                  <ul className="list-disc list-inside space-y-2 text-gray-400 ml-4">
                    <li>Accéder à vos données personnelles</li>
                    <li>Rectifier vos données</li>
                    <li>Demander la suppression de vos données</li>
                    <li>Vous opposer au traitement de vos données</li>
                    <li>Demander la portabilité de vos données</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-2 border-gray-700/50">
                <CardHeader>
                  <CardTitle>5. Contact</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-gray-300">
                  <p>
                    Pour toute question concernant cette politique de confidentialité ou pour exercer vos droits, 
                    contactez-nous à : <a href="mailto:privacy@autoflux.fr" className="text-gray-400 hover:text-white underline">privacy@autoflux.fr</a>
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


