import { StyledH2 } from "../styledcomponents/StyledH2";
import { StyledMain } from "../styledcomponents/StyledMain";
import { StyledTimelineDiv } from "../styledcomponents/StyledTimelineDiv";
import { StyledProjectsDiv } from "../styledcomponents/StyledProjectsDiv";




export default function Work() {
    return (
        <StyledMain>
            <StyledH2>Work</StyledH2>
            <StyledProjectsDiv>
                <p>
                    Welcome to my journey so far, a timeline of internships, research, and roles that reflect my growth in computer science and beyond.
                </p>
            </StyledProjectsDiv>
            <StyledTimelineDiv> 
                <h3>Amazon, Dallas, TX</h3>
                        <h4><em>Software Development Engineer Intern</em> | June 2025 - Aug 2025</h4>
                        <ul>
                            <li>Improved accessibility and reduced input errors for the Disabilities and Leave Services team by building an AI chatbot that translates natural language into valid leave configurations, leveraging retrieval-augmented generation (RAG) and intent classification, reducing setup time by ~30%.</li>
                            <li>Automated backend for managing leave types in Amazon's Leave Configuration System using AWS DynamoDB, API Gateway, and CLI tools, eliminating over 75% of manual setup steps</li>
                            <li>Designed and implemented a full-stack tool to create, view, search, and edit leave configurations with a recursive tree-based UI built in React, TypeScript, and CSS</li>
                        </ul>

                        <br/>
                        <h3>Rajen Kilachand Center, Boston, MA</h3>
                        <h4><em>Communications Assistant</em> | September 2024 - Present</h4>
                        <ul>
                            <li>Spearheaded the migration and redesign of 3 Kilachand websites using HTML, CSS, Flask (Python), and SQL for database integration</li>
                            <li>Collaborated with research teams, for usability testing and optimizing functionality contributing to UX/UI and backend development</li>
                            <li>Designed content for newsletter webpages, leveraging SEO practices and analytics tools to enhance visibility and engagement</li>
                        </ul>

                        <br/>
                        <h3>Student-Athlete Academic Support Services, Boston University, Boston, MA</h3>
                        <h4><em>Undergraduate Computer Science Tutor</em> | Dec 2024 - May 2025</h4>
                        <ul>
                            <li>Provided dedicated one-on-one support to student-athletes, acting as a key academic resource for reinforcing core computer science concepts and sharpening problem-solving skills</li>
                            <li>Developed real-world examples, custom practice problems, and intuitive explanations to demystify OOP, data structures, Big O analysis, dynamic programming, and other CS concepts</li>
                            <li>Led 50+ instructional hours of focused review sessions, driving an average 8% improvement in exam performance</li>
                        </ul>

                        <br/>
                        <h3>Sampatthi Real Estates, Hyderabad, Telangana</h3>
                        <h4><em>Front End Intern</em> | Jul 2024 - Aug 2024</h4>
                        <ul>
                            <li>Developed SPA (Single Page Applications) using Wix, JavaScript, and CSS, enhancing user interaction for 100-acre real estate projects</li>
                            <li>Implemented SEO strategies and Google Analytics tracking, achieving a 32% increase in page engagement within one month</li>
                            <li>Optimized website architecture, boosting site traffic by 63% through performance tuning and data-driven enhancements</li>
                        </ul>
            </StyledTimelineDiv>

        </StyledMain>
    );
}