import { ollama } from "../config/ollama";

export class LLMService {
  async generate(prompt: string): Promise<string> {
    const response = await ollama.chat({
      model: "qwen3:latest",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    return response.message.content;
  }
}