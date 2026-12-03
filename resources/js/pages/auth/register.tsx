
import { Head, useForm, Link } from '@inertiajs/react';
import { LoaderCircle, UserRound, Mail, LockKeyhole } from 'lucide-react';
import type { FormEventHandler } from 'react';

import InputError from '@/components/input-error';
import AuthLayout from '@/layouts/auth-layout';

interface RegisterForm {
    [key: string]: string;
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
}

export default function Register() {
    const {
        data,
        setData,
        post,
        processing,
        errors,
        reset,
    } = useForm<RegisterForm>({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <AuthLayout
            title="Create Your Account"
            description="Register to get started with the Commercial Bakery Inventory Management System."
        >
            <Head title="Register | Commercial Bakery" />

            <form onSubmit={submit} className="flex flex-col gap-5">

                {/* FULL NAME */}
                <div className="grid gap-2">
                    <label
                        htmlFor="name"
                        className="text-sm font-semibold text-[#553722]"
                    >
                        Full Name
                    </label>

                    <div className="relative">
                        <UserRound className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#A57945]" />

                        <input
                            id="name"
                            type="text"
                            required
                            autoFocus
                            autoComplete="name"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            disabled={processing}
                            placeholder="Enter your full name"
                            className="h-12 w-full rounded-xl border border-[#E5DCCF] bg-white pl-12 pr-4 text-sm text-[#38291F] outline-none transition placeholder:text-[#B5A99B] focus:border-[#A57945] focus:ring-2 focus:ring-[#A57945]/20"
                        />
                    </div>

                    <InputError message={errors.name} />
                </div>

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
                            type="email"
                            required
                            autoComplete="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            disabled={processing}
                            placeholder="Enter your email address"
                            className="h-12 w-full rounded-xl border border-[#E5DCCF] bg-white pl-12 pr-4 text-sm text-[#38291F] outline-none transition placeholder:text-[#B5A99B] focus:border-[#A57945] focus:ring-2 focus:ring-[#A57945]/20"
                        />
                    </div>

                    <InputError message={errors.email} />
                </div>

                {/* PASSWORD */}
                <div className="grid gap-2">
                    <label
                        htmlFor="password"
                        className="text-sm font-semibold text-[#553722]"
                    >
                        Password
                    </label>

                    <div className="relative">
                        <LockKeyhole className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#A57945]" />

                        <input
                            id="password"
                            type="password"
                            required
                            autoComplete="new-password"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            disabled={processing}
                            placeholder="Create a password"
                            className="h-12 w-full rounded-xl border border-[#E5DCCF] bg-white pl-12 pr-4 text-sm text-[#38291F] outline-none transition placeholder:text-[#B5A99B] focus:border-[#A57945] focus:ring-2 focus:ring-[#A57945]/20"
                        />
                    </div>

                    <InputError message={errors.password} />
                </div>

                {/* CONFIRM PASSWORD */}
                <div className="grid gap-2">
                    <label
                        htmlFor="password_confirmation"
                        className="text-sm font-semibold text-[#553722]"
                    >
                        Confirm Password
                    </label>

                    <div className="relative">
                        <LockKeyhole className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#A57945]" />

                        <input
                            id="password_confirmation"
                            type="password"
                            required
                            autoComplete="new-password"
                            value={data.password_confirmation}
                            onChange={(e) =>
                                setData('password_confirmation', e.target.value)
                            }
                            disabled={processing}
                            placeholder="Confirm your password"
                            className="h-12 w-full rounded-xl border border-[#E5DCCF] bg-white pl-12 pr-4 text-sm text-[#38291F] outline-none transition placeholder:text-[#B5A99B] focus:border-[#A57945] focus:ring-2 focus:ring-[#A57945]/20"
                        />
                    </div>

                    <InputError message={errors.password_confirmation} />
                </div>

                {/* REGISTER BUTTON */}
                <button
                    type="submit"
                    disabled={processing}
                    className="mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#70492D] px-5 text-sm font-bold text-white shadow-md transition hover:bg-[#553722] disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {processing && (
                        <LoaderCircle className="h-5 w-5 animate-spin" />
                    )}
                    {processing ? 'Creating Account...' : 'Create Account'}
                </button>

                {/* LOGIN LINK */}
                <div className="text-center text-sm text-[#887A6D]">
                    Already have an account?{' '}
                    <Link
                        href={route('login')}
                        className="font-bold text-[#A57945] hover:text-[#70492D]"
                    >
                        Sign In
                    </Link>
                </div>
            </form>
        </AuthLayout>
    );
}
