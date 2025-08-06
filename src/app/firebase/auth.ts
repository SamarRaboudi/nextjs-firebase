import { 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword, 
    signOut, 
    GoogleAuthProvider, 
    signInWithPopup,
    sendPasswordResetEmail,
    setPersistence, 
    browserLocalPersistence, 
    browserSessionPersistence, 
    confirmPasswordReset
} from "firebase/auth";
import { auth } from "./config";

const getCustomErrorMessage = (code: string): string => {
    console.log(code)
  switch (code) {
    case "auth/invalid-credential":
        return "Incorrect credentials.";
    case "auth/user-not-found":
      return "No user found with this email.";
    case "auth/wrong-password":
      return "Incorrect password.";
    case "auth/invalid-email":
      return "Invalid email address.";
    case "auth/too-many-requests":
      return "Too many failed login attempts. Please try again later.";
    case "auth/network-request-failed":
      return "Network error. Please check your internet connection.";
    case "weak-password":
        return "Password should be at least 6 characters.";
    case "auth/email-already-in-use":
        return "Email already in use."
    case "auth/invalid-action-code":
        return "Failed to reset password. The link may have expired.";
    default:
      return "Something went wrong. Please try again.";
  }
};

export const isPasswordStrong = (password: string): string | null => {
  if (password.length < 8) {
    return "Password must be at least 8 characters.";
  }
  if (!/[A-Z]/.test(password)) {
    return "Password must contain at least one uppercase letter.";
  }
  if (!/[a-z]/.test(password)) {
    return "Password must contain at least one lowercase letter.";
  }
  if (!/[0-9]/.test(password)) {
    return "Password must contain at least one number.";
  }
  if (!/[!@#$%^&*]/.test(password)) {
    return "Password must contain at least one special character (!@#$%^&*).";
  }
  return null; 
};

export const signUpWithEmail = async (email: string, password: string) => {

  const passwordError = isPasswordStrong(password);
  if (passwordError) {
    throw new Error(passwordError);
  }

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  } catch (error: any) {
    const customMessage = getCustomErrorMessage(error.code);
    throw new Error(customMessage);
  }
};

export const signInWithEmail = async (email: string, password: string, rememberMe: boolean) => {
  try {
    await setPersistence(auth, rememberMe ? browserLocalPersistence : browserSessionPersistence);
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  } catch (error: any) {
    const customMessage = getCustomErrorMessage(error.code);
    throw new Error(customMessage);
  }
};

export const logout = async () => {
  await signOut(auth);
};

export const signInWithGoogle = async () => {
  const provider = new GoogleAuthProvider();
  try {
    const result = await signInWithPopup(auth, provider);
    return result.user;
  } catch (error: any) {
    const customMessage = getCustomErrorMessage(error.code);
    throw new Error(customMessage);
  }
};

export const resetPassword = async (email: string) => {
  try {
    await sendPasswordResetEmail(auth, email);
  } catch (error: any) {
    const customMessage = getCustomErrorMessage(error.code);
    throw new Error(customMessage);
  }
};

export const confirmResetPassword = async (oobCode: string, newPassword: string) => {
  try {
    await confirmPasswordReset(auth, oobCode, newPassword);
  } catch (error: any) {
    const customMessage = getCustomErrorMessage(error.code);
    throw new Error(customMessage);
  }
};

