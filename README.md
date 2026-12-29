# RAG over Markdown

Ask questions about a folder of Markdown files from the terminal. Everything runs locally: Ollama for the models and Chroma for vector search.

## How it works

1. **Load and parse.** Each file in `docs/` is parsed with `remark` and split into sections by heading.
2. **Split.** Sections over 100 words are cut into chunks that overlap by 20 words.
3. **Embed and store.** Chunks are embedded with `bge-m3` and upserted into a Chroma collection with their file name and heading.
4. **Retrieve.** A question is embedded the same way and the three closest chunks are fetched.
5. **Answer.** `qwen3` is told to use only those chunks, and to reply "I don't know based on the provided documents." when they don't hold the answer.

## Run it

You need Node.js, [Ollama](https://ollama.com) and a Chroma server on port 8000.

```bash
npm install
ollama pull bge-m3
ollama pull qwen3
docker run -p 8000:8000 chromadb/chroma
```

In another terminal, index the documents and then start the chat:

```bash
npm start
npx tsx src/scripts/chat.ts
```

The sample documents in `docs/` are company policies (leave, holidays, onboarding, coding guidelines). Replace them with your own and run `npm start` again.

## Not done yet

- There is no HTTP API; the chat is a terminal script.
- There are no automated tests or retrieval evaluation.
