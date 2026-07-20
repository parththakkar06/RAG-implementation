import fs = require("fs/promises");
import path = require("path");
import type document = require("../types/document");
import type Document = require("../types/document");

const DOCS_DIRECTORY = path.join(process.cwd(), "docs")

export async function loadDocuments(): Promise<document.Document[]> { 

    const documents: document.Document[] = []
    
    const files = await fs.readdir(DOCS_DIRECTORY);

    const markdownFiles = files.filter((file)=> file.endsWith(".md"))

    for (const file of markdownFiles) {
        const filePath = path.join(DOCS_DIRECTORY, file)

        const content = await fs.readFile(filePath, 'utf-8')

        documents.push({
            filename : file,
            content
        })
    }
    return documents;
}
