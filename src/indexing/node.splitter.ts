import { Node } from "../documents/types";

export class NodeSplitter {
  constructor(
    private readonly maxWords: number = 100,
    private readonly overlapWords: number = 20
  ) {}

  split(nodes: Node[]): Node[] {
    return nodes.flatMap((node) => this.splitNode(node));
  }

  private splitNode(node: Node): Node[] {
    const words = node.text.split(/\s+/).filter(Boolean);

    if (words.length <= this.maxWords) {
      return [node];
    }

    const chunks: Node[] = [];

    let start = 0;
    let part = 1;

    while (start < words.length) {
      const end = Math.min(start + this.maxWords, words.length);

      const text = words.slice(start, end).join(" ");

      chunks.push({
        id: `${node.id}-${part}`,
        text,
        metadata: {
          ...node.metadata,
        },
      });

      if (end >= words.length) {
        break;
      }

      start = end - this.overlapWords;
      part++;
    }

    return chunks;
  }
}