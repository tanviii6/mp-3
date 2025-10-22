import { StyledMain } from '../styledcomponents/StyledMain';
import { StyledH2 } from '../styledcomponents/StyledH2';
import { StyledEducationDiv } from '../styledcomponents/StyledEducationDiv';
import { StyledImg } from '../styledcomponents/StyledImg';
import silhouette from '../assets/silhoutte.jpeg';
import { StyledEducationInfo } from '../styledcomponents/StyledEducationInfo';
import { StyledDiv } from '../styledcomponents/StyledDiv';
import firstDay from '../assets/first_day.jpeg';




export default function Education() {
    return (
        <StyledMain>
             <StyledH2>Education</StyledH2>
             <StyledEducationDiv> 
                <StyledImg src= {silhouette} alt="College of Arts and Sciences silhoutte" />
                <StyledEducationInfo>
                    <h3>Boston University</h3>
                    <h4>Bachelor of Arts in Computer Science</h4>
                    <h4><em>Minor in Business Administration & Management</em></h4>
                    <p>
                        Currently pursuing a program that combines technical depth in computing 
                        with a strong grounding in business principles, preparing me to approach 
                        problems with both analytical precision and strategic insight.
                    </p>
                </StyledEducationInfo>
             </StyledEducationDiv>
             <StyledDiv>
                <h3>My First Day of Classes</h3>
                <StyledImg src={firstDay} alt="Tanvi on the first day of classes"></StyledImg>
             </StyledDiv>
            
        </StyledMain>
    );
}