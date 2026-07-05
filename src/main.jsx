import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import {Provider} from 'react-redux';
import store from './store/store.js';
import App from './App.jsx';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Signup from './pages/Signup.jsx';
import Home from './pages/Home.jsx';
import { AuthLayout, Login } from './components/index.js';

import './index.css';



const router = createBrowserRouter([
  {
  path : '/',
  element : <App />,
  children: [
    {
    path : "/",
    element : <Home />
  },
  {
    path : "/login",
     element :(
      <AuthLayout authentication = {false}>
        <Login />
      </AuthLayout>
    )
  },
  {
    path : "/createAccount",
    element :  (
      <AuthLayout authentication = {false}>
        <Signup />
      </AuthLayout>
    )
  },
  
]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    
      <Provider store ={store}>
        <RouterProvider router={router} />
      </Provider>
   
  </StrictMode>,
)
