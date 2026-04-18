import type { Filiere } from '../models/filiere.model.ts'
import type { User} from '../models/user.model.ts'
/* =========================
   ETUDIANT
========================= */
export interface Etudiant {
  id: string
  name: string
  prenom: string
  email: string
  matricule: string
  createdAt: Date

  // relations
  filiereId?: string
  filiere?: Filiere

  userId?: string
  user?: User
}