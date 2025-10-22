import { Link } from "react-router-dom";
import styled from 'styled-components';

const StyledNav = styled.nav`
    background-color: rgb(147, 192, 165);
    width:30%;


    @media screen and (max-width: 1000px){
        width: 100%;
    }
`;


const StyledUl = styled.ul`
    padding: 0;
    list-style: none;
    display: flex;
    flex-direction: column;
    align-items: center;  
    justify-content: center; 

    @media screen and (max-width: 1000px){
    flex-direction: row;
    }
`;

const StyledLink = styled(Link)`
    text-decoration: none;
    font-size: calc(6px+2vw);
    text-align: center;
    color: black;
`

const StyledLi = styled.li`
    box-shadow: 2px 2px 6px rgba(0,0,0,0.1);
    width: 80%;
    margin: 3% 0;
    padding: 2%;
    background-color: rgb(173, 193, 182);
        text-align: center;


    @media screen and (max-width: 1000px){
        border-right: 1px black solid;         

    }
    `;



export default function NavComponent() {
    return (
        
            <StyledNav>
                <StyledUl>
                    <StyledLi><StyledLink to="/Home">Home</StyledLink></StyledLi>
                    <StyledLi><StyledLink to="/education">Education</StyledLink></StyledLi>
                    <StyledLi><StyledLink to="/work">Work</StyledLink></StyledLi>
                    <StyledLi><StyledLink to="/projects">Projects</StyledLink></StyledLi>
                    <StyledLi><StyledLink to="/leadership">Leadership</StyledLink></StyledLi>
                    <StyledLi><StyledLink to="/skills">Skills</StyledLink></StyledLi>
                </StyledUl>
            </StyledNav>
        
        );
}