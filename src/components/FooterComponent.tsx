import styled from 'styled-components';

const StyledFooter = styled.footer`
    background-color: darkseagreen;
`;

export default function FooterComponent(){
    return (
        <StyledFooter>
            <p>All rights reserved &#169;</p>
        </StyledFooter>
    );
}