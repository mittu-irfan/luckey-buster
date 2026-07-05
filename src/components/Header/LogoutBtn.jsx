import React from 'react';
import { useDispatch } from 'react-redux';
import appwriteService from '../../appwrite/auth'
import { logout } from '../../store/authSlice';
import './LogoutBtn.css';

function LogoutBtn() {

  const dispatch =useDispatch();

  const logoutHandler = () => {
      appwriteService.logout().then(()=>{
        dispatch( logout() )
      })
  }
  return (
   <button className="logout-btn" onClick={logoutHandler}>
      Logout
    </button>
  )
}

export default LogoutBtn
