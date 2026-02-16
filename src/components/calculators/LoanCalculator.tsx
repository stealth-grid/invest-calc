import { useState } from "react";
import { Button } from "~/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/components/ui/select";

type CalculateField = "loanAmount" | "emi" | "tenure" | "rate";

export function LoanCalculator() {
    const [loanAmount, setLoanAmount] = useState(500000);
    const [rate, setRate] = useState(10);
    const [tenure, setTenure] = useState(5);
    const [tenureUnit, setTenureUnit] = useState<"years" | "months">("years");
    const [emi, setEmi] = useState(0);
    const [calculateField, setCalculateField] = useState<CalculateField>("emi");

    const [totalInterest, setTotalInterest] = useState("");
    const [totalPayment, setTotalPayment] = useState("");
    const [showResults, setShowResults] = useState(false);

    const handleLoanAmountChange = (increment: number) => {
        setLoanAmount((prev) => Math.max(0, prev + increment));
        setCalculateField("emi");
    };

    const handleRateChange = (increment: number) => {
        setRate((prev) => Math.max(0, Number((prev + increment).toFixed(2))));
        setCalculateField("emi");
    };

    const handleTenureChange = (increment: number) => {
        setTenure((prev) => Math.max(1, prev + increment));
        setCalculateField("emi");
    };

    const handleEmiChange = (increment: number) => {
        setEmi((prev) => Math.max(0, prev + increment));
        setCalculateField("loanAmount");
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

    const calculateLoan = () => {
        const r = rate / 100 / 12; // Monthly interest rate
        const n = tenureUnit === "months" ? tenure : tenure * 12; // Total months

        if (calculateField === "emi") {
            // Calculate EMI from loan amount, rate, and tenure
            if (loanAmount <= 0 || rate <= 0 || n <= 0) return;

            const calculatedEmi = (loanAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
            setEmi(Number(calculatedEmi.toFixed(2)));

            const totalPay = calculatedEmi * n;
            const interest = totalPay - loanAmount;

            setTotalPayment(totalPay.toLocaleString('en-IN', { maximumFractionDigits: 2 }));
            setTotalInterest(interest.toLocaleString('en-IN', { maximumFractionDigits: 2 }));
            setShowResults(true);
        } else if (calculateField === "loanAmount") {
            // Calculate loan amount from EMI, rate, and tenure
            if (emi <= 0 || rate <= 0 || n <= 0) return;

            const calculatedLoanAmount = (emi * (Math.pow(1 + r, n) - 1)) / (r * Math.pow(1 + r, n));
            setLoanAmount(Number(calculatedLoanAmount.toFixed(2)));

            const totalPay = emi * n;
            const interest = totalPay - calculatedLoanAmount;

            setTotalPayment(totalPay.toLocaleString('en-IN', { maximumFractionDigits: 2 }));
            setTotalInterest(interest.toLocaleString('en-IN', { maximumFractionDigits: 2 }));
            setShowResults(true);
        } else if (calculateField === "tenure") {
            // Calculate tenure from loan amount, EMI, and rate
            if (loanAmount <= 0 || emi <= 0 || rate <= 0) return;

            // Using logarithmic formula: n = log(EMI / (EMI - P*r)) / log(1 + r)
            const numerator = Math.log(emi / (emi - loanAmount * r));
            const denominator = Math.log(1 + r);
            const calculatedMonths = numerator / denominator;

            if (isNaN(calculatedMonths) || calculatedMonths <= 0) {
                alert("EMI is too low for the given loan amount and interest rate");
                return;
            }

            if (tenureUnit === "months") {
                setTenure(Math.round(calculatedMonths));
            } else {
                setTenure(Number((calculatedMonths / 12).toFixed(1)));
            }

            const totalPay = emi * calculatedMonths;
            const interest = totalPay - loanAmount;

            setTotalPayment(totalPay.toLocaleString('en-IN', { maximumFractionDigits: 2 }));
            setTotalInterest(interest.toLocaleString('en-IN', { maximumFractionDigits: 2 }));
            setShowResults(true);
        } else if (calculateField === "rate") {
            // Calculate interest rate from loan amount, EMI, and tenure
            // This requires iterative approximation (Newton-Raphson method)
            if (loanAmount <= 0 || emi <= 0 || n <= 0) return;

            let rateGuess = 0.01; // Start with 1% monthly rate
            const tolerance = 0.000001;
            let iterations = 0;
            const maxIterations = 100;

            while (iterations < maxIterations) {
                const emiCalc = (loanAmount * rateGuess * Math.pow(1 + rateGuess, n)) / (Math.pow(1 + rateGuess, n) - 1);
                const diff = emiCalc - emi;

                if (Math.abs(diff) < tolerance) break;

                // Derivative of EMI with respect to rate
                const derivative = (loanAmount * Math.pow(1 + rateGuess, n) * (n * rateGuess + 1 - Math.pow(1 + rateGuess, n))) /
                    Math.pow(Math.pow(1 + rateGuess, n) - 1, 2);

                rateGuess = rateGuess - diff / derivative;
                iterations++;
            }

            const annualRate = rateGuess * 12 * 100;
            setRate(Number(annualRate.toFixed(2)));

            const totalPay = emi * n;
            const interest = totalPay - loanAmount;

            setTotalPayment(totalPay.toLocaleString('en-IN', { maximumFractionDigits: 2 }));
            setTotalInterest(interest.toLocaleString('en-IN', { maximumFractionDigits: 2 }));
            setShowResults(true);
        }
    };

    return (
        <Card className="w-full max-w-md">
            <CardHeader>
                <CardTitle>Loan Calculator</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <div>
                        <Label htmlFor="calculate-field">Calculate</Label>
                        <Select value={calculateField} onValueChange={(value) => setCalculateField(value as CalculateField)}>
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="emi">Monthly EMI</SelectItem>
                                <SelectItem value="loanAmount">Loan Amount</SelectItem>
                                <SelectItem value="tenure">Tenure</SelectItem>
                                <SelectItem value="rate">Interest Rate</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div>
                        <Label htmlFor="loan-amount">Loan Amount (₹)</Label>
                        <div className="flex items-center gap-2">
                            <Input
                                id="loan-amount"
                                value={loanAmount.toLocaleString('en-IN')}
                                onChange={(e) => {
                                    setLoanAmount(Number(e.target.value.replace(/,/g, '')));
                                    setCalculateField("emi");
                                }}
                                disabled={calculateField === "loanAmount"}
                            />
                            <Button
                                variant="outline"
                                size="icon"
                                className="h-10 w-10"
                                onClick={() => handleLoanAmountChange(-10000)}
                                disabled={calculateField === "loanAmount"}
                            >-</Button>
                            <Button
                                variant="outline"
                                size="icon"
                                className="h-10 w-10"
                                onClick={() => handleLoanAmountChange(10000)}
                                disabled={calculateField === "loanAmount"}
                            >+</Button>
                        </div>
                    </div>

                    <div>
                        <Label htmlFor="loan-rate">Annual Interest Rate (%)</Label>
                        <div className="flex items-center gap-2">
                            <Input
                                id="loan-rate"
                                type="number"
                                step="0.01"
                                value={rate}
                                onChange={(e) => {
                                    setRate(Number(e.target.value));
                                    setCalculateField("emi");
                                }}
                                disabled={calculateField === "rate"}
                            />
                            <Button
                                variant="outline"
                                size="icon"
                                className="h-10 w-10"
                                onClick={() => handleRateChange(-0.5)}
                                disabled={calculateField === "rate"}
                            >-</Button>
                            <Button
                                variant="outline"
                                size="icon"
                                className="h-10 w-10"
                                onClick={() => handleRateChange(0.5)}
                                disabled={calculateField === "rate"}
                            >+</Button>
                        </div>
                    </div>

                    <div>
                        <Label htmlFor="loan-tenure">Tenure</Label>
                        <div className="flex items-center gap-2">
                            <Input
                                id="loan-tenure"
                                value={tenure}
                                onChange={(e) => {
                                    setTenure(Number(e.target.value));
                                    setCalculateField("emi");
                                }}
                                disabled={calculateField === "tenure"}
                            />
                            <Button
                                variant="outline"
                                size="icon"
                                className="h-10 w-10"
                                onClick={() => handleTenureChange(-1)}
                                disabled={calculateField === "tenure"}
                            >-</Button>
                            <Button
                                variant="outline"
                                size="icon"
                                className="h-10 w-10"
                                onClick={() => handleTenureChange(1)}
                                disabled={calculateField === "tenure"}
                            >+</Button>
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

                    <div>
                        <Label htmlFor="loan-emi">Monthly EMI (₹)</Label>
                        <div className="flex items-center gap-2">
                            <Input
                                id="loan-emi"
                                value={emi > 0 ? emi.toLocaleString('en-IN') : ''}
                                onChange={(e) => {
                                    setEmi(Number(e.target.value.replace(/,/g, '')));
                                    setCalculateField("loanAmount");
                                }}
                                disabled={calculateField === "emi"}
                                placeholder="Will be calculated"
                            />
                            <Button
                                variant="outline"
                                size="icon"
                                className="h-10 w-10"
                                onClick={() => handleEmiChange(-100)}
                                disabled={calculateField === "emi"}
                            >-</Button>
                            <Button
                                variant="outline"
                                size="icon"
                                className="h-10 w-10"
                                onClick={() => handleEmiChange(100)}
                                disabled={calculateField === "emi"}
                            >+</Button>
                        </div>
                    </div>

                    <Button onClick={calculateLoan} className="w-full">Calculate</Button>

                    {showResults && (
                        <div className="mt-4 space-y-2">
                            <div className="flex justify-between">
                                <span>Monthly EMI:</span>
                                <span>₹ {emi.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Total Payment:</span>
                                <span>₹ {totalPayment}</span>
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
