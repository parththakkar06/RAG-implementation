import fs from "fs/promises";
import path from "path";
import { RawDocument } from "./types";

export class MarkdownLoader {
  private readonly docsDirectory = path.join(process.cwd(), "docs");

  async load(): Promise<RawDocument[]> {
    const files = await fs.readdir(this.docsDirectory);

    const markdownFiles = files.filter((file) =>
      file.endsWith(".md")
    );

    const documents: RawDocument[] = [];

    for (const file of markdownFiles) {
      const filePath = path.join(this.docsDirectory, file);

      const content = await fs.readFile(filePath, "utf8");

      documents.push({
        id: this.generateId(file),
        fileName: file,
        content,
      });
    }

    return documents;
  }

  private generateId(fileName: string): string {
    return path.basename(fileName, ".md");
  }
}