import { StyledCard } from "../styledcomponents/StyledCard";
import { StyledH2 } from "../styledcomponents/StyledH2";
import { StyledImg } from "../styledcomponents/StyledImg";
import { StyledMain } from "../styledcomponents/StyledMain";
import { StyledProjectsDiv } from "../styledcomponents/StyledProjectsDiv";
import icon_skills1 from '../assets/icon_skills1.jpeg';
import icon_skills3 from '../assets/icon_skills3.jpeg';
import { StyledDiv } from "../styledcomponents/StyledDiv";



export default function Skills() {
    return (
        <StyledMain>
            <StyledH2>Skills</StyledH2>
            <StyledProjectsDiv>
                <StyledCard>
                    <h3>Programming</h3>
                    <p>Python, Java, Swift, C++, JavaScript, React, TypeScript, HTML, CSS, Flask, Node.js, SQL, MongoDB, XML</p>
                </StyledCard>
                <StyledCard>
                    <h3>Cloud & Tools</h3>
                    <p>AWS (DynamoDB, API Gateway, S3, Lambda, Bedrock), Google Cloud, Git, XCode, CI/CD</p>               
                </StyledCard>
                <StyledCard>
                    <h3>Other</h3>
                    <p>Adobe Express, Adobe InDesign, SEO Optimization, Digital Marketing, SWOT, Canva</p>               
                </StyledCard>
                <StyledDiv>
                    <StyledImg src={icon_skills1} alt="Programming Icon" />
                    <StyledImg src={icon_skills3} alt="Cloud Icon" />
                </StyledDiv>
                
            </StyledProjectsDiv>
        </StyledMain>
    );
}