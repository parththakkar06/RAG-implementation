import readline from "node:readline/promises";
import { stdin, stdout } from "node:process";

import { ChatService } from "../chat/chat.service";

const rl = readline.createInterface({
  input: stdin,
  output: stdout,
});

const chatService = new ChatService();

async function main() {
  while (true) {
    const question = await rl.question("\nYou: ");

    if (
      question.toLowerCase() === "exit"
    ) {
      break;
    }

    console.log("\nThinking...\n");

    const answer = await chatService.ask(
      question
    );

    console.log(`Assistant:\n${answer}\n`);
  }

  rl.close();
}

main();