import { FdCalculator } from "~/components/calculators/FdCalculator";
import { RdCalculator } from "~/components/calculators/RdCalculator";
import { SwpCalculator } from "~/components/calculators/SwpCalculator";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b bg-background p-4 mb-8">
        <div className="container mx-auto flex items-center justify-center gap-2">
          <img src="/favicon.svg" className="h-6 w-6" alt="Favicon" />
          <h1 className="text-xl font-bold text-foreground">Investment Return Calculator</h1>
        </div>
      </header>
      <main className="flex-grow container mx-auto p-4">
        <div className="flex flex-wrap justify-center gap-8">
          <RdCalculator />
          <FdCalculator />
        </div>
        <div className="flex justify-center mt-8">
          <SwpCalculator />
        </div>
      </main>
      <footer className="mt-8">
        <div className="border-t border-gray-200"></div>
        <div className="container mx-auto flex items-center justify-center gap-4 p-4">
          <p className="text-balance text-center text-sm leading-loose text-muted-foreground">
            &copy; {new Date().getFullYear()} Investment Return Calculator. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App