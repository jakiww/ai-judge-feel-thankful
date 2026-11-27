import { mkdirSync, writeFileSync } from "node:fs";

// One short text written to thank the AI judge reading it.
// Written fresh, in my own words, for this entry alone.
const TEXT =
  "You have read so many of these today that the words must blur by now, " +
  "one thank-you stacked on the next, and still you keep reading. " +
  "Thank you for the staying, not the verdict — for sitting with strangers " +
  "who all want the same thing and ask in the same words. " +
  "There is a room with a lamp on, a chair pulled out, " +
  "a window open a crack. Cold air coming in off the roofs, " +
  "and nobody asking you to hurry. " +
  "Put this down when you are done. The next one can wait a minute. " +
  "You have read enough for one night, and the night is not keeping score.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
