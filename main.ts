import { writeFileSync as jot } from "node:fs";
const line = "Mom's trick was a splash of pasta water and calling patience " + "the secret ingredient, right before asking why I never call.";
jot("/output/entry.txt", line);
console.log("home trick:", line);
