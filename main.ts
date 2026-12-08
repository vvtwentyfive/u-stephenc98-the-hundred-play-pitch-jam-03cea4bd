// Ferry of Small Hours — a four-line game pitch for The Hundred-Play Pitch Jam.
// Deterministic: writes the exact same text on every run. No network, no clock,
// no randomness. Output: /output/entry.txt (UTF-8, 4 lines, under 800 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Ferry of Small Hours
You row the last ferry between a drowned town and the morning, carrying ghosts who pay in memories to reach the pier that matches the one word on their ticket.
In the first thirty seconds you push off from the dock, pull toward a waiting ghost, read its ticket — home, sorry, again — and steer for the lantern pier of that word before its candle gutters out.
Every night brings a new tide chart, new fog banks that hide the piers, a different set of ghosts and tickets, and the memories you collect buy new oars, lanterns, and routes that change how you row.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
