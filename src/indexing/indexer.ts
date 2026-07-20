import { MarkdownLoader } from "../documents/markdown.loader";
import { MarkdownNodeParser } from "./markdown.node.parser";
import { NodeSplitter } from "./node.splitter";
import { EmbeddingService } from "../embeddings/embedding.service";
import { ChromaRepository } from "../vectorstore/chroma.repository";

export class Indexer {
  private loader = new MarkdownLoader();

  private parser = new MarkdownNodeParser();

  private splitter = new NodeSplitter();

  private embeddingService = new EmbeddingService();

  private repository = new ChromaRepository();

  async index() {
    await this.repository.initialize();

    const documents = await this.loader.load();

    const nodes = this.parser.parseMany(documents);

    const splitNodes = this.splitter.split(nodes);

    const embeddedNodes =
      await this.embeddingService.embedMany(splitNodes);

    await this.repository.add(embeddedNodes);

    console.log(
      `Indexed ${await this.repository.count()} nodes`
    );
  }
}