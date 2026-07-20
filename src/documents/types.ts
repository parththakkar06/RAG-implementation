export interface RawDocument {
  id: string;
  fileName: string;
  content: string;
}

export interface NodeMetadata {
  documentId: string;
  fileName: string;
  heading: string;
  headingLevel: number;
  sectionIndex: number;
}

export interface Node {
  id: string;
  text: string;
  metadata: NodeMetadata;
}

export interface EmbeddedNode extends Node {
  embedding: number[];
}

export interface RetrievedNode {
    id: string;

    text: string;

    score: number;

    metadata: {
        fileName: string;
        heading: string;
        headingLevel: number;
        documentId: string;
        sectionIndex: number;
    };
}