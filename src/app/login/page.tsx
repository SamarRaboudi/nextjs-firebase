'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signInWithEmail, signInWithGoogle, resetPassword } from "../firebase/auth";
import { setSessionCookie } from '../utils/sessionCookie';
import PasswordInput from '../components/passwordInput';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      await signInWithEmail(email, password, rememberMe);
      await setSessionCookie(rememberMe);
      router.push("/"); 
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await signInWithGoogle();
      await setSessionCookie(true);
      router.push("/");
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Login</h2>
        
        <form onSubmit={handleLogin} className="space-y-5 text-gray-700">
          <div>
            <label className="block mb-1 font-medium">Email</label>
            <input
              type="email"
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

           <PasswordInput
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                id="password"
                name="password"
            />

          <div className="flex justify-between items-center">
            <label className="inline-flex items-center">
                <input
                    type="checkbox"
                    className="mr-2 cursor-pointer"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span className="text-sm">Remember me</span>
            </label>

                <button
                    type="button"
                    onClick={() => {
                    if (!email) return setError("Please enter your email first.");
                    resetPassword(email)
                        .then(() => alert("Password reset email sent."))
                        .catch((err) => setError(err.message));
                    }}
                    className="text-sm text-blue-600 hover:underline cursor-pointer"
                >
                    Forgot password?
                </button>
            </div>

          {error && <p className="text-red-600 text-sm">{error}</p>}

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition-colors cursor-pointer"
          >
            Log In
          </button>
        </form>

        <div className="my-4 text-center text-gray-500">or</div>

        <button
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center bg-red-500 text-white py-2 rounded hover:bg-red-600 transition-colors cursor-pointer"
        >
          <svg className="w-5 h-5 mr-2" viewBox="0 0 48 48">
            <path
              fill="#fff"
              d="M43.6 20.5H42V20H24v8h11.3c-1.5 4-5.3 7-9.9 7-5.9 0-10.7-4.8-10.7-10.7S19.1 13.6 25 13.6c2.7 0 5.2 1 7.1 2.7l5.7-5.7C34.2 7.5 29.8 6 25 6 14.5 6 6 14.5 6 25s8.5 19 19 19 19-8.5 19-19c0-1.5-.2-2.5-.4-3.5z"
            />
          </svg>
          Log in with Google
        </button>

        <p className="mt-4 text-center text-sm text-gray-600">
          Don’t have an account?{" "}
          <a href="/signup" className="text-blue-600 hover:underline">Sign up</a>
        </p>
      </div>
    </div>
  );
}
