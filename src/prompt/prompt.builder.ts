import type { RetrievedNode } from "../documents/types";

export class PromptBuilder {
  build(
    question: string,
    context: RetrievedNode[]
  ): string {
    const contextText = context
      .map(
        (node) => `
File: ${node.metadata.fileName}
Heading: ${node.metadata.heading}

${node.text}
`
      )
      .join("\n----------------------------------------\n");

    return `
You are a helpful AI assistant.

Answer ONLY using the context below.

If the answer cannot be found, reply exactly:

"I don't know based on the provided documents."

==================== CONTEXT ====================

${contextText}

=================================================

Question:

${question}

Answer:
`;
  }
}