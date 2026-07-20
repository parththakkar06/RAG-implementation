import { Retriever } from "../retrieval/retriever";
import { LLMService } from "../llm/llm.service";
import { PromptBuilder } from "../prompt/prompt.builder";

export class ChatService {
  private retriever = new Retriever();

  private promptBuilder = new PromptBuilder();

  private llm = new LLMService();

  async ask(question: string): Promise<string> {
    const context = await this.retriever.retrieve(
      question,
      3
    );

    const prompt = this.promptBuilder.build(
      question,
      context
    );

    return this.llm.generate(prompt);
  }
}