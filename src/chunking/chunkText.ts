import { Document } from "../types/document";
import { Chunk } from "../types/chunk";

export class TextChunker {
    constructor(
        private readonly chunkSize: number = 500,
        private readonly overlap: number = 100
    ) { }

    chunkDocuments(documents: Document[]): Chunk[] {
        return documents.flatMap((document) => this.chunkDocument(document));
    }

    private chunkDocument(document: Document): Chunk[] {
        const chunks: Chunk[] = [];

        let start = 0;
        let chunkNumber = 1;

        while (start < document.content.length) {
            let end = start + this.chunkSize;

            if (end >= document.content.length) {
                end = document.content.length;
            } else {
                while (
                    end > start &&
                    !/\s/.test(document.content.charAt(end))
                ) {
                    end--;
                }

                if (end === start) {
                    end = start + this.chunkSize;
                }
            }

            const text = document.content
                .slice(start, end)
                .trim();

            chunks.push({
                id: `${document.filename}-${chunkNumber}`,
                source: document.filename,
                chunkNumber,
                text,
            });

            // If we've reached the end of the document, we're done.
            if (end === document.content.length) {
                break;
            }

            // Move forward while keeping overlap
            start = end - this.overlap;

            chunkNumber++;
        }

        return chunks;
    }
}
