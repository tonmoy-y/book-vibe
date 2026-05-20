import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { RouterProvider } from "react-router/dom";
import { router } from './routes/routes.jsx';

import BookProvider from './context/BookProvider.jsx';
import { ToastContainer } from 'react-toastify';




createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BookProvider>

<RouterProvider router={router} />
<ToastContainer> </ToastContainer>
    </BookProvider>
  </StrictMode>,
)
