'use client'; 

import { useRouter } from "next/navigation";
import { logout } from "../firebase/auth";
import { removeSessionCookie } from '../utils/sessionCookie';
import Link from 'next/link';
import NavLinks from './nav-links';
import { PowerIcon } from '@heroicons/react/24/outline';

export default function SideNav() {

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
    <div className="flex h-full flex-col px-3 py-4 md:px-2">
      <Link
        className="mb-2 flex h-20 items-end justify-start rounded-md bg-blue-600 p-4 md:h-40"
        href="/dashboard"
      >
        <div className="w-32 text-white md:w-40">
          Logo
        </div>
      </Link>
      <div className="flex grow flex-row justify-between space-x-2 md:flex-col md:space-x-0 md:space-y-2">
        <NavLinks />
        <div className="hidden h-auto w-full grow rounded-md bg-gray-50 md:block"></div>
        <button 
            onClick={handleLogOut}
            className="flex h-[48px] w-full grow items-center justify-center gap-2 rounded-md bg-gray-50 p-3 text-sm font-medium hover:bg-sky-100 hover:text-blue-600 md:flex-none md:justify-start md:p-2 md:px-3 cursor-pointer"
        >
            <PowerIcon className="w-6" />
            <div className="hidden md:block">Logout Out</div>
        </button>
      </div>
    </div>
  );
}
