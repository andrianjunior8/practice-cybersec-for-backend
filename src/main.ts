// npx tsx watch src/main.ts

import * as z from "zod";

const CharacterSchema = z.object({
  name: z.string(),
  age: z.number(),
});

const Character = {
  name: "Luke Skywalker",
  age: 25,
};

console.log(CharacterSchema.parse(Character));
