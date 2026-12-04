// Fridge Raid Breakfast — one 10-minute, high-protein student breakfast.
// The entry must be 1–1000 UTF-8 characters; this text is 445.
import { mkdirSync, writeFileSync } from "node:fs";

const OUT = "/output/entry.txt";
const entry = "One-Pan Cheesy Egg & Oat Scramble — Ingredients: 2 eggs, 40g rolled oats, 30g grated cheddar, 1/2 tomato diced, 1 tsp oil, pinch of salt and pepper. Steps: 1) Heat oil in a pan, fry tomato 1 min. 2) Beat eggs with oats, cheese, salt and pepper. 3) Pour into the pan, stir on medium heat 3-4 min until set but creamy. 4) Serve hot straight from the pan. Protein: ~28g per serving. Ready in 10 minutes, one pan, no fancy gear — dorm-friendly fuel.";

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, entry, "utf8");
