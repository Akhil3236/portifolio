import { StrictMode, lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'

import './styles.css'
import App from './App.jsx'
import Home from './pages/Home.jsx'

const Resume = lazy(() => import('./pages/Resume.jsx'))

// Old multi-page URLs now point to sections on the single page.
const toSection = (hash) => <Navigate to={{ pathname: '/', hash }} replace />

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      {
        path: 'resume',
        element: (
          <Suspense fallback={<div className="page-loading" aria-busy="true" />}>
            <Resume />
          </Suspense>
        ),
      },
      { path: 'home', element: toSection('') },
      { path: 'about', element: toSection('#about') },
      { path: 'projects', element: toSection('#projects') },
      { path: 'skills', element: toSection('#skills') },
      { path: 'contact', element: toSection('#contact') },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
