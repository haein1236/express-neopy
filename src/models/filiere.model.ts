import type { User } from '../models/user.model.ts'
import type { Etudiant } from '../models/etudiant.model.ts' 

/* =========================
   FILIERE
========================= */
export interface Filiere {
  id: string
  name: string
  createdAt: Date

  // relations
  profId: string
  prof: User

  etudiants?: Etudiant[]
}