import { IShape } from "../domain/model";
import { IStatisticsCalculator } from "../domain/interfaces";

export class ColorStatisticsCalculator implements IStatisticsCalculator {
  calculate(shapes: IShape[]): Record<string, number> {
    return shapes.reduce(
      (acc, shape) => {
        acc[shape.color] = (acc[shape.color] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>
    );
  }
}