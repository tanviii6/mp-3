import { StyledCard } from "../styledcomponents/StyledCard";
import { StyledH2 } from "../styledcomponents/StyledH2";
import { StyledMain } from "../styledcomponents/StyledMain";
import { StyledProjectsDiv } from "../styledcomponents/StyledProjectsDiv";

export default function Leadership() {
    return (
        <StyledMain>
            <StyledH2>Leadership and Involvement</StyledH2>
            <StyledProjectsDiv>
                <StyledCard>
                    <h3>Girls Who Code Boston University, Boston, MA</h3>
                    <h3><em>Bytes Lead (E-board)</em> | Dec 2024 – Present</h3>
                    <ul>
                        <li>Led GWC general events teaching 30+ attendees to build a task manager app using JavaScript, Node.js, and React</li>
                        <li>Directed a team of 12 facilitators for weekly Python sessions with 100+ students, managing design, recruitment, and budgeting</li>
                    </ul>
                </StyledCard> 
                <StyledCard> 
                    <h3>Guerrilla Marketing Society, Boston, MA</h3>
                    <h3><em>Marketing Consultant, Rumble Boxing Studio</em> | Sept – Dec 2024</h3>
                    <ul>
                        <li>Applied data analytics and SWOT analysis to optimize brand engagement strategies and strategized three guerrilla campaigns</li>
                        <li>Collaborated on guerrilla marketing campaigns including social media redesign and high-traffic pop-up events</li>
                    </ul>
                </StyledCard>
                <StyledCard>
                    <h3>Juvenile Welfare Special Home for Girls, Hyderabad, India</h3>
                    <h3><em>Trainer for Skills Workshop</em> | May – Sept 2024</h3>
                    <ul>
                        <li>Taught 40 orphaned girls fundamental programming concepts using Python and physics experiments</li>
                        <li>Raised funds for a yearlong mid-day meal program benefiting the 40+ children habituated in the orphanage</li>
                    </ul>
                </StyledCard>

            </StyledProjectsDiv>
            

        </StyledMain>
    );
}