import type { Request, Response } from "express";
import { filiereService } from "../services/filiere.service.js";
import type { CreateFiliereBody } from "../validators/filiere.validator.js";

export const filiereController = {
  async list(_req: Request, res: Response): Promise<void> {
    const filieres = await filiereService.listFilieres();
    res.json({ success: true, data: filieres });
  },

  async getById(req: Request, res: Response): Promise<void> {
    const id = req.params.id;

    if (!id) {
      res.status(400).json({
        success: false,
        message: "Identifiant manquant"
      });
      return;
    }

    const filiere = await filiereService.getFiliereById(id);

    if (!filiere) {
      res.status(404).json({
        success: false,
        message: "Filière introuvable"
      });
      return;
    }

    res.json({ success: true, data: filiere });
  },

  async create(req: Request, res: Response): Promise<void> {
    const body = req.body as CreateFiliereBody;

    const filiere = await filiereService.createFiliere(body);

    res.status(201).json({
      success: true,
      data: filiere
    });
  },

  async update(req: Request, res: Response): Promise<void> {
    const id = req.params.id;

    if (!id) {
      res.status(400).json({
        success: false,
        message: "Identifiant manquant"
      });
      return;
    }

    const body = req.body as Partial<CreateFiliereBody>;

    const filiere = await filiereService.updateFiliere(id, body);

    res.json({
      success: true,
      data: filiere
    });
  },

  async remove(req: Request, res: Response): Promise<void> {
    const id = req.params.id;

    if (!id) {
      res.status(400).json({
        success: false,
        message: "Identifiant manquant"
      });
      return;
    }

    await filiereService.deleteFiliere(id);

    res.json({
      success: true,
      message: "Filière supprimée avec succès"
    });
  }
};
