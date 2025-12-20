import Link from "next/link"
import { Logo } from "@/components/ui/Logo"

export function Footer() {
  return (
    <footer className="border-t-2 border-gray-700/50 bg-black/60 backdrop-blur-xl shadow-[0_-4px_20px_rgba(0,0,0,0.4)]">
      <div className="container py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Logo size="sm" />
            <p className="text-sm text-gray-400">
              Plateforme SaaS pour le traitement automatisé de fichiers AutoCAD DWG.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Produit</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/features" className="hover:text-white transition-colors duration-150">
                  Fonctionnalités
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-white transition-colors duration-150">
                  Tarification
                </Link>
              </li>
              <li>
                <Link href="/docs" className="hover:text-white transition-colors duration-150">
                  Documentation
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4 text-white">Support</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/help" className="hover:text-white transition-colors duration-150">
                  Centre d&apos;aide
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors duration-150">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/status" className="hover:text-white transition-colors duration-150">
                  Statut
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4 text-white">Légal</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors duration-150">
                  Confidentialité
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors duration-150">
                  Conditions
                </Link>
              </li>
              <li>
                <Link href="/license" className="hover:text-white transition-colors duration-150">
                  Licence
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} AutoFlux. Tous droits réservés.</p>
          <p className="mt-2 text-xs text-gray-500">
            by <span className="text-gray-400 font-medium">QualiaAI</span>
          </p>
        </div>
      </div>
    </footer>
  )
}

