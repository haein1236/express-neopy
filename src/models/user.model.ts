import type { Etudiant } from './etudiant.model.ts'
import type { Filiere } from './filiere.model.ts'

export type Role = 'admin' | 'prof' | 'etudiant'

/* =========================
   USER
========================= */
export interface User {
  id: string
  email: string
  name: string
  role: Role
  createdAt: Date

  // relations
  etudiant?: Etudiant
  filieres?: Filiere[]
}