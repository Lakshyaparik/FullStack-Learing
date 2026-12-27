import './App.css'
import About from './components/About'
import Home from './components/Home'
import Contact from './components/Contact'
import Header from './components/header'
import NavBar from './components/NavBar'
import ParamsComp from './components/ParamsComp'
import Profile from './components/Profile'

import {createBrowserRouter, RouterProvider} from 'react-router'
function App() {
  const router = createBrowserRouter([
    {
      path: '/',
      element: 
      <>
      <NavBar />
      <Home />
      </>
    },
    {
      path: '/about',

      element:  <>

      <NavBar />
      <About />
      
      </>,

      children: [
        {
          path: 'profile',
          element : <Profile />
        },
        {
          path: 'News',
          element : <h1>News Page</h1>
        }
      ]
    },
    {
      path: '/Contact',
      element:  <>
      <NavBar />
      <Contact />
      </>
    },
    {
      path: '/Header',
      element:  <>
      <NavBar />
      <Header />
      </>
    },
    {
      path: '/student/:id',
      element:  <>
      <NavBar />
      <ParamsComp />
      </>
    }
  ])
 return (
  <>
    <RouterProvider router={router} />
  </>
 )
}

export default App
