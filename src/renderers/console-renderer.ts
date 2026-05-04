import { IResultRenderer } from "../domain/interfaces";

export class ConsoleRenderer implements IResultRenderer {
  render(statistics: Record<string, number>): string {
    return Object.entries(statistics)
      .map(([key, count]) => `${key}: ${count}`)
      .join("\n");
  }
}