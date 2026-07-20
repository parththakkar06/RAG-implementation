import { EmbeddingService } from "../embeddings/embedding.service";
import { ChromaRepository } from "../vectorstore/chroma.repository";
import type { RetrievedNode } from "../documents/types";

export class Retriever {
  private embeddingService = new EmbeddingService();

  private repository = new ChromaRepository();

  async retrieve(
    query: string,
    topK = 3
  ): Promise<RetrievedNode[]> {
    await this.repository.initialize();

    const embedding =
      await this.embeddingService.embedQuery(query);

    return this.repository.search(
      embedding,
      topK
    );
  }
}