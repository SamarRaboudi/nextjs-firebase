'use client';

import { useState } from 'react';
import { isPasswordStrong, confirmResetPassword } from '../firebase/auth';
import { useSearchParams, useRouter } from 'next/navigation';
import PasswordInput from '../components/passwordInput';

export default function ResetPasswordPage() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  const searchParams = useSearchParams();
  const oobCode = searchParams.get('oobCode');

  const handleResetPassword = async () => {
    if (!oobCode) {
        setError('Invalid or missing reset code.');
        return;
    }

    const strengthError = isPasswordStrong(password);
    if (strengthError) {
        setError(strengthError);
        return;
    }

    try {
        await confirmResetPassword(oobCode, password); 
        setSuccess(true);
        setTimeout(() => router.push('/login'), 3000);
    } catch (err: any) {
        setError(err.message || 'Failed to reset password. The link may have expired.');
    }
    };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">
            <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Reset Your Password</h2>

            <div className='text-gray-700'>
                {success ? (
                    <p className="text-green-600">Password reset successfully! Redirecting...</p>
                ) : (
                    <>
                    <PasswordInput
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        label=""
                        required
                        id="password"
                        name="password"
                    />
                    {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
                    <button
                        onClick={handleResetPassword}
                        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition-colors cursor-pointer mt-6"
                    >
                        Reset Password
                    </button>
                    </>
                )}
            </div>
        </div>
    </div>
  );
}
