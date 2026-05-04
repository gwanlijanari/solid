import { LocalFileProvider } from "./services/local-file-provider"
import { ShapeLogParser } from "./services/log-parser";
import { ColorStatisticsCalculator } from "./calculators/color-statistics";
import { TypeStatisticsCalculator } from "./calculators/type-statistics";
import { ConsoleRenderer } from "./renderers/console-renderer";
import { ConveyorService } from "./services/conveyor";

async function main() {
  const conveyor = new ConveyorService(
    new LocalFileProvider(),
    new ShapeLogParser(),
    [new ColorStatisticsCalculator(), new TypeStatisticsCalculator()],
    new ConsoleRenderer(),
  );

  const results = await conveyor.generateAllStatistics("KT2 - shares.txt");
  
  results.forEach((result) => {
    console.log(`\n-----------`);
    console.log(result);
  });
}

main().catch(console.error);
