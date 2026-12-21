import fs from "fs";

process.umask(18);

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const file = fs.readdirSync(inDir)[0];
const rows = fs.readFileSync(`${inDir}/${file}`, "utf8").split("\n");
rows.pop();

const key = (row) => row.split("\t")[1].replace(/\d+/g, (n) => n.padStart(99, 0));
rows.sort((a, b) => (key(a) < key(b) ? -1 : key(a) > key(b) ? 1 : 0));

fs.writeFileSync(`${outDir}/${file.slice(0, -2)}out`, rows.join("\n") + "\n");
