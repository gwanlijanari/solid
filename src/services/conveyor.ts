import { IShape } from "../domain/model";
import {
  ITextProvider,
  ILogParser,
  IStatisticsCalculator,
  IResultRenderer,
} from "../domain/interfaces";

export class ConveyorService {
  constructor(
    private provider: ITextProvider,
    private parser: ILogParser,
    private statisticsCalculators: IStatisticsCalculator[],
    private renderer: IResultRenderer
  ) {}

  async getShapes(source: string): Promise<IShape[]> {
    const rawData = await this.provider.getText(source);
    return this.parser.parse(rawData);
  }

  async generateAllStatistics(source: string): Promise<string[]> {
    const shapes = await this.getShapes(source);
    return this.statisticsCalculators.map((calc) => {
      const stats = calc.calculate(shapes);
      return this.renderer.render(stats);
    });
  }
}