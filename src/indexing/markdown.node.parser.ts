import { unified } from "unified";
import remarkParse from "remark-parse";
import { toString } from "mdast-util-to-string";
import type { RootContent } from "mdast";

import { Node, RawDocument } from "../documents/types";

export class MarkdownNodeParser {
  parse(document: RawDocument): Node[] {
    const tree = unified().use(remarkParse).parse(document.content);

    const nodes: Node[] = [];

    let currentHeading = "Introduction";
    let currentHeadingLevel = 0;
    let buffer: RootContent[] = [];

    const flush = () => {
      if (buffer.length === 0) return;

      const text = buffer
        .map((node) => toString(node))
        .join("\n\n")
        .trim();

      if (!text) {
        buffer = [];
        return;
      }

      nodes.push({
        id: `${document.id}-${nodes.length + 1}`,
        text,
        metadata: {
          documentId: document.id,
          fileName: document.fileName,
          heading: currentHeading,
          headingLevel: currentHeadingLevel,
          sectionIndex: nodes.length,
        },
      });

      buffer = [];
    };

    for (const child of tree.children) {
      if (child.type === "heading") {
        flush();

        currentHeading = toString(child);
        currentHeadingLevel = child.depth;

        continue;
      }

      buffer.push(child);
    }

    flush();

    return nodes;
  }

  parseMany(documents: RawDocument[]): Node[] {
    return documents.flatMap((doc) => this.parse(doc));
  }
}