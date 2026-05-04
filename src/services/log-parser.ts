import { IShape } from "../domain/model";
import { ILogParser } from "../domain/interfaces";

export class ShapeLogParser implements ILogParser {
  parse(text: string): IShape[] {
    return text
      .split(/\r?\n/)
      .filter((line) => line.trim() !== "")
      .map((line) => this.parseLine(line))
      .filter((item): item is IShape => item !== null);
  }

  private parseLine(line: string): IShape | null {
    const match = line.match(/Фигурка\s+(\d+)\s*:\s*(\S+)\s+(\S+)/i);
    if (!match) return null;

    const typeMap: Record<string, string> = {
      кубик: "кубик",
      шарик: "шарик",
      пирамидка: "пирамидка",
    };

    const colorMap: Record<string, string> = {
      красный: "красный",
      зелёный: "зелёный",
      синий: "синий",
      жёлтый: "жёлтый",
    };

    return {
      id: match[1],
      type: typeMap[match[2].toLowerCase()] || match[2].toLowerCase(),
      color: colorMap[match[3].toLowerCase()] || match[3].toLowerCase(),
    };
  }
}
