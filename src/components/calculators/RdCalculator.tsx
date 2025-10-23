import { useState } from "react";
import { Button } from "~/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/components/ui/select";

export function RdCalculator() {
  const [monthlyInvestment, setMonthlyInvestment] = useState(5000);
  const [rate, setRate] = useState(6.5);
  const [tenure, setTenure] = useState(60);
  const [tenureUnit, setTenureUnit] = useState<"years" | "months">("months");

  const [maturityValue, setMaturityValue] = useState("");
  const [totalInvestment, setTotalInvestment] = useState("");
  const [totalInterest, setTotalInterest] = useState("");

  const handleMonthlyInvestmentChange = (increment: number) => {
    setMonthlyInvestment((prev) => Math.max(0, prev + increment));
  };

  const handleTenureChange = (increment: number) => {
    setTenure((prev) => Math.max(1, prev + increment));
  };

  const handleRateChange = (increment: number) => {
    setRate((prev) => Math.max(0, prev + increment));
  };

  const handleTenureUnitChange = (value: "years" | "months") => {
    if (value === tenureUnit) return;

    if (value === "months") {
      setTenure((prev) => Math.round(prev * 12));
    } else {
      setTenure((prev) => Math.round(prev / 12));
    }
    setTenureUnit(value);
  };

  const calculateRd = () => {
    const r = monthlyInvestment;
    const annualRate = rate / 100;
    const n = tenureUnit === "months" ? tenure : tenure * 12;

    if (isNaN(r) || isNaN(annualRate) || isNaN(n)) {
      return;
    }

    const i = annualRate / 12;
    const maturity = r * ((Math.pow(1 + i, n) - 1) / i);
    const totalInv = r * n;
    const interest = maturity - totalInv;

    setMaturityValue(maturity.toLocaleString('en-IN', { maximumFractionDigits: 2 }));
    setTotalInvestment(totalInv.toLocaleString('en-IN', { maximumFractionDigits: 2 }));
    setTotalInterest(interest.toLocaleString('en-IN', { maximumFractionDigits: 2 }));
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Recurring Deposit (RD)</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <Label htmlFor="monthly-investment">Monthly Investment (₹)</Label>
            <div className="flex items-center gap-2">
              <Input id="monthly-investment" value={monthlyInvestment.toLocaleString('en-IN')} onChange={(e) => setMonthlyInvestment(Number(e.target.value.replace(/,/g, '')))} />
              <Button variant="outline" size="icon" className="h-10 w-10" onClick={() => handleMonthlyInvestmentChange(-100)}>-</Button>
              <Button variant="outline" size="icon" className="h-10 w-10" onClick={() => handleMonthlyInvestmentChange(100)}>+</Button>
            </div>
          </div>
          <div>
            <Label htmlFor="rd-rate">Annual Interest Rate (%)</Label>
            <div className="flex items-center gap-2">
              <Input id="rd-rate" value={rate} onChange={(e) => setRate(Number(e.target.value))} />
              <Button variant="outline" size="icon" className="h-10 w-10" onClick={() => handleRateChange(-0.1)}>-</Button>
              <Button variant="outline" size="icon" className="h-10 w-10" onClick={() => handleRateChange(0.1)}>+</Button>
            </div>
          </div>
          <div>
            <Label htmlFor="rd-tenure">Tenure</Label>
            <div className="flex items-center gap-2">
              <Input id="rd-tenure" value={tenure} onChange={(e) => setTenure(Number(e.target.value))} />
              <Button variant="outline" size="icon" className="h-10 w-10" onClick={() => handleTenureChange(-1)}>-</Button>
              <Button variant="outline" size="icon" className="h-10 w-10" onClick={() => handleTenureChange(1)}>+</Button>
              <Select value={tenureUnit} onValueChange={handleTenureUnitChange}>
                <SelectTrigger className="w-[120px]">
                  <SelectValue placeholder="Select unit" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="years">Years</SelectItem>
                  <SelectItem value="months">Months</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <Button onClick={calculateRd} className="w-full">Calculate</Button>
          {maturityValue && (
            <div className="mt-4 space-y-2">
              <div className="flex justify-between">
                <span>Maturity Value:</span>
                <span>₹ {maturityValue}</span>
              </div>
              <div className="flex justify-between">
                <span>Total Investment:</span>
                <span>₹ {totalInvestment}</span>
              </div>
              <div className="flex justify-between">
                <span>Total Interest:</span>
                <span>₹ {totalInterest}</span>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}