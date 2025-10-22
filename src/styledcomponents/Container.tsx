import styled from 'styled-components';

export const Container = styled.div`
    display: flex;
    flex-direction: row;
    width: 100%;

    @media screen and (max-width: 1000px){
        display: flex;
        flex-direction: column;
        width: 100%;
    }
`;