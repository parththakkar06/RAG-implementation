import { ollama } from "../config/ollama";
import { EmbeddedNode, Node } from "../documents/types";

export class EmbeddingService {
  async embed(node: Node): Promise<EmbeddedNode> {
    const response = await ollama.embed({
      model: "bge-m3",
      input: node.text,
    });

    return {
      ...node,
      embedding: response.embeddings[0],
    };
  }

  async embedMany(nodes: Node[]): Promise<EmbeddedNode[]> {
    const embeddedNodes: EmbeddedNode[] = [];

    for (const node of nodes) {
      embeddedNodes.push(await this.embed(node));
    }

    return embeddedNodes;
  }

  async embedQuery(query: string): Promise<number[]> {
    const response = await ollama.embed({
      model: "bge-m3",
      input: query,
    });

    return response.embeddings[0];
  }
}