import { useState } from "react";
import { Button } from "~/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/components/ui/select";

export function FdCalculator() {
  const [principal, setPrincipal] = useState(100000);
  const [rate, setRate] = useState(6.5);
  const [tenure, setTenure] = useState(5);
  const [tenureUnit, setTenureUnit] = useState<"years" | "months">("years");

  const [maturityValue, setMaturityValue] = useState("");
  const [totalInterest, setTotalInterest] = useState("");

  const handlePrincipalChange = (increment: number) => {
    setPrincipal((prev) => Math.max(0, prev + increment));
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

  const calculateFd = () => {
    const p = principal;
    const r = rate / 100;
    const t = tenureUnit === "years" ? tenure : tenure / 12;

    if (isNaN(p) || isNaN(r) || isNaN(t)) {
      return;
    }

    const maturity = p * Math.pow(1 + r, t);
    const interest = maturity - p;

    setMaturityValue(maturity.toLocaleString('en-IN', { maximumFractionDigits: 2 }));
    setTotalInterest(interest.toLocaleString('en-IN', { maximumFractionDigits: 2 }));
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Fixed Deposit (FD)</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <Label htmlFor="principal">Principal Amount (₹)</Label>
            <div className="flex items-center gap-2">
              <Input id="principal" value={principal.toLocaleString('en-IN')} onChange={(e) => setPrincipal(Number(e.target.value.replace(/,/g, '')))} />
              <Button variant="outline" size="icon" className="h-10 w-10" onClick={() => handlePrincipalChange(-100)}>-</Button>
              <Button variant="outline" size="icon" className="h-10 w-10" onClick={() => handlePrincipalChange(100)}>+</Button>
            </div>
          </div>
          <div>
            <Label htmlFor="rate">Annual Interest Rate (%)</Label>
            <div className="flex items-center gap-2">
              <Input id="rate" value={rate} onChange={(e) => setRate(Number(e.target.value))} />
              <Button variant="outline" size="icon" className="h-10 w-10" onClick={() => handleRateChange(-0.1)}>-</Button>
              <Button variant="outline" size="icon" className="h-10 w-10" onClick={() => handleRateChange(0.1)}>+</Button>
            </div>
          </div>
          <div>
            <Label htmlFor="tenure">Tenure</Label>
            <div className="flex items-center gap-2">
              <Input id="tenure" value={tenure} onChange={(e) => setTenure(Number(e.target.value))} />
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
          <Button onClick={calculateFd} className="w-full">Calculate</Button>
          {maturityValue && (
            <div className="mt-4 space-y-2">
              <div className="flex justify-between">
                <span>Maturity Value:</span>
                <span>₹ {maturityValue}</span>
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