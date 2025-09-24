import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
<<<<<<< HEAD

import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
=======
import App from './App.tsx'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './assets/custom.css'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import Layout from './components/layout/Layout.tsx'
import Navbar from './components/layout/Navbar.tsx'

const router2 = createBrowserRouter([
  
  {path: '/', element: <Layout/>,
    children: [
      {index: true, element: <h1>Dashboard</h1> }

    ]
  },
  {path: 'login', element: <h1>Login Page</h1>},
  {path: 'nav', element: <Navbar/>},
  {path: 'layout', element: <Layout/>},
  {path: '*', element: <h1>This page is not available</h1>}

  

  

])


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* <App /> */}
    <RouterProvider router={router2}/>
>>>>>>> 743fa4a (Initial commit)
  </StrictMode>,
)
