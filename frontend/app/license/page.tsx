import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function LicensePage() {
  return (
    <div className="flex min-h-screen flex-col relative">
      <Navbar />
      
      <main className="flex-1 relative z-10">
        <section className="container py-24 md:py-32">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold tracking-tight mb-6">
              Licence{" "}
              <span className="text-gradient">AGPL-3.0</span>
            </h1>
            <p className="text-lg text-gray-400 mb-12">
              Ce projet est sous licence GNU Affero General Public License v3.0
            </p>

            <div className="space-y-8">
              <Card className="border-2 border-gray-700/50">
                <CardHeader>
                  <CardTitle>À propos de l&apos;AGPL-3.0</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-gray-300">
                  <p>
                    L&apos;AGPL-3.0 est une licence copyleft qui garantit que toute personne qui utilise 
                    ou modifie le logiciel doit rendre son code source disponible.
                  </p>
                  <p className="text-gray-400">
                    Si vous exécutez une version modifiée sur un serveur, vous devez fournir le code source 
                    aux utilisateurs qui interagissent avec votre service.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-gray-700/50">
                <CardHeader>
                  <CardTitle>Vos droits</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-gray-300">
                  <p>Avec cette licence, vous avez le droit de :</p>
                  <ul className="list-disc list-inside space-y-2 text-gray-400 ml-4">
                    <li>Utiliser le logiciel commercialement</li>
                    <li>Modifier le code source</li>
                    <li>Distribuer le logiciel</li>
                    <li>Utiliser le logiciel en privé</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-2 border-gray-700/50">
                <CardHeader>
                  <CardTitle>Vos obligations</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-gray-300">
                  <p>Vous devez :</p>
                  <ul className="list-disc list-inside space-y-2 text-gray-400 ml-4">
                    <li>Conserver les notices de licence</li>
                    <li>Rendre le code source disponible si vous modifiez et distribuez</li>
                    <li>Rendre le code source disponible si vous utilisez une version modifiée en réseau</li>
                    <li>Publier vos modifications sous la même licence</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-2 border-gray-700/50">
                <CardHeader>
                  <CardTitle>Code source</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-gray-300">
                  <p>
                    Le code source complet d&apos;AutoFlux est disponible sur GitHub :{" "}
                    <a 
                      href="https://github.com/GuillaumeBld/AutoFlux" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-white underline"
                    >
                      github.com/GuillaumeBld/AutoFlux
                    </a>
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-gray-700/50">
                <CardHeader>
                  <CardTitle>Texte complet de la licence</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-gray-300">
                  <p className="text-gray-400">
                    Pour le texte complet de la licence AGPL-3.0, consultez le fichier LICENSE 
                    dans le dépôt GitHub ou visitez{" "}
                    <a 
                      href="https://www.gnu.org/licenses/agpl-3.0.html" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-white underline"
                    >
                      gnu.org/licenses/agpl-3.0.html
                    </a>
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


