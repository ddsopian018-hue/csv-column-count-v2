/* CSV column count: one linear pass over raw bytes.
   LF emits the count and resets state (the quote flag never carries
   across a line); a quote toggles the flag wherever it stands
   (doubled inside quotes is a literal); a comma outside quotes
   starts a new field. Everything else is inert. */
const fs = require("node:fs");
const path = require("node:path");

function main() {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const names = fs.readdirSync(inputDir).filter((n) => !n.startsWith("."));
  const inputName = names.find((n) => n.endsWith(".in")) || names[0];
  const id = inputName.endsWith(".in") ? inputName.slice(0, -3) : inputName;
  const buf = fs.readFileSync(path.join(inputDir, inputName));

  const out = [];
  let fields = 1;
  let inQuotes = false;
  let sawByteOnLine = false;

  for (let i = 0; i < buf.length; i++) {
    const b = buf[i];
    if (b === 10) {
      out.push(fields);
      fields = 1;
      inQuotes = false;
      sawByteOnLine = false;
    } else if (b === 34) {
      sawByteOnLine = true;
      if (inQuotes && i + 1 < buf.length && buf[i + 1] === 34) {
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (b === 44) {
      sawByteOnLine = true;
      if (!inQuotes) fields++;
    } else {
      sawByteOnLine = true;
    }
  }

  if (buf.length === 0) {
    out.push(1);
  } else if (sawByteOnLine) {
    out.push(fields);
  }

  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(path.join(outputDir, id + ".out"), out.join("\n") + "\n");
}

main();
