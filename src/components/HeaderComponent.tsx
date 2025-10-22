import styled from 'styled-components';
import { StyledH1 } from '../styledcomponents/StyledH1';

const StyledHeader = styled.header`
    background-color: darkseagreen;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    padding: 2%;


    @media screen and (max-width: 1000px){
        align-items: center;
    }
`;

export default function HeaderComponent({message}: {message: string}) {
    return (
        <StyledHeader>
            <StyledH1>Tanvi's Online Resume</StyledH1>
            <p>{message}</p>
        </StyledHeader>
    );
}