
import { Head, useForm, Link } from '@inertiajs/react';
import { LoaderCircle, Mail, LockKeyhole } from 'lucide-react';
import type { FormEventHandler } from 'react';

import InputError from '@/components/input-error';
import AuthLayout from '@/layouts/auth-layout';

interface LoginProps {
    status?: string;
    canResetPassword: boolean;
}

export default function Login({ status, canResetPassword }: LoginProps) {
    const { data, setData, post, processing, errors, reset } =
        useForm<{
            email: string;
            password: string;
            remember: boolean;
        }>({
            email: '',
            password: '',
            remember: false,
        });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <AuthLayout
            title="Welcome Back!"
            description="Sign in to access your bakery inventory management system."
        >
            <Head title="Log In | Commercial Bakery" />

            <form onSubmit={submit} className="flex flex-col gap-6">

                {/* EMAIL */}
                <div className="grid gap-2">
                    <label
                        htmlFor="email"
                        className="text-sm font-semibold text-[#553722]"
                    >
                        Email Address
                    </label>

                    <div className="relative">
                        <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#A57945]" />

                        <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            autoFocus
                            autoComplete="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            placeholder="Enter your email address"
                            className="h-12 w-full rounded-xl border border-[#E5DCCF] bg-white pl-12 pr-4 text-sm text-[#38291F] outline-none transition placeholder:text-[#B5A99B] focus:border-[#A57945] focus:ring-2 focus:ring-[#A57945]/20"
                        />
                    </div>

                    <InputError message={errors.email} />
                </div>

                {/* PASSWORD */}
                <div className="grid gap-2">
                    <div className="flex items-center justify-between">
                        <label
                            htmlFor="password"
                            className="text-sm font-semibold text-[#553722]"
                        >
                            Password
                        </label>

                        {canResetPassword && (
                            <Link
                                href={route('password.request')}
                                className="text-xs font-semibold text-[#A57945] hover:text-[#70492D]"
                            >
                                Forgot Password?
                            </Link>
                        )}
                    </div>

                    <div className="relative">
                        <LockKeyhole className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#A57945]" />

                        <input
                            id="password"
                            type="password"
                            required
                            autoComplete="current-password"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            placeholder="Enter your password"
                            className="h-12 w-full rounded-xl border border-[#E5DCCF] bg-white pl-12 pr-4 text-sm text-[#38291F] outline-none transition placeholder:text-[#B5A99B] focus:border-[#A57945] focus:ring-2 focus:ring-[#A57945]/20"
                        />
                    </div>

                    <InputError message={errors.password} />
                </div>

                {/* REMEMBER ME */}
                <div className="flex items-center gap-3">
                    <input
                        id="remember"
                        type="checkbox"
                        checked={data.remember}
                        onChange={(e) => setData('remember', e.target.checked)}
                        className="h-4 w-4 rounded border-[#D8CBB9] accent-[#70492D]"
                    />

                    <label
                        htmlFor="remember"
                        className="text-sm text-[#887A6D]"
                    >
                        Remember me
                    </label>
                </div>

                {/* STATUS */}
                {status && (
                    <div className="rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-700">
                        {status}
                    </div>
                )}

                {/* LOGIN BUTTON */}
                <button
                    type="submit"
                    disabled={processing}
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#70492D] px-5 text-sm font-bold text-white shadow-md transition hover:bg-[#553722] disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {processing && (
                        <LoaderCircle className="h-5 w-5 animate-spin" />
                    )}
                    {processing ? 'Signing in...' : 'Sign In'}
                </button>

                {/* REGISTER LINK */}
                <div className="text-center text-sm text-[#887A6D]">
                    Don't have an account?{' '}
                    <Link
                        href={route('register')}
                        className="font-bold text-[#A57945] hover:text-[#70492D]"
                    >
                        Create Account
                    </Link>
                </div>
            </form>
        </AuthLayout>
    );
}
