import type { Request, Response } from 'express';

import type { Pet } from '../data/pets.js';
import { pets } from '../data/pets.js';

type PetQueryParams = {
  species?: string;
  adopted?: 'true' | 'false';
  minAge?: string;
  maxAge?: string;
};

export const getPets = (
  req: Request<{}, unknown, {}, PetQueryParams>,
  res: Response<Pet[]>,
): void => {
  const { species, adopted, minAge, maxAge } = req.query;

  let filteredPets: Pet[] = pets;

  if (species) {
    filteredPets = filteredPets.filter(
      (pet: Pet): boolean =>
        pet.species.toLowerCase() === species.toLowerCase(),
    );
  }

  if (adopted) {
    filteredPets = filteredPets.filter(
      (pet: Pet): boolean => pet.adopted == JSON.parse(adopted),
    );
  }

  if (minAge) {
    filteredPets = filteredPets.filter(
      (pet: Pet): boolean => pet.age >= Number.parseInt(minAge),
    );
  }

  if (maxAge) {
    filteredPets = filteredPets.filter(
      (pet: Pet): boolean => pet.age <= Number.parseInt(maxAge),
    );
  }

  res.json(filteredPets);
};

export const getPetById = (
  req: Request<{ id: string }>,
  res: Response<Pet | { message: string }>,
): void => {
  const id = req.params.id;

  const pet: Pet | undefined = pets.find((pet: Pet) => pet.id.toString() == id);
  if (!pet) {
    res.status(404).json({ message: 'No pet with that ID' });
    return;
  }

  res.json(pet);
};
