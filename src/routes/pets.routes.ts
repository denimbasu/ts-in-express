import express from 'express';
import type { Router } from 'express';
import { getPetById, getPets } from '../controllers/pets.controllers.js';
import {
  pleaseAuth,
  validateNumericId,
} from '../middleware/pets.middleware.js';

export const petsRouter: Router = express.Router();

petsRouter.get('/', getPets);

petsRouter.get('/:id', pleaseAuth, validateNumericId, getPetById);
