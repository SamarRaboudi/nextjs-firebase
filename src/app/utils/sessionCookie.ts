'use client'

import { setCookie, deleteCookie } from 'cookies-next';
import { auth } from '../firebase/config';

export const setSessionCookie = async (rememberMe: boolean) => {
  const user = auth.currentUser;
  if (user) {
    const token = await user.getIdToken();
    if (rememberMe) {
      setCookie('token', token, { maxAge: 60 * 60 * 24 * 7 }); 
    } else {
      setCookie('token', token); 
    }
  }
};

export const removeSessionCookie = () => {
  deleteCookie('token');
};
