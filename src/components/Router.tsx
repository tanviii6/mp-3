import { Route, Routes, createBrowserRouter } from 'react-router-dom';
import Home from "../pages/Home";
import Education from "../pages/Education";
import Work from "../pages/Work";
import Projects from "../pages/Projects";
import Leadership from "../pages/Leadership";
import Skills from "../pages/Skills";
import NavComponent from './NavComponent';
import { Container } from '../styledcomponents/Container';


function Root() {
    return(
        <Container>
            
            <NavComponent />
            <Routes>
                <Route path="/*" element={<Home />} />
                <Route path="/education" element={<Education />} />
                <Route path="/work" element={<Work />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/leadership" element={<Leadership />} />
                <Route path="/skills" element={<Skills />} />
            </Routes>
        </Container>
        
    );
}

export const Router = createBrowserRouter([
    {path: "/*", Component: Root},
]);