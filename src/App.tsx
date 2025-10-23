import { FdCalculator } from "~/components/calculators/FdCalculator";
import { RdCalculator } from "~/components/calculators/RdCalculator";
import { SwpCalculator } from "~/components/calculators/SwpCalculator";

function App() {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-center my-8">Investment Return Calculator</h1>
      <div className="flex flex-wrap justify-center gap-8">
        <RdCalculator />
        <FdCalculator />
      </div>
      <div className="flex justify-center mt-8">
        <SwpCalculator />
      </div>
    </div>
  )
}

export default App