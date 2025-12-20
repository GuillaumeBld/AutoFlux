export const APP_NAME = "AutoFlux"
export const APP_DESCRIPTION = "Plateforme SaaS pour le traitement automatisé de fichiers AutoCAD DWG"

export const JOB_STATUS = {
  PENDING: "pending",
  PROCESSING: "processing",
  COMPLETED: "completed",
  FAILED: "failed",
  CANCELLED: "cancelled",
} as const

export const JOB_STATUS_LABELS = {
  [JOB_STATUS.PENDING]: "En attente",
  [JOB_STATUS.PROCESSING]: "En cours",
  [JOB_STATUS.COMPLETED]: "Terminé",
  [JOB_STATUS.FAILED]: "Échoué",
  [JOB_STATUS.CANCELLED]: "Annulé",
} as const

export const FILE_TYPES = {
  DWG: "dwg",
  PDF: "pdf",
  PNG: "png",
  JPEG: "jpeg",
} as const

export const MAX_FILE_SIZE = 100 * 1024 * 1024 // 100MB

