import { useState } from "react";
import { CalculatorDiv } from "../styledcomponents/CalculatorDiv";
import { StyledH2 } from "../styledcomponents/StyledH2";
import { StyledInputDiv } from "../styledcomponents/StyledInputDiv";
import { StyledMain } from "../styledcomponents/StyledMain";
import { StyledProjectsDiv } from "../styledcomponents/StyledProjectsDiv";
import styled from "styled-components";
import useCalculator from "../hooks/useCalculator";
import { OutputDiv } from "../styledcomponents/OutputDiv";
import { FunctionsDiv } from "../styledcomponents/FunctionsDiv";


const StyledLabel = styled.label`
    color: rgb(216, 212, 212);
    background-color: rgb(16, 27, 53);
    font-family: "Comic Sans MS", "Courier New", monospace;
`;


export default function Projects() {
  const [inputA, setInputA] = useState('');
  const [inputB, setInputB] = useState('');
  const [result, setResult] = useState('');
  const [color, setColor] = useState('black');

  const { calculating } = useCalculator({
    inputA,
    inputB,
    setInputA,
    setInputB,
    setResult,
    setColor,
  });
  

    return (
        <StyledMain>
            <StyledH2>Projects Page</StyledH2>
            <StyledProjectsDiv>
                <h3>Budgeting Optimization Web App (BUdget)</h3>
                <h4><em>BU Spark Campus Solutions Challenge | Oct-Nov 2024</em></h4>
                <p>
                    Developed a responsive React-based budgeting tool with AI-driven optimization, offering personalized spending 
                    recommendations and real-time notifications for seamless UX.
                </p>
                <a href="https://github.com/tanviii6/BUdget.git" target="_blank">GitHub Link</a>
            </StyledProjectsDiv>
            <StyledProjectsDiv>
                <h3>JavaScript Calculator</h3>
                <h4><em>CS391 MP-1 problem | Sept 2025</em></h4>
                    <p>
                        Developed a responsive HTML, CSS, JavaScript based calculator that performs 5 set of arithmetic operations.
                    </p>
            </StyledProjectsDiv>
            <CalculatorDiv> 
                <StyledLabel><h3>JavaScript Calculator</h3></StyledLabel>
                <StyledInputDiv>
                    <StyledLabel htmlFor="one">Number 1</StyledLabel>
                    <input id="one"value={inputA} onChange={(e) => setInputA(e.target.value)}/>
                </StyledInputDiv>
                <StyledInputDiv>
                    <StyledLabel htmlFor="two">Number 2</StyledLabel>
                    <input id="two" value={inputB} onChange={(e) => setInputB(e.target.value)}/>
                </StyledInputDiv>
                <FunctionsDiv>
                    <button onClick={() => calculating("add")}>+</button>
                    <button onClick={() => calculating("subtract")}>−</button>
                    <button onClick={() => calculating("divide")}>÷</button>
                    <button onClick={() => calculating("multiply")}>×</button>
                    <button onClick={() => calculating("power")}>**</button>
                    <button onClick={() => calculating("clear")}>Clear</button>
                </FunctionsDiv>

                    <OutputDiv style={{ color: color }}>{result}</OutputDiv>
                
            </CalculatorDiv>  
        </StyledMain>
    );
}