const fs = require("fs");
const name = process.env.INPUT_NAME || "world";
const greeting = `hello ${name} from js`;
fs.appendFileSync(process.env.GITHUB_OUTPUT, `greeting=${greeting}\n`);
console.log(`::notice::${greeting}`);
