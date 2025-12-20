"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, FileText, Edit, Trash2 } from "lucide-react"

// Mock data
const templates = [
  {
    id: "1",
    name: "Conversion PDF Standard",
    description: "Conversion DWG vers PDF avec paramètres par défaut",
    outputFormat: "pdf",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    name: "Conversion PNG Haute Résolution",
    description: "Conversion DWG vers PNG en 300 DPI",
    outputFormat: "png",
    createdAt: new Date().toISOString(),
  },
]

export default function TemplatesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Modèles</h1>
          <p className="text-muted-foreground mt-1">
            Créez et réutilisez des configurations de traitement
          </p>
        </div>
        <Button variant="gradient" size="lg">
          <Plus className="h-5 w-5 mr-2" />
          Nouveau modèle
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {templates.map((template) => (
          <Card key={template.id} className="card-hover">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <FileText className="h-5 w-5 text-primary" />
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <CardTitle className="mt-4">{template.name}</CardTitle>
              <CardDescription>{template.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Format: {template.outputFormat.toUpperCase()}
                </span>
                <Button variant="outline" size="sm">
                  Utiliser
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {templates.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <FileText className="h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-muted-foreground mb-4">Aucun modèle pour le moment</p>
            <Button variant="gradient">
              <Plus className="h-5 w-5 mr-2" />
              Créer votre premier modèle
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}


