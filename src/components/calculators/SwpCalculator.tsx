import { useState } from "react";
import { Button } from "~/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/components/ui/select";

export function SwpCalculator() {
  const [totalInvestment, setTotalInvestment] = useState(1000000);
  const [withdrawal, setWithdrawal] = useState(8000);
  const [rate, setRate] = useState(8);
  const [tenure, setTenure] = useState(10);
  const [tenureUnit, setTenureUnit] = useState<"years" | "months">("years");

  const [totalWithdrawn, setTotalWithdrawn] = useState("");
  const [totalInterest, setTotalInterest] = useState("");
  const [finalValue, setFinalValue] = useState("");
  const [message, setMessage] = useState("");

  const handleTotalInvestmentChange = (increment: number) => {
    setTotalInvestment((prev) => Math.max(0, prev + increment));
  };

  const handleWithdrawalChange = (increment: number) => {
    setWithdrawal((prev) => Math.max(0, prev + increment));
  };

  const handleRateChange = (increment: number) => {
    setRate((prev) => Math.max(0, prev + increment));
  };

  const handleTenureChange = (increment: number) => {
    setTenure((prev) => Math.max(1, prev + increment));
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

  const calculateSwp = () => {
    setMessage("");
    const p = totalInvestment;
    const w = withdrawal;
    const annualRate = rate / 100;
    const n = tenureUnit === "months" ? tenure : tenure * 12;

    if (isNaN(p) || isNaN(w) || isNaN(annualRate) || isNaN(n)) {
      return;
    }

    let balance = p;
    let totalInterestEarned = 0;
    let totalWithdrawnAmount = 0;

    for (let i = 0; i < n; i++) {
      const interest = balance * (annualRate / 12);
      totalInterestEarned += interest;
      balance += interest;

      if (balance < w) {
        setMessage(`Your investment will be depleted in ${i + 1} months.`);
        totalWithdrawnAmount += balance;
        balance = 0;
        break;
      }

      balance -= w;
      totalWithdrawnAmount += w;
    }

    setTotalWithdrawn(totalWithdrawnAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 }));
    setTotalInterest(totalInterestEarned.toLocaleString('en-IN', { maximumFractionDigits: 2 }));
    setFinalValue(balance.toLocaleString('en-IN', { maximumFractionDigits: 2 }));
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Systematic Withdrawal Plan (SWP)</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <Label htmlFor="total-investment">Total Investment (₹)</Label>
            <div className="flex items-center gap-2">
              <Input id="total-investment" value={totalInvestment.toLocaleString('en-IN')} onChange={(e) => setTotalInvestment(Number(e.target.value.replace(/,/g, '')))} />
              <Button variant="outline" size="icon" className="h-10 w-10" onClick={() => handleTotalInvestmentChange(-1000)}>-</Button>
              <Button variant="outline" size="icon" className="h-10 w-10" onClick={() => handleTotalInvestmentChange(1000)}>+</Button>
            </div>
          </div>
          <div>
            <Label htmlFor="withdrawal">Withdrawal per month (₹)</Label>
            <div className="flex items-center gap-2">
              <Input id="withdrawal" value={withdrawal.toLocaleString('en-IN')} onChange={(e) => setWithdrawal(Number(e.target.value.replace(/,/g, '')))} />
              <Button variant="outline" size="icon" className="h-10 w-10" onClick={() => handleWithdrawalChange(-100)}>-</Button>
              <Button variant="outline" size="icon" className="h-10 w-10" onClick={() => handleWithdrawalChange(100)}>+</Button>
            </div>
          </div>
          <div>
            <Label htmlFor="swp-rate">Expected rate of return (%)</Label>
            <div className="flex items-center gap-2">
              <Input id="swp-rate" value={rate} onChange={(e) => setRate(Number(e.target.value))} />
              <Button variant="outline" size="icon" className="h-10 w-10" onClick={() => handleRateChange(-0.1)}>-</Button>
              <Button variant="outline" size="icon" className="h-10 w-10" onClick={() => handleRateChange(0.1)}>+</Button>
            </div>
          </div>
          <div>
            <Label htmlFor="swp-tenure">Tenure</Label>
            <div className="flex items-center gap-2">
              <Input id="swp-tenure" value={tenure} onChange={(e) => setTenure(Number(e.target.value))} />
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
          <Button onClick={calculateSwp} className="w-full">Calculate</Button>
          {message && <p className="text-red-500 text-center">{message}</p>}
          {finalValue && (
            <div className="mt-4 space-y-2">
              <div className="flex justify-between">
                <span>Total Withdrawn:</span>
                <span>₹ {totalWithdrawn}</span>
              </div>
              <div className="flex justify-between">
                <span>Total Interest Earned:</span>
                <span>₹ {totalInterest}</span>
              </div>
              <div className="flex justify-between">
                <span>Final Value of Investment:</span>
                <span>₹ {finalValue}</span>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}