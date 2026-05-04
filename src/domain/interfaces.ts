import { IShape } from "./model";

export interface ITextProvider {
  getText(source: string): Promise<string>;
}

export interface ILogParser {
  parse(text: string): IShape[];
}

export interface IStatisticsCalculator {
  calculate(shapes: IShape[]): Record<string, number>;
}

export interface IResultRenderer {
  render(statistics: Record<string, number>): string;
}