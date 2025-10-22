import styled from 'styled-components';


export const StyledEducationDiv = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: space-around;
    align-items: center;
    margin: 2% 5%;

    @media screen and (max-width: 1000px){
        flex-direction: column;
    }
`;