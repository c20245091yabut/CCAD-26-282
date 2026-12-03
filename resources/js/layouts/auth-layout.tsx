
import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { Wheat, Package, Warehouse, ShieldCheck } from 'lucide-react';

interface AuthLayoutProps {
    children: ReactNode;
    title: string;
    description: string;
}

export default function AuthLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="min-h-screen bg-[#FAF8F4] lg:grid lg:grid-cols-2">

            {/* LEFT BRANDING PANEL */}
            <div className="relative hidden min-h-screen flex-col justify-between overflow-hidden bg-[#553722] p-12 text-white lg:flex">

                <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10" />
                <div className="absolute -bottom-40 -left-32 h-[500px] w-[500px] rounded-full border border-white/10" />

                <Link href="/" className="relative z-10 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E6B978] text-[#553722]">
                        <Wheat size={28} />
                    </div>

                    <div>
                        <h1 className="text-lg font-bold tracking-wider">
                            COMMERCIAL BAKERY
                        </h1>
                        <p className="text-[10px] tracking-[0.2em] text-[#E6B978]">
                            INVENTORY MANAGEMENT
                        </p>
                    </div>
                </Link>

                <div className="relative z-10 max-w-xl py-16">
                    <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-[#E6B978]">
                        <Wheat size={46} />
                    </div>

                    <p className="text-sm font-semibold tracking-[0.25em] text-[#E6B978]">
                        WHOLESALE INVENTORY SYSTEM
                    </p>

                    <h2 className="mt-6 text-5xl leading-tight font-bold">
                        Better Inventory.
                        <span className="block text-[#E6B978]">
                            Better Bakery Operations.
                        </span>
                    </h2>

                    <p className="mt-6 max-w-md text-base leading-8 text-white/65">
                        Manage your flour and ingredients, organize warehouse
                        records, monitor inventory batches, and maintain
                        quality inspections in one centralized system.
                    </p>

                    <div className="mt-12 grid grid-cols-3 gap-4">
                        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                            <Package className="mb-3 text-[#E6B978]" size={25} />
                            <p className="text-sm font-semibold">Ingredients</p>
                        </div>

                        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                            <Warehouse className="mb-3 text-[#E6B978]" size={25} />
                            <p className="text-sm font-semibold">Warehouses</p>
                        </div>

                        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                            <ShieldCheck className="mb-3 text-[#E6B978]" size={25} />
                            <p className="text-sm font-semibold">Quality</p>
                        </div>
                    </div>
                </div>

                <div className="relative z-10 border-t border-white/10 pt-6">
                    <p className="text-xs text-white/50">
                        Commercial Bakery Wholesale Flour & Ingredient
                        Inventory System
                    </p>
                </div>
            </div>

            {/* RIGHT AUTHENTICATION PANEL */}
            <div className="flex min-h-screen flex-col items-center justify-center px-6 py-10 sm:px-12">

                <div className="mb-10 w-full max-w-md lg:hidden">
                    <Link href="/" className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#70492D] text-[#E6B978]">
                            <Wheat size={27} />
                        </div>
                        <div>
                            <h1 className="font-bold tracking-wide text-[#553722]">
                                COMMERCIAL BAKERY
                            </h1>
                            <p className="text-[10px] tracking-widest text-[#A57945]">
                                INVENTORY MANAGEMENT
                            </p>
                        </div>
                    </Link>
                </div>

                <div className="w-full max-w-md">

                    <Link
                        href="/"
                        className="mb-10 inline-flex items-center gap-2 text-sm text-[#947E6A] transition hover:text-[#70492D]"
                    >
                        ← Back to Home
                    </Link>

                    <div className="mb-8">
                        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EFE4D3] text-[#70492D]">
                            <Wheat size={30} />
                        </div>

                        <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#A57945]">
                            COMMERCIAL BAKERY
                        </p>

                        <h2 className="text-3xl font-bold tracking-tight text-[#38291F]">
                            {title}
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-[#887A6D]">
                            {description}
                        </p>
                    </div>

                    {children}

                    <div className="mt-10 border-t border-[#EAE3D9] pt-6 text-center">
                        <p className="text-xs text-[#A49789]">
                            © 2026 Commercial Bakery. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
