import { IShape } from "../domain/model";
import { IStatisticsCalculator } from "../domain/interfaces";

export class TypeStatisticsCalculator implements IStatisticsCalculator {
  calculate(shapes: IShape[]): Record<string, number> {
    return shapes.reduce(
      (acc, shape) => {
        acc[shape.type] = (acc[shape.type] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>
    );
  }
}