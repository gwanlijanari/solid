import { ITextProvider } from "../domain/interfaces";
import * as fs from "fs";
import * as path from "path";

export class LocalFileProvider implements ITextProvider {
  async getText(filename: string): Promise<string> {
    const filePath = path.join(__dirname, "../../data", filename);
    return fs.readFileSync(filePath, "utf-8");
  }
}
