import { StyledH2 } from '../styledcomponents/StyledH2';
import { StyledImg } from '../styledcomponents/StyledImg';
import profilePic from '../assets/profile_picture.jpeg';
import { Link } from 'react-router-dom';
import { StyledMain } from '../styledcomponents/StyledMain';
import { StyledProjectsDiv } from '../styledcomponents/StyledProjectsDiv';






export default function Home() {
    return (
        <StyledMain>
            <StyledH2>Home</StyledH2>
            <StyledImg src={profilePic} alt="Tanvi" />
            <StyledProjectsDiv>
                <p>
                     My name is Tanvi Agrawal, and I am a senior at Boston University passionate about exploring the full breadth of computer science and applying code to innovative, real-world challenges. With my background and interests, I aim to build a career in the quantitative analysis sector. I'm always open to connecting, collaborating, and learning from others in the field.
                </p>
                <br />
                <p>
                    Welcome to my website, here you will find my <Link to="/education"><em>Educational</em></Link> and my <Link to="/work"><em>Employment</em></Link> history, as well as other information that might be of interest to you. I'm currently exploring statistical modeling and machine learning for finance and operations—feel free to reach out if you'd like to collaborate or chat about opportunities.
                </p>
            </StyledProjectsDiv>
        </StyledMain>
    );
}