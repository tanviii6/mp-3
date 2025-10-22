import useColor from "./useColor";

interface CalcProps {
  inputA: string;
  inputB: string;
  setInputA: (val: string) => void;
  setInputB: (val: string) => void;
  setResult: (val: string) => void;
  setColor: (val: string) => void;
}

export default function useCalculator({
  inputA,
  inputB,
  setInputA,
  setInputB,
  setResult,
  setColor,
}: CalcProps) {
  const calculating = (operation: string) => {
    const x = Number(inputA);
    const y = Number(inputB);

    if (operation === "clear") {
      setInputA("");
      setInputB("");
      setResult("");
      setColor("black");
      return;
    } 

    if (Number.isNaN(x) ||Number.isNaN(y) || inputA.trim() === '' || inputB.trim() === '') {
      setResult("Need a Valid Number");
      setColor("black");
      return;
    }

    let res = 0;
    if (operation === "add")       res = x + y;
    else if (operation === "subtract") res = x - y;
    else if (operation === "multiply") res = x * y;
    else if (operation === "divide")   res = x / y;
    else if (operation === "power")    res = x ** y;
    else {
      setResult("Invalid Operation");
      setColor("black");
      return;
    }

    setResult(String(res));
    setColor(useColor(res));
  };

  return { calculating };
}