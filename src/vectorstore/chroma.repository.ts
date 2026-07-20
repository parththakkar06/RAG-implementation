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
}import { Collection } from "chromadb";
import { chromaClient } from "./chroma.client";
import { EmbeddedNode } from "../documents/types";

export class ChromaRepository {
    private collection!: Collection;

    async initialize() {
        this.collection = await chromaClient.getOrCreateCollection({
            name: "company-knowledge",
        });
    }

    async add(nodes: EmbeddedNode[]) {
        await this.collection.upsert({
            ids: nodes.map((node) => node.id),

            documents: nodes.map((node) => node.text),

            embeddings: nodes.map((node) => node.embedding),

            metadatas: nodes.map((node) => ({
                documentId: node.metadata.documentId,
                fileName: node.metadata.fileName,
                heading: node.metadata.heading,
                headingLevel: node.metadata.headingLevel,
                sectionIndex: node.metadata.sectionIndex,
            })),
        });
    }

    async count() {
        return await this.collection.count();
    }



    async search(
        embedding: number[],
        topK: number
    ): Promise<RetrievedNode[]> {

        const result = await this.collection.query({
            queryEmbeddings: [embedding],
            nResults: topK,
        });

        const nodes: RetrievedNode[] = [];

        const ids = result.ids[0] ?? [];
        const docs = result.documents[0] ?? [];
        const metas = result.metadatas[0] ?? [];
        const distances = result.distances?.[0] ?? [];

        for (let i = 0; i < ids.length; i++) {
            nodes.push({
                id: ids[i] as string,
                text: docs[i] as string,
                score: distances[i] ?? 0,
                metadata: {
                    documentId: metas[i]?.documentId as string,
                    fileName: metas[i]?.fileName as string,
                    heading: metas[i]?.heading as string,
                    headingLevel: metas[i]?.headingLevel as number,
                    sectionIndex: metas[i]?.sectionIndex as number,
                },
            });
        }

        return nodes;
    }
}