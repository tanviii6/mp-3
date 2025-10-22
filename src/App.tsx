import { RouterProvider } from 'react-router-dom'
import { Router } from "./components/Router"
import FooterComponent from './components/FooterComponent'
import HeaderComponent from './components/HeaderComponent'
import { PageWrapper } from './styledcomponents/PageWrapper'


function App() {

  return (
    <PageWrapper>
      <HeaderComponent message="An online display of Tanvi's accomplishments"/>
      <RouterProvider router={Router} />
      <FooterComponent/>
    </PageWrapper>
  )
}

export default App
