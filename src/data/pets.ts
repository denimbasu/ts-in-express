export type Pet = {
  id: number;
  name: string;
  species: string;
  adopted: boolean;
  age: number;
};

export const pets: Pet[] = [
  {
    id: 1,
    name: "bruno",
    species: "dog",
    adopted: true,
    age: 5,
  },
  {
    id: 2,
    name: "coco",
    species: "rabbit",
    adopted: true,
    age: 1
  },
  {
    id: 3,
    name: "cuba",
    species: "cat",
    adopted: false,
    age: 2
  }
];