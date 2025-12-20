import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, XCircle, AlertCircle, Clock } from "lucide-react"

export default function StatusPage() {
  const services = [
    {
      name: "API",
      status: "operational",
      uptime: "99.9%",
      responseTime: "120ms",
    },
    {
      name: "File Processing",
      status: "operational",
      uptime: "99.8%",
      responseTime: "2.3s",
    },
    {
      name: "Database",
      status: "operational",
      uptime: "99.9%",
      responseTime: "45ms",
    },
    {
      name: "Storage (S3)",
      status: "operational",
      uptime: "100%",
      responseTime: "180ms",
    },
    {
      name: "Queue System",
      status: "operational",
      uptime: "99.7%",
      responseTime: "N/A",
    },
  ]

  const incidents = [
    {
      date: "2024-01-15",
      title: "Maintenance planifiée",
      status: "resolved",
      description: "Maintenance de routine effectuée avec succès. Tous les services sont opérationnels.",
    },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "operational":
        return <CheckCircle2 className="h-5 w-5 text-green-500" />
      case "degraded":
        return <AlertCircle className="h-5 w-5 text-yellow-500" />
      case "down":
        return <XCircle className="h-5 w-5 text-red-500" />
      default:
        return <Clock className="h-5 w-5 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "operational":
        return "text-green-500"
      case "degraded":
        return "text-yellow-500"
      case "down":
        return "text-red-500"
      default:
        return "text-gray-500"
    }
  }

  return (
    <div className="flex min-h-screen flex-col relative">
      <Navbar />
      
      <main className="flex-1 relative z-10">
        {/* Hero Section */}
        <section className="container py-24 md:py-32">
          <div className="flex flex-col items-center gap-6 text-center max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Statut des{" "}
              <span className="text-gradient">services</span>
            </h1>
            <p className="text-lg text-gray-400 sm:text-xl">
              Surveillez l&apos;état de tous nos services en temps réel
            </p>
          </div>
        </section>

        {/* Overall Status */}
        <section className="container py-12">
          <Card className="max-w-4xl mx-auto border-2 border-gray-700/50 bg-gradient-to-br from-gray-900/50 to-black/50">
            <CardHeader className="text-center">
              <div className="flex items-center justify-center gap-3 mb-4">
                <CheckCircle2 className="h-8 w-8 text-green-500" />
                <CardTitle className="text-3xl">Tous les systèmes opérationnels</CardTitle>
              </div>
              <CardDescription className="text-base">
                Tous les services fonctionnent normalement
              </CardDescription>
            </CardHeader>
          </Card>
        </section>

        {/* Services Status */}
        <section className="container py-12 pb-24">
          <h2 className="text-2xl font-semibold mb-6">Services</h2>
          <div className="grid gap-4 max-w-4xl mx-auto">
            {services.map((service, index) => (
              <Card
                key={index}
                className="border-2 border-gray-700/50"
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      {getStatusIcon(service.status)}
                      <div>
                        <h3 className="font-semibold text-lg">{service.name}</h3>
                        <p className={cn("text-sm", getStatusColor(service.status))}>
                          {service.status === "operational" ? "Opérationnel" : service.status}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 text-sm text-gray-400">
                      <div>
                        <span className="text-gray-500">Uptime: </span>
                        <span className="text-gray-300 font-medium">{service.uptime}</span>
                      </div>
                      {service.responseTime && (
                        <div>
                          <span className="text-gray-500">Temps de réponse: </span>
                          <span className="text-gray-300 font-medium">{service.responseTime}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Incidents */}
        <section className="container py-12 pb-24 border-t border-gray-800">
          <h2 className="text-2xl font-semibold mb-6">Incidents récents</h2>
          <div className="max-w-4xl mx-auto space-y-4">
            {incidents.map((incident, index) => (
              <Card key={index} className="border-2 border-gray-700/50">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>{incident.title}</CardTitle>
                    <span className="text-sm text-gray-400">{incident.date}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400">{incident.description}</p>
                  <div className="flex items-center gap-2 mt-4">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-green-500">Résolu</span>
                  </div>
                </CardContent>
              </Card>
            ))}
            {incidents.length === 0 && (
              <Card className="border-2 border-gray-700/50">
                <CardContent className="py-12 text-center text-gray-400">
                  Aucun incident récent
                </CardContent>
              </Card>
            )}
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


