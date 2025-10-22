import styled from "styled-components";
import calcBg from "../assets/calculator.jpeg";

export const CalculatorDiv = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    margin: 2% 5%;
    padding: 5%;
    background-color: white;
    background-image: url(${calcBg});
    background-size: 100% auto;
    border-radius: 2%;  
`;