'use client'; 

import { useRouter } from "next/navigation";
import { logout } from "./firebase/auth";
import { removeSessionCookie } from './utils/sessionCookie';

export default function Home() {

  const router = useRouter();

  const handleLogOut = async (e: React.FormEvent) => {
      e.preventDefault();  
      try {
        await logout();
        removeSessionCookie();
        router.push('/login');
      } catch (err: any) {
        console.error(err.message);
      }
    };

    return (
      <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
        <button
            onClick={handleLogOut}
            className="w-full flex items-center justify-center bg-red-500 text-white py-2 rounded hover:bg-red-600 transition-colors cursor-pointer"
          >
            <svg className="w-5 h-5 mr-2" viewBox="0 0 48 48">
              <path
                fill="#fff"
                d="M43.6 20.5H42V20H24v8h11.3c-1.5 4-5.3 7-9.9 7-5.9 0-10.7-4.8-10.7-10.7S19.1 13.6 25 13.6c2.7 0 5.2 1 7.1 2.7l5.7-5.7C34.2 7.5 29.8 6 25 6 14.5 6 6 14.5 6 25s8.5 19 19 19 19-8.5 19-19c0-1.5-.2-2.5-.4-3.5z"
              />
            </svg>
            Log OUT
          </button>
      </div>
    );
}
