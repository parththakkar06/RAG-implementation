import { Indexer } from "./indexing/indexer";

async function bootstrap() {
  const indexer = new Indexer();

  await indexer.index();
}

bootstrap();