import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

console.log("Welcome to Bun!");

const rl = createInterface({ input, output });
while (true) {
  const name = await rl.question('What is your name? (type "quit" to stop) ');
  const trimmedName = name.trim();

  if (trimmedName.toLowerCase() === "quit") {
    break;
  }

  if (trimmedName === "") {
    console.log("Please type a name so I can say hello.");
    continue;
  }

  console.log(`Hello, ${trimmedName}!`);
}

rl.close();
