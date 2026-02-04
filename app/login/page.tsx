'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <div className="flex justify-center">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="bg-[#00d564] p-2 rounded-lg">
                            <svg width="32" height="32" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M5 5H35V35H15L5 25V5Z" fill="white" />
                                <path d="M12 12H28V20H12V12Z" fill="#00d564" />
                                <path d="M12 24H22V28H12V24Z" fill="#00d564" />
                            </svg>
                        </div>
                        <span className="text-2xl font-black italic tracking-tighter">LINE WEBTOON</span>
                    </Link>
                </div>
                <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                    เข้าสู่ระบบ
                </h2>
                <p className="mt-2 text-center text-sm text-gray-600">
                    เพื่อติดตามมังงะที่คุณชื่นชอบ
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-4 shadow sm:rounded-xl sm:px-10 border border-gray-100">
                    <form className="space-y-6" action="#" method="POST">
                        <div>
                            <label htmlFor="email" className="block text-sm font-bold text-gray-700">
                                อีเมล
                            </label>
                            <div className="mt-1">
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="appearance-none block w-full px-3 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#00d564] focus:border-[#00d564] sm:text-sm"
                                    placeholder="your@email.com"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-bold text-gray-700">
                                รหัสผ่าน
                            </label>
                            <div className="mt-1">
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="current-password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="appearance-none block w-full px-3 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#00d564] focus:border-[#00d564] sm:text-sm"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <input
                                    id="remember-me"
                                    name="remember-me"
                                    type="checkbox"
                                    className="h-4 w-4 text-[#00d564] focus:ring-[#00d564] border-gray-300 rounded cursor-pointer"
                                />
                                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900 cursor-pointer">
                                    จดจำฉันไว้
                                </label>
                            </div>

                            <div className="text-sm">
                                <a href="#" className="font-bold text-[#00d564] hover:text-green-500">
                                    ลืมรหัสผ่าน?
                                </a>
                            </div>
                        </div>

                        <div>
                            <button
                                type="submit"
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-[#00d564] hover:bg-[#00c554] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#00d564] transition-all"
                            >
                                เข้าสู่ระบบ
                            </button>
                        </div>
                    </form>

                    <div className="mt-6">
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-gray-300" />
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-2 bg-white text-gray-500">หรือเข้าสู่ระบบด้วย</span>
                            </div>
                        </div>

                        <div className="mt-6 grid grid-cols-3 gap-3">
                            <button className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-lg shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                                <span className="sr-only">Line</span>
                                <div className="text-[#00c300] font-bold">LINE</div>
                            </button>
                            <button className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-lg shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                                <span className="sr-only">Facebook</span>
                                <div className="text-[#1877f2] font-bold">FB</div>
                            </button>
                            <button className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-lg shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                                <span className="sr-only">Google</span>
                                <div className="text-red-500 font-bold">G</div>
                            </button>
                        </div>
                    </div>
                </div>

                <p className="mt-8 text-center text-sm text-gray-600">
                    ยังไม่มีบัญชี?{' '}
                    <a href="#" className="font-bold text-[#00d564] hover:text-green-500">
                        สมัครสมาชิกใหม่
                    </a>
                </p>

                <div className="mt-8 text-center">
                    <Link href="/" className="text-sm font-medium text-gray-500 hover:text-gray-900">
                        ← กลับหน้าหลัก
                    </Link>
                </div>
            </div>
        </div>
    );
}
