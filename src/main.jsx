import { StrictMode, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { MotionConfig } from 'motion/react'
import '@fontsource-variable/league-spartan/index.css'
import '@fontsource/poppins/latin-400.css'
import '@fontsource/poppins/latin-500.css'
import '@fontsource/poppins/latin-600.css'
import './styles.css'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'

const Competition = lazy(() => import('./pages/Competition.jsx'))
const Program = lazy(() => import('./pages/Program.jsx'))
const Speakers = lazy(() => import('./pages/Speakers.jsx'))
const Teams = lazy(() => import('./pages/Teams.jsx'))
const Committee = lazy(() => import('./pages/Committee.jsx'))
const Venue = lazy(() => import('./pages/Venue.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/competition', element: <Competition /> },
      { path: '/program', element: <Program /> },
      { path: '/speakers', element: <Speakers /> },
      { path: '/participants', element: <Teams /> },
      { path: '/committee', element: <Committee /> },
      { path: '/venue', element: <Venue /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <RouterProvider router={router} />
    </MotionConfig>
  </StrictMode>,
)
