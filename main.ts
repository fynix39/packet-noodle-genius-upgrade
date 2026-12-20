// One Packet, One Genius Upgrade — writes the entry sentence to entry.txt.
// The upgrade: an egg yolk tempered in hot broth and tossed through the
// noodles off the heat, so it emulsifies into a sauce instead of scrambling.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "Toss the hot instant noodles off the heat with an egg yolk tempered in broth, until a silky, glossy golden sauce clings to every strand like carbonara.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, sentence, "utf8");
chmodSync(outFile, 0o644);
